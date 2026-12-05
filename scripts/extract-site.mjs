import crypto from 'crypto';
import fs from 'fs';
import path from 'path';

const RAW_DIR = path.resolve(process.cwd(), 'public/assets/aistudio');
const OUT_FONTS = path.resolve(process.cwd(), 'public/fonts');
const OUT_IMAGES = path.resolve(process.cwd(), 'public/images');
const OUT_STYLES = path.resolve(process.cwd(), 'public/styles');
const OUT_SCRIPTS = path.resolve(process.cwd(), 'public/scripts');
const OUT_DATA = path.resolve(process.cwd(), 'public/data');
const OUT_PAGES_DATA = path.resolve(process.cwd(), 'public/pages-data');

for (const dir of [
  OUT_FONTS,
  OUT_IMAGES,
  OUT_STYLES,
  OUT_SCRIPTS,
  OUT_DATA,
  OUT_PAGES_DATA,
]) {
  fs.mkdirSync(dir, { recursive: true });
}

const MIME_TO_EXT = {
  'font/woff2': 'woff2',
  'application/font-woff2': 'woff2',
  'font/woff': 'woff',
  'application/font-woff': 'woff',
  'font/ttf': 'ttf',
  'application/x-font-ttf': 'ttf',
  'font/otf': 'otf',
  'image/webp': 'webp',
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/svg+xml': 'svg',
  'image/gif': 'gif',
  'image/x-icon': 'ico',
  'image/vnd.microsoft.icon': 'ico',
};

const savedAssets = new Map();

function saveDataUri(dataUri) {
  const match = dataUri.match(/^data:([^;,]+)(;charset=[^;,]+)?(;base64)?,([\s\S]+)$/i);
  if (!match) return null;

  const mime = match[1].toLowerCase().trim();
  const isBase64 = Boolean(match[3]);
  const rawPayload = match[4];

  let ext = MIME_TO_EXT[mime];
  if (!ext) {
    if (mime.includes('svg')) ext = 'svg';
    else if (mime.includes('woff2')) ext = 'woff2';
    else if (mime.includes('woff')) ext = 'woff';
    else if (mime.includes('png')) ext = 'png';
    else if (mime.includes('webp')) ext = 'webp';
    else if (mime.includes('jpeg') || mime.includes('jpg')) ext = 'jpg';
    else return null;
  }

  let buffer;
  try {
    buffer = isBase64
      ? Buffer.from(rawPayload.replace(/\s+/g, ''), 'base64')
      : Buffer.from(decodeURIComponent(rawPayload), 'utf8');
  } catch {
    buffer = Buffer.from(rawPayload, 'utf8');
  }

  const hash = crypto.createHash('sha1').update(buffer).digest('hex').slice(0, 12);
  const isFont = mime.startsWith('font/') || mime.includes('font') || ext === 'woff2' || ext === 'woff' || ext === 'ttf' || ext === 'otf';
  const folder = isFont ? OUT_FONTS : OUT_IMAGES;
  const urlPrefix = isFont ? '/fonts' : '/images';
  const filename = `${isFont ? 'font' : 'img'}_${hash}.${ext}`;

  if (!savedAssets.has(filename)) {
    fs.writeFileSync(path.join(folder, filename), buffer);
    savedAssets.set(filename, true);
  }

  return `${urlPrefix}/${filename}`;
}

function replaceDataUrisInText(text) {
  // Replace quoted or url(...) data URIs for fonts and images
  return text.replace(
    /data:(?:image|font|application\/(?:font|x-font))[^"'\s)]+/gi,
    (uri) => {
      const localUrl = saveDataUri(uri);
      return localUrl || uri;
    }
  );
}

const ARTIFACT_ROUTE_MAP = [
  { pattern: /https:\/\/claude\.ai\/artifact\/KLm9YmviuZc6XLufe4WAzp#pricing/g, target: '/#pricing' },
  { pattern: /https:\/\/claude\.ai\/artifact\/KLm9YmviuZc6XLufe4WAzp/g, target: '/' },
  { pattern: /https:\/\/claude\.ai\/artifact\/UfKfYp8thNYRtCnCUMXxR7/g, target: '/synthetic' },
  { pattern: /https:\/\/claude\.ai\/artifact\/Wtj7zHj3Y9D6rrVsg84Hq2/g, target: '/about' },
  { pattern: /https:\/\/claude\.ai\/artifact\/2cpckhfm34K8rCRhDuePRB/g, target: '/contact' },
  { pattern: /https:\/\/claude\.ai\/artifact\/LHRvQd6qRjYq4a7ZtatQUg/g, target: '/affiliate' },
  { pattern: /https:\/\/claude\.ai\/artifact\/CrEtaV86v4AepKMxkv8Y7Z/g, target: '/futures' },
];

function rewriteLinks(html, isHomePage) {
  let out = html;
  for (const { pattern, target } of ARTIFACT_ROUTE_MAP) {
    out = out.replace(
      new RegExp(`<a([^>]*?)href=["']${pattern.source}["']([^>]*?)>`, 'gi'),
      (_match, before, after) => {
        const cleanedBefore = before.replace(/\s*target=["']_blank["']/gi, '');
        const cleanedAfter = after.replace(/\s*target=["']_blank["']/gi, '');
        return `<a${cleanedBefore}href="${target}"${cleanedAfter}>`;
      }
    );
    out = out.replace(pattern, target);
  }
  if (!isHomePage) {
    out = out.replace(/href="#pricing"/g, 'href="/#pricing"');
  }
  return out;
}

function resolveDeferredDataDd(html) {
  // Home contains script: var M=["data:image/webp;base64,..."]; ... data-dd="N"
  const mMatch = html.match(/<script>\(function\(\)\{var M=(\[[\s\S]*?\]);function f\(\)/);
  if (!mMatch) return html;

  let mArray = [];
  try {
    mArray = JSON.parse(mMatch[1]);
  } catch {
    return html;
  }

  const localUrls = mArray.map((uri) => saveDataUri(uri) || uri);

  // Replace data-dd="N" directly on img/video tags with src or poster
  let out = html.replace(/<([a-z0-9]+)\b([^>]*?)\sdata-dd=["'](\d+)["']([^>]*)>/gi, (full, tag, before, idxStr, after) => {
    const idx = Number(idxStr);
    const localUrl = localUrls[idx];
    if (!localUrl) return full;
    const isVideo = tag.toLowerCase() === 'video';
    const attrName = isVideo ? 'poster' : 'src';
    let attrs = `${before}${after}`;
    // Remove empty/placeholder attr if already present
    attrs = attrs.replace(new RegExp(`\\s${attrName}=["'][^"']*["']`, 'gi'), '');
    return `<${tag}${attrs} ${attrName}="${localUrl}">`;
  });

  // Remove the inline M script block from output
  out = out.replace(/<script>\(function\(\)\{var M=\[[\s\S]*?<\/script>/i, '');
  return out;
}

const PAGE_DEFS = [
  { key: 'home', keywords: ['home', 'forex'] },
  { key: 'synthetic', keywords: ['synthetic'] },
  { key: 'about', keywords: ['about'] },
  { key: 'contact', keywords: ['contact'] },
  { key: 'affiliate', keywords: ['affiliate'] },
];

const files = fs.readdirSync(RAW_DIR).filter((f) => f.endsWith('.html'));

const seenCssHashes = new Set();
const cssChunks = [];
const mergedLottie = {};
const extractedAssetsMeta = {};

for (const def of PAGE_DEFS) {
  const filename = files.find((f) => def.keywords.some((kw) => f.toLowerCase().includes(kw)));
  if (!filename) {
    console.log(`[skip] ${def.key} not found`);
    continue;
  }

  console.log(`Processing ${def.key} (${filename})...`);
  let raw = fs.readFileSync(path.join(RAW_DIR, filename), 'utf8');

  // 1. Resolve [data-dd] images first if present
  raw = resolveDeferredDataDd(raw);

  // 2. Extract and merge window.__LOTTIE JSONs
  const lottieMatch = raw.match(/window\.?__LOTTIE\s*=\s*(\{[\s\S]*?\});\s*<\/script>/);
  if (lottieMatch) {
    try {
      const obj = JSON.parse(lottieMatch[1]);
      for (const [k, v] of Object.entries(obj)) {
        mergedLottie[k] = v;
      }
    } catch (err) {
      console.warn(`Failed parsing __LOTTIE in ${def.key}:`, err.message);
    }
  }

  // 3. Collect & deduplicate <style> blocks into ONE consolidated CSS file
  const styleMatches = [...raw.matchAll(/<style\b([^>]*)>([\s\S]*?)<\/style>/gi)];
  for (const m of styleMatches) {
    let cssText = m[2].trim();
    if (!cssText) continue;
    // Skip empty font comment blocks or WP emoji tiny inline styles if already trivial
    cssText = replaceDataUrisInText(cssText);
    const normalized = cssText.replace(/\s+/g, ' ').trim();
    if (!normalized) continue;
    const cssHash = crypto.createHash('sha1').update(normalized).digest('hex');
    if (!seenCssHashes.has(cssHash)) {
      seenCssHashes.add(cssHash);
      const idAttr = (m[1].match(/id=["']([^"']+)["']/i) || [])[1] || def.key;
      cssChunks.push(`/* === ${def.key} : ${idAttr} === */\n${cssText}\n`);
    }
  }

  // 4. Extract <title>, <body> classes, header/footer image URLs (for Home), and <main> HTML
  const titleMatch = raw.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? titleMatch[1].replace(/&#8211;/g, '–').replace(/&amp;/g, '&').trim() : 'Apexbridge Funded';

  const bodyTagMatch = raw.match(/<body\b([^>]*)>/i);
  let bodyClass = '';
  if (bodyTagMatch) {
    const classMatch = bodyTagMatch[1].match(/class=["']([^"']+)["']/i);
    if (classMatch) {
      bodyClass = classMatch[1].replace(/\bwoocommerce-no-js\b/g, 'woocommerce-js').trim();
    }
  }

  if (def.key === 'home') {
    const hStart = raw.indexOf('<header');
    const hEnd = raw.indexOf('</header>') + 9;
    const fStart = raw.indexOf('<footer');
    const fEnd = raw.indexOf('</footer>') + 9;
    const headerSlice = replaceDataUrisInText(raw.slice(hStart, hEnd));
    const footerSlice = replaceDataUrisInText(raw.slice(fStart, fEnd));
    const hLogo = (headerSlice.match(/<img[^>]+src=["']([^"']+)["']/i) || [])[1];
    const fBg = (footerSlice.match(/data-bg-src=["']([^"']+)["']/i) || [])[1];
    const fLogo = (footerSlice.match(/<img[^>]+src=["']([^"']+)["']/i) || [])[1];
    const favicon = (replaceDataUrisInText(raw.slice(0, 15000)).match(/<link[^>]+rel=["']icon["'][^>]+href=["']([^"']+)["']/i) || [])[1];
    extractedAssetsMeta.headerLogo = hLogo;
    extractedAssetsMeta.footerLogo = fLogo;
    extractedAssetsMeta.footerBg = fBg;
    extractedAssetsMeta.favicon = favicon;
  }

  // Extract <main ...>...</main> inner HTML
  const mainOpenIdx = raw.indexOf('<main');
  const mainOpenEnd = raw.indexOf('>', mainOpenIdx) + 1;
  const mainCloseIdx = raw.indexOf('</main>');
  let mainInner = raw.slice(mainOpenEnd, mainCloseIdx);

  // Strip inline <script> tags inside <main> (we extract them cleanly into runtime JS)
  mainInner = mainInner.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  // Extract remaining base64 images inside <main>
  mainInner = replaceDataUrisInText(mainInner);
  // Rewrite Claude artifact links to local routes
  mainInner = rewriteLinks(mainInner, def.key === 'home');

  fs.writeFileSync(
    path.join(OUT_PAGES_DATA, `${def.key}.json`),
    JSON.stringify({ key: def.key, title, bodyClass, mainHtml: mainInner }, null, 2),
    'utf8'
  );
}

// Add small React SPA polish rules to the single CSS file (e.g. Contact / Newsletter confirmation & mobile menu)
cssChunks.push(`
/* === React SPA Interactive Notice & Form Feedback === */
.apex-form-status {
  margin-top: 14px;
  padding: 12px 16px;
  border-radius: 10px;
  font-size: 14px;
  line-height: 1.5;
  background: rgba(56, 189, 248, 0.12);
  border: 1px solid rgba(56, 189, 248, 0.35);
  color: #e0f2fe;
}
.apex-form-status.is-error {
  background: rgba(239, 68, 68, 0.12);
  border-color: rgba(239, 68, 68, 0.4);
  color: #fecaca;
}
`);

fs.writeFileSync(path.join(OUT_STYLES, 'apexbridge.css'), cssChunks.join('\n'), 'utf8');
fs.writeFileSync(path.join(OUT_DATA, 'lottie-assets.json'), JSON.stringify(mergedLottie), 'utf8');
fs.writeFileSync(path.join(OUT_DATA, 'site-meta.json'), JSON.stringify(extractedAssetsMeta, null, 2), 'utf8');

// Extract vendor & theme scripts cleanly from Home, About, Affiliate
const homeRaw = fs.readFileSync(path.join(RAW_DIR, files.find((f) => f.toLowerCase().includes('home'))), 'utf8');
const aboutRaw = fs.readFileSync(path.join(RAW_DIR, files.find((f) => f.toLowerCase().includes('about'))), 'utf8');
const affRaw = fs.readFileSync(path.join(RAW_DIR, files.find((f) => f.toLowerCase().includes('affiliate'))), 'utf8');

function getScriptById(html, id) {
  const re = new RegExp(`<script\\b[^>]*id=["']${id}["'][^>]*>([\\s\\S]*?)<\\/script>`, 'i');
  const m = html.match(re);
  return m ? m[1] : '';
}

const vendorParts = [
  getScriptById(homeRaw, 'jquery-core-js'),
  getScriptById(homeRaw, 'jquery-migrate-js'),
  getScriptById(homeRaw, 'blueberryfunded-bootstrap-js-js'),
  getScriptById(homeRaw, 'blueberryfunded-slick-js'),
  getScriptById(homeRaw, 'blueberryfunded-scrollCue-js'),
  getScriptById(homeRaw, 'blueberryfunded-magnific-popup-js'),
  getScriptById(homeRaw, 'blueberryfunded-gsap-js'),
  getScriptById(homeRaw, 'blueberryfunded-ScrollTrigger-js'),
  getScriptById(homeRaw, 'blueberryfunded-lenis-js'),
  getScriptById(homeRaw, 'blueberryfunded-lottie-js'),
].filter(Boolean);

fs.writeFileSync(path.join(OUT_SCRIPTS, 'apexbridge-vendor.js'), vendorParts.join(';\n\n'), 'utf8');

// Extract custom inline scripts 10, 11, 12 inside Home <main>
const homeMain = homeRaw.slice(homeRaw.indexOf('<main'), homeRaw.indexOf('</main>'));
const homeInlineScripts = [...homeMain.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);

const smoothScrollJs = getScriptById(homeRaw, 'blueberryfunded-smooth-scroll-js');
const mainJs = getScriptById(homeRaw, 'blueberryfunded-main-js-js')
  // Disable right-click/devtools blockers that interfere with normal browser usage
  .replace(/document\.addEventListener\("contextmenu"[\s\S]*?\}\);/g, '')
  .replace(/document\.onkeydown\s*=\s*function\s*\(e\)\s*\{[\s\S]*?\};/g, '');
const newPricingJs = getScriptById(homeRaw, 'blueberryfunded-newpricing-js-js');
const stepsScrollJs = getScriptById(homeRaw, 'blueberryfunded-steps-scroll-js-js');
const aboutScrollJs = getScriptById(aboutRaw, 'blueberryfunded-about-scroll-js-js');
const stepboxScrollJs = getScriptById(affRaw, 'blueberryfunded-stepbox-scroll-js-js');
const lottieAnimJs = getScriptById(homeRaw, 'blueberryfunded-lottie-anim-js');
const videoInviewJs = getScriptById(homeRaw, 'blueberryfunded-video-inview-js');

const runtimeWrapper = `
(function () {
  'use strict';

  var lottieLoaded = false;
  function ensureLottieData() {
    if (window.__LOTTIE && Object.keys(window.__LOTTIE).length) {
      return Promise.resolve();
    }
    if (lottieLoaded) return Promise.resolve();
    lottieLoaded = true;
    return fetch('/data/lottie-assets.json')
      .then(function (r) { return r.ok ? r.json() : {}; })
      .then(function (data) { window.__LOTTIE = data || {}; })
      .catch(function () { window.__LOTTIE = window.__LOTTIE || {}; });
  }

  function runSmoothScrollOnce() {
    if (window.__APEX_SMOOTH_BOOTED__) return;
    window.__APEX_SMOOTH_BOOTED__ = true;
    ${smoothScrollJs}
  }

  function initVisualHelpers() {
    if (typeof jQuery === 'undefined') return;
    var $ = jQuery;

    // Background image, color, and mask attributes
    $('[data-bg-src]').each(function () {
      var src = $(this).attr('data-bg-src');
      if (src) {
        $(this).css('background-image', 'url(' + src + ')');
        $(this).addClass('background-image');
      }
    });
    $('[data-bg-color]').each(function () {
      var color = $(this).attr('data-bg-color');
      if (color) $(this).css('background-color', color);
    });
    $('[data-mask-src]').each(function () {
      var mask = $(this).attr('data-mask-src');
      if (mask) {
        $(this).css({
          'mask-image': 'url(' + mask + ')',
          '-webkit-mask-image': 'url(' + mask + ')'
        }).addClass('bg-mask');
      }
    });

    // Magnific popup video triggers
    if ($.fn.magnificPopup) {
      $('.popup-video').each(function () {
        var $el = $(this);
        if (!$el.data('magnificPopup')) {
          $el.magnificPopup({ type: 'iframe', mainClass: 'mfp-zoom-in', removalDelay: 260 });
        }
      });
    }

    // Slick carousels
    if ($.fn.slick) {
      $('.ot-carousel').each(function () {
        var $otSlider = $(this);
        if ($otSlider.hasClass('slick-initialized')) return;

        function d(data) { return $otSlider.data(data); }
        var prevButton = '<button type="button" class="slick-prev"><svg class="icon-arrow-left ot-icon"><use href="#icon-arrow-left"></use></svg></button>';
        var nextButton = '<button type="button" class="slick-next"><svg class="icon-arrow-right ot-icon"><use href="#icon-arrow-right"></use></svg></button>';

        $otSlider.slick({
          dots: !!d('dots'),
          fade: !!d('fade'),
          arrows: !!d('arrows'),
          speed: d('speed') ? d('speed') : 1000,
          asNavFor: d('asnavfor') ? d('asnavfor') : false,
          autoplay: d('autoplay') === false ? false : true,
          infinite: d('infinite') === false ? false : true,
          slidesToShow: d('slide-show') ? d('slide-show') : 1,
          adaptiveHeight: !!d('adaptive-height'),
          centerMode: !!d('center-mode'),
          autoplaySpeed: d('autoplay-speed') ? d('autoplay-speed') : 8000,
          centerPadding: d('center-padding') ? d('center-padding') : '0',
          focusOnSelect: d('focuson-select') === false ? false : true,
          pauseOnFocus: !!d('pauseon-focus'),
          pauseOnHover: !!d('pauseon-hover'),
          variableWidth: !!d('variable-width'),
          vertical: !!d('vertical'),
          verticalSwiping: !!d('vertical'),
          prevArrow: d('prev-arrow') ? prevButton : '<button type="button" class="slick-prev"><svg class="icon-arrow-left ot-icon"><use href="#icon-arrow-left"></use></svg></button>',
          nextArrow: d('next-arrow') ? nextButton : '<button type="button" class="slick-next"><svg class="icon-arrow-right ot-icon"><use href="#icon-arrow-right"></use></svg></button>',
          rtl: $('html').attr('dir') === 'rtl',
          responsive: [
            { breakpoint: 1600, settings: { arrows: !!d('xl-arrows'), dots: !!d('xl-dots'), slidesToShow: d('xl-slide-show') ? d('xl-slide-show') : d('slide-show'), centerMode: !!d('xl-center-mode'), centerPadding: d('xl-center-padding') ? d('xl-center-padding') : '0' } },
            { breakpoint: 1400, settings: { arrows: !!d('ml-arrows'), dots: !!d('ml-dots'), slidesToShow: d('ml-slide-show') ? d('ml-slide-show') : d('slide-show'), centerMode: !!d('ml-center-mode'), centerPadding: d('ml-center-padding') ? d('ml-center-padding') : '0' } },
            { breakpoint: 1200, settings: { arrows: !!d('lg-arrows'), dots: !!d('lg-dots'), slidesToShow: d('lg-slide-show') ? d('lg-slide-show') : d('slide-show'), centerMode: !!d('lg-center-mode'), centerPadding: d('lg-center-padding') ? d('lg-center-padding') : '0' } },
            { breakpoint: 992, settings: { arrows: !!d('md-arrows'), dots: !!d('md-dots'), slidesToShow: d('md-slide-show') ? d('md-slide-show') : 1, centerMode: !!d('md-center-mode'), centerPadding: 0 } },
            { breakpoint: 768, settings: { arrows: !!d('sm-arrows'), dots: !!d('sm-dots'), slidesToShow: d('sm-slide-show') ? d('sm-slide-show') : 1, centerMode: !!d('sm-center-mode'), centerPadding: 0 } },
            { breakpoint: 576, settings: { arrows: !!d('xs-arrows'), dots: !!d('xs-dots'), slidesToShow: d('xs-slide-show') ? d('xs-slide-show') : 1, centerMode: !!d('xs-center-mode'), centerPadding: 0 } }
          ]
        });
      });
    }

    // Live Now Tabs + Copy Promo Code from theme main.js
    ${mainJs.slice(mainJs.indexOf('/*---------- 10. Copy Promo Code'), mainJs.indexOf('/*----------- 00. Right Click'))}
  }

  function runPageScripts() {
    try { ${newPricingJs} } catch (e) { console.warn('[newpricing]', e); }
    ${homeInlineScripts.map((s) => `try { ${s} } catch (e) { console.warn('[home-inline]', e); }`).join('\n')}
    try { ${stepsScrollJs} } catch (e) { console.warn('[steps-scroll]', e); }
    try { ${aboutScrollJs} } catch (e) { console.warn('[about-scroll]', e); }
    try { ${stepboxScrollJs} } catch (e) { console.warn('[stepbox-scroll]', e); }
    try { ${lottieAnimJs} } catch (e) { console.warn('[lottie-anim]', e); }
    try { ${videoInviewJs} } catch (e) { console.warn('[video-inview]', e); }

    if (typeof scrollCue !== 'undefined' && scrollCue.init) {
      try { scrollCue.init({ percentage: 0.99, duration: 900 }); } catch (e) {}
      try { scrollCue.update && scrollCue.update(); } catch (e) {}
    }

    if (typeof ScrollTrigger !== 'undefined' && ScrollTrigger.refresh) {
      setTimeout(function () {
        try { ScrollTrigger.refresh(); } catch (e) {}
      }, 180);
    }
  }

  window.__APEX_SCROLL_TOP__ = function () {
    if (window.lenis && window.lenis.scrollTo) {
      try { window.lenis.scrollTo(0, { immediate: true }); return; } catch (e) {}
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  window.__APEX_SCROLL_TO_HASH__ = function (hash) {
    if (!hash) return;
    var el = document.querySelector(hash);
    if (!el) return;
    if (window.lenis && window.lenis.scrollTo) {
      try { window.lenis.scrollTo(el, { offset: -80 }); return; } catch (e) {}
    }
    el.scrollIntoView({ behavior: 'smooth' });
  };

  window.__APEX_CLEANUP_PAGE__ = function () {
    if (typeof ScrollTrigger !== 'undefined' && ScrollTrigger.getAll) {
      ScrollTrigger.getAll().forEach(function (st) {
        try { st.kill(true); } catch (e) {}
      });
    }
    document.querySelectorAll('[data-lottie]').forEach(function (box) {
      if (box.blueberryLottie && box.blueberryLottie.destroy) {
        try { box.blueberryLottie.destroy(); } catch (e) {}
        box.blueberryLottie = null;
      }
    });
  };

  window.__APEX_BOOT_PAGE__ = function () {
    runSmoothScrollOnce();
    ensureLottieData().then(function () {
      initVisualHelpers();
      runPageScripts();
    });
  };
})();
`;

fs.writeFileSync(path.join(OUT_SCRIPTS, 'apexbridge-runtime.js'), runtimeWrapper, 'utf8');

const svgStart = homeRaw.indexOf('<svg xmlns="http://www.w3.org/2000/svg" style="display: none;">');
if (svgStart !== -1) {
  const svgEnd = homeRaw.indexOf('</svg>', svgStart) + 6;
  fs.writeFileSync(path.join(OUT_DATA, 'svg-sprite.svg'), homeRaw.slice(svgStart, svgEnd), 'utf8');
}

console.log('Extraction complete!');
console.log('Fonts extracted:', fs.readdirSync(OUT_FONTS).length);
console.log('Images extracted:', fs.readdirSync(OUT_IMAGES).length);
console.log('Single CSS size (KB):', Math.round(fs.statSync(path.join(OUT_STYLES, 'apexbridge.css')).size / 1024));
console.log('Lottie keys:', Object.keys(mergedLottie));
console.log('Site meta:', extractedAssetsMeta);
