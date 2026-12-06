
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
    /**
 * Smooth scrolling — Lenis.
 *
 * Lenis keeps the page on the real window scrollbar and only animates the
 * position it reports, so everything already listening for `scroll` (scrollCue,
 * the sticky footer bar, WooCommerce) keeps working untouched.
 *
 * Three things have to be wired up by hand:
 *
 *   1. GSAP drives the frames. ScrollTrigger and Lenis both want a rAF loop,
 *      and running two of them means the pinned sections (Trade Smarter, the
 *      About track) update a frame behind the scroll and visibly judder. One
 *      ticker, Lenis first, then ScrollTrigger.
 *   2. Overlays stop it. Lenis keeps its own scroll target, so while the mobile
 *      menu or a popup is open the page would still glide underneath.
 *   3. Anchor jumps go through Lenis, offset by the fixed header, which is
 *      measured per click because its height changes with the breakpoint.
 *
 * Requires: lenis.min.js, and gsap.min.js + ScrollTrigger.min.js if present.
 * Loaded before main.js so the instance exists by the time anything else runs.
 */

(function () {
  "use strict";

  if (typeof Lenis === "undefined") {
    console.warn("[smooth-scroll] Lenis not found — native scrolling kept.");
    return;
  }

  // Lenis' own respectReducedMotion only covers programmatic scrollTo, so the
  // wheel has to be switched back to native here. Read live on every event, so
  // flipping the OS setting takes effect without a reload.
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  var lenis = new Lenis({
    // ~1.4s to settle: long enough to read as a glide, short enough that a
    // flick down the pricing table does not feel like it is fighting back.
    duration: 1.2,
    easing: function (t) {
      return Math.min(1, 1.001 - Math.pow(2, -10 * t));
    },
    smoothWheel: !reduceMotion.matches,
    // Phones keep their native momentum. Syncing touch costs the rubber-band
    // and the address-bar collapse, and buys nothing on a trackpad-less device.
    syncTouch: false,
    // The frames come from gsap.ticker below, not from Lenis' own loop.
    autoRaf: false,
    // Handled further down so the fixed header can be measured per click.
    anchors: false,
    // A scrollable panel inside the page (a long dropdown, a code block) keeps
    // its own wheel once it is marked with data-lenis-prevent.
    allowNestedScroll: true,
  });

  // Other theme scripts reach the instance through this. Lenis itself owns
  // `window.lenis` as a version marker, so the name has to be a different one.
  window.blueberryLenis = lenis;

  reduceMotion.addEventListener("change", function (e) {
    lenis.options.smoothWheel = !e.matches;
  });

  /* ---------- 01. One ticker for Lenis and ScrollTrigger ---------- */

  var hasGsap = typeof gsap !== "undefined";
  var hasScrollTrigger = typeof ScrollTrigger !== "undefined";

  if (hasScrollTrigger) {
    lenis.on("scroll", ScrollTrigger.update);
  }

  if (hasGsap) {
    gsap.ticker.add(function (time) {
      lenis.raf(time * 1000); // gsap counts in seconds, Lenis in milliseconds
    });
    // GSAP throttles after a slow frame, which would stall Lenis mid-glide.
    gsap.ticker.lagSmoothing(0);
  } else {
    requestAnimationFrame(function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    });
  }

  /* ---------- 02. Pause while an overlay owns the screen ---------- */

  // The mobile menu, a magnific popup and a Bootstrap modal all cover the page
  // without locking the window scroll, so Lenis is stopped for the duration
  // instead. stop() leaves the scrollbar where it is; start() picks it back up.
  function overlayOpen() {
    return !!document.querySelector(
      ".ot-menu-wrapper.ot-body-visible, .mfp-wrap, .modal.show, body.modal-open"
    );
  }

  var paused = false;
  function syncPaused() {
    var open = overlayOpen();
    if (open === paused) return;
    paused = open;
    if (open) lenis.stop();
    else lenis.start();
  }

  // Narrow on purpose: the mobile menu toggles a class on its own wrapper,
  // magnific appends .mfp-wrap straight to <body>, and Bootstrap puts
  // .modal-open on <body>. Watching those two nodes keeps the observer quiet
  // while sliders and pinned sections churn classes elsewhere.
  var observer = new MutationObserver(syncPaused);

  function watch() {
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"], childList: true });
    var menu = document.querySelector(".ot-menu-wrapper");
    if (menu) {
      observer.observe(menu, { attributes: true, attributeFilter: ["class"] });
    }
    syncPaused();
  }

  /* ---------- 03. Anchor links ---------- */

  // .ot-header is position:fixed at every width, so a target scrolled to the
  // top of the viewport lands underneath it.
  function headerOffset() {
    var header = document.querySelector(".ot-header");
    if (!header) return 0;
    var style = window.getComputedStyle(header);
    if (style.position !== "fixed" && style.position !== "sticky") return 0;
    return header.getBoundingClientRect().height + 20;
  }

  function onAnchorClick(e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

    var link = e.target.closest && e.target.closest('a[href*="#"]');
    if (!link) return;

    // Bootstrap tabs, accordions and magnific triggers own their own clicks.
    if (link.hasAttribute("data-bs-toggle") || link.hasAttribute("data-toggle")) return;
    if (link.getAttribute("role") === "tab") return;
    if (link.getAttribute("target") === "_blank") return;

    // Same document only — "/#pricing" from another page is a real navigation.
    var url;
    try {
      url = new URL(link.href, window.location.href);
    } catch (err) {
      return;
    }
    if ((url.protocol !== "http:" && url.protocol !== "https:") || url.origin !== window.location.origin || url.pathname !== window.location.pathname) return;

    var hash = url.hash;
    if (!hash || !/^#[A-Za-z0-9_-]+$/.test(hash)) return;

    var target = document.getElementById(hash.slice(1));
    if (!target) return;

    e.preventDefault();
    lenis.scrollTo(target, { offset: -headerOffset() });
    history.pushState(null, "", hash);
  }

  function init() {
    watch();
    // Capture, not bubble: the mobile menu calls stopPropagation() on clicks
    // inside it (main.js, otmobilemenu), so its own "Get Funded" link never
    // reaches a listener on document during the bubble phase and would fall
    // back to a native jump straight under the fixed header.
    document.addEventListener("click", onAnchorClick, true);

    // The pinned sections measure themselves on load; Lenis changing how the
    // page scrolls does not move anything, but a refresh after the images have
    // settled costs nothing and keeps the pin ranges honest.
    if (hasScrollTrigger) {
      window.addEventListener("load", function () {
        ScrollTrigger.refresh();
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

  }

  function initVisualHelpers() {
    if (typeof jQuery === 'undefined') return;
    var $ = jQuery;

    function isSafeAssetPath(src) {
      return (
        typeof src === 'string' &&
        src.charAt(0) === '/' &&
        src.charAt(1) !== '/' &&
        src.indexOf('..') === -1 &&
        /^\/[A-Za-z0-9_./-]+$/.test(src)
      );
    }

    function isSafeCssColor(color) {
      return (
        typeof color === 'string' &&
        /^(?:#[0-9a-fA-F]{3,8}|rgba?\(\s*\d{1,3}(?:\s*,\s*\d{1,3}){2}(?:\s*,\s*(?:0|1|0?\.\d+))?\s*\)|[a-zA-Z]{3,20})$/.test(color.trim())
      );
    }

    // Background image, color, and mask attributes
    $('[data-bg-src]').each(function () {
      var src = $(this).attr('data-bg-src');
      if (isSafeAssetPath(src)) {
        $(this).css('background-image', 'url("' + src + '")');
        $(this).addClass('background-image');
      }
    });
    $('[data-bg-color]').each(function () {
      var color = $(this).attr('data-bg-color');
      if (isSafeCssColor(color)) $(this).css('background-color', color.trim());
    });
    $('[data-mask-src]').each(function () {
      var mask = $(this).attr('data-mask-src');
      if (isSafeAssetPath(mask)) {
        $(this).css({
          'mask-image': 'url("' + mask + '")',
          '-webkit-mask-image': 'url("' + mask + '")'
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
    /*---------- 10. Copy Promo Code ----------*/
    // Two places hand out a promo code: the .voucher-copy button in the header
    // ticker and the big .copy-code button on the CTA banner. Clicking either
    // copies the code and cross-fades its label to "Copied", then back.
    //
    // The label fades rather than being swapped outright, and the element that
    // sets the width is pinned for the duration -- "Copied" is a different
    // length to the code, and a reflow shoves a running marquee sideways or
    // slides the arrow divider on the banner.
    (function () {
        var FADE_MS = 200;   // must match the label opacity transition in the SCSS
        var HOLD_MS = 1600;  // how long "Copied" stays up
        var LABEL = "Copied";

        // Where each trigger keeps its code, and which box owns the width.
        // .voucher-copy is a plain pill, so the button itself is pinned; the
        // banner's .code sits next to a divider and an arrow, so only the code
        // is pinned and the rest of the button stays where it is.
        var TARGETS = [
            { trigger: ".voucher-copy", label: ".text", lock: "trigger" },
            { trigger: ".copy-code",    label: ".code", lock: "label"   }
        ];

        // The clipboard API needs a secure context; anything else (plain http
        // on a staging box, an old browser) falls back to the textarea trick.
        function legacyCopy(text) {
            var ta = document.createElement("textarea");
            ta.value = text;
            ta.setAttribute("readonly", "");
            ta.style.cssText = "position:fixed;top:0;left:-9999px;opacity:0";
            document.body.appendChild(ta);
            ta.select();
            try { ta.setSelectionRange(0, ta.value.length); } catch (e) {}
            var ok = false;
            try { ok = document.execCommand("copy"); } catch (e) {}
            document.body.removeChild(ta);
            return ok;
        }

        function writeClipboard(text, done) {
            if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
                navigator.clipboard.writeText(text).then(function () {
                    done(true);
                })["catch"](function () {
                    done(legacyCopy(text));
                });
                return;
            }
            done(legacyCopy(text));
        }

        function bind(trigger, spec) {
            var label = trigger.querySelector(spec.label);
            if (!label) return;

            // The banner label is "PRIME30" followed by a copy icon, so only the
            // leading text node may be rewritten -- textContent would take the
            // <svg> with it.
            var node = label.firstChild;
            if (!node || node.nodeType !== 3) return;

            // Read once, at bind time: a click landing while "Copied" is up must
            // not capture that as the code.
            var code = node.nodeValue.trim();
            if (!code) return;

            var lock = spec.lock === "label" ? label : trigger;
            var fadeTimer = null;
            var holdTimer = null;

            function swap(next, after) {
                if (fadeTimer) clearTimeout(fadeTimer);
                label.classList.add("is-fading");
                fadeTimer = setTimeout(function () {
                    fadeTimer = null;
                    node.nodeValue = next;
                    label.classList.remove("is-fading");
                    if (after) after();
                }, FADE_MS);
            }

            trigger.addEventListener("click", function (e) {
                e.preventDefault();

                writeClipboard(code, function (ok) {
                    if (!ok) return;

                    // Measured before the text changes, so the lock is the width
                    // the code needs. Re-clicks re-measure the already locked
                    // width, which is the same number.
                    lock.style.minWidth = lock.getBoundingClientRect().width + "px";

                    if (holdTimer) clearTimeout(holdTimer);

                    swap(LABEL);
                    holdTimer = setTimeout(function () {
                        holdTimer = null;
                        swap(code, function () {
                            lock.style.minWidth = "";
                        });
                    }, HOLD_MS);
                });
            });
        }

        for (var t = 0; t < TARGETS.length; t++) {
            var triggers = document.querySelectorAll(TARGETS[t].trigger);
            for (var i = 0; i < triggers.length; i++) {
                bind(triggers[i], TARGETS[t]);
            }
        }
    })();


    /*---------- 11. Live Now Tabs ----------*/
    // The .live-tab buttons above the CTA banner choose which banner is on
    // show. Each button names its banner by class in data-live-tab, so the
    // pairing lives in the markup and a third offer is two lines of HTML.
    //
    // A .live-tabs group with no data-live-tab is left inert rather than
    // guessed at by position -- other pages ship the same markup unwired.
    (function () {
        var groups = document.querySelectorAll(".live-tabs");

        for (var g = 0; g < groups.length; g++) bindGroup(groups[g]);

        function bindGroup(group) {
            var tabs = group.querySelectorAll(".live-tab[data-live-tab]");
            if (tabs.length < 2) return;

            // Banners are siblings of .live-now, not children of it, so the
            // surrounding .container is the smallest box that holds both.
            var scope = group.closest(".container") || document;

            // Resolve every panel once. A tab whose banner is missing from the
            // page drops out of the group instead of blanking the section.
            var pairs = [];
            for (var t = 0; t < tabs.length; t++) {
                var tabCls = tabs[t].getAttribute("data-live-tab");
                if (!tabCls || !/^[A-Za-z0-9_-]+$/.test(tabCls)) continue;
                var panel = scope.querySelector("." + tabCls);
                if (panel) pairs.push({ tab: tabs[t], panel: panel });
            }
            if (pairs.length < 2) return;

            function select(index) {
                for (var i = 0; i < pairs.length; i++) {
                    var on = i === index;
                    pairs[i].tab.classList.toggle("active", on);
                    pairs[i].panel.style.display = on ? "" : "none";

                    // scrollCue holds [data-cue] at opacity 0 until it scrolls
                    // into view, and it cannot measure a display:none banner.
                    // Flagging the one being revealed hands it straight over to
                    // the shown state; the banner visible on load is left alone
                    // so its entrance animation still plays.
                    if (on) pairs[i].panel.setAttribute("data-show", "true");
                }
            }

            var start = 0;
            for (var a = 0; a < pairs.length; a++) {
                if (pairs[a].tab.classList.contains("active")) { start = a; break; }
            }

            // Hide the rest without touching the starting banner, so the markup
            // and the JS agree before the first click.
            for (var h = 0; h < pairs.length; h++) {
                if (h !== start) pairs[h].panel.style.display = "none";
            }

            pairs.forEach(function (pair, i) {
                pair.tab.addEventListener("click", function () { select(i); });
            });
        }
    })();


    // 
  }

  function runPageScripts() {
    try { /**
 * Blueberry Funded — Pricing Page
 * newpricing.js
 *
 * All product text lives in page-home.php (translatable).
 * This module only updates active states, prices, and CTA links.
 */
(function () {
  'use strict';

  // ── Data (prices & variant IDs only — labels/names are in HTML) ───────────
  var EVAL_SIZES    = ['$2.5K','$5K','$10K','$25K','$50K','$100K','$200K'];
  var INSTANT_SIZES = ['$1.25K','$2.5K','$5K','$10K','$25K','$50K','$100K'];

  var EVAL_PRODUCTS = [
    {
      id: 'prime',
      // discount: fraction taken off the list price. The card then shows the
      // list price struck through, the reduced price in the card colour, and a
      // "% OFF" badge next to the "one-time fee" label. Set to 0 or remove the
      // key to sell a product at list price again. coupon is appended to the
      // badge text as "30% Off | CODE"; drop the key to show the rate alone.
      //
      // $200K is discontinued (variations 779236 MT5 / 779235 TradeLocker), so
      // the card and its comparison column drop out at that size. Purchase is
      // also blocked server side in functions.php (bbf_discontinued_variation_ids).
      discount: 0.30, coupon: 'PRIME30',
      unavailableSizes: ['$200K'],
      prices:     {'$2.5K':37,  '$5K':69,   '$10K':112,  '$25K':206,  '$50K':434,  '$100K':893 },
      variantIds: {'$2.5K':779231,'$5K':400389,'$10K':400393,'$25K':400397,'$50K':400401,'$100K':400405 },
      avgPayouts: {'$2.5K':64,  '$5K':254,  '$10K':472,  '$25K':942,  '$50K':1522, '$100K':2635 }
    },
    {
      // "Flex 1 Step" (internal id 'one-step'). MT5 variant IDs.
      // unavailableSizes hides the card and its comparison column entirely for
      // those sizes, as opposed to a size simply missing from prices, which
      // shows the card greyed out with "N/A for this size". The same rule is
      // enforced server side by excelprop_blocked_variation_combos().
      id: 'one-step',
      discount: 0.30, coupon: 'FLEX30',
      unavailableSizes: ['$2.5K', '$200K'],
      prices:     {'$5K':105, '$10K':155,  '$25K':330,  '$50K':490,  '$100K':835,  '$200K':1600 },
      variantIds: {'$5K':1073038,'$10K':1073044,'$25K':1073046,'$50K':1073048,'$100K':1073050,'$200K':1073052 },
      avgPayouts: {'$5K':154, '$10K':362,  '$25K':864,  '$50K':1362, '$100K':2172 }
    },
    {
      // "1 Step" (attribute slug '1-step'). Sold at list price, so no discount
      // or coupon key. $2.5K is not offered, so it is listed in
      // unavailableSizes and the card drops out of the grid at that size rather
      // than sitting there greyed out.
      id: '1-step',
      unavailableSizes: ['$2.5K'],
      prices:     {'$5K':44,  '$10K':82.5, '$25K':202,  '$50K':340,   '$100K':605,  '$200K':1210 },
      variantIds: {'$5K':6034,'$10K':6022, '$25K':6031, '$50K':6037,  '$100K':6025, '$200K':6028 },
      avgPayouts: {'$5K':176, '$10K':465,  '$25K':925,  '$50K':1239,  '$100K':2643, '$200K':3533 }
    }
  ];

  var INSTANT_PRODUCTS = [
    {
      id: 'instant-elite',
      prices:     {'$2.5K':100,   '$5K':200,   '$10K':400,   '$25K':800,   '$50K':1500, '$100K':2800 },
      variantIds: {'$2.5K':333340,'$5K':333344,'$10K':333348,'$25K':333352,'$50K':333361 ,'$100K':1058641 },
      avgPayouts: {'$2.5K':208, '$5K':214, '$10K':389, '$25K':533, '$50K':964, '$100K':1457 }
    },
    {
      id: 'instant-lite',
      prices:     {'$1.25K':42.5,  '$2.5K':58.5,  '$5K':85.5,  '$10K':125,   '$25K':314,   '$50K':404,   '$100K':707 },
      variantIds: {'$1.25K':333369,'$2.5K':333373,'$5K':333377,'$10K':333381,'$25K':333385,'$50K':333389,'$100K':333393 },
      avgPayouts: {'$1.25K':100, '$2.5K':137, '$5K':236, '$10K':411, '$25K':584, '$50K':968, '$100K':1616, '$200K':11340 }
    }
  ];

  // ── State ─────────────────────────────────────────────────────────────────
  var state = {
    model    : 'eval',
    selected : 'prime',
    compOpen : false,
    size     : '$50K'
  };

  // ── Helpers ───────────────────────────────────────────────────────────────
  function currentProducts() {
    return state.model === 'eval' ? EVAL_PRODUCTS : INSTANT_PRODUCTS;
  }

  function currentSizes() {
    return state.model === 'eval' ? EVAL_SIZES : INSTANT_SIZES;
  }

  function isHidden(product) {
    return !!(product.unavailableSizes && product.unavailableSizes.indexOf(state.size) !== -1);
  }

  function getPrice(product) {
    // Returning null for a hidden product is what makes resolveSelection() and
    // setSel() treat it as unselectable, so no extra guarding is needed there.
    if (isHidden(product)) return null;
    return product.prices[state.size] != null ? product.prices[state.size] : null;
  }

  function getVariantId(product) {
    return product.variantIds[state.size] || null;
  }

  function fmtPrice(val) {
    if (val === null || val === undefined) return '—';
    return '$' + (Number.isInteger(val) ? val : val.toFixed(2));
  }

  function fmtPayout(val) {
    if (val == null) return '—';
    return '$' + String(val).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  function el(id) { return document.getElementById(id); }

  // ── Coupon badge ──────────────────────────────────────────────────────────
  // The badge holds a text span plus an inline SVG, so its label is written to
  // the span and never to the badge itself, otherwise a re-render on a size
  // change would wipe the icon out of the DOM.
  function setSvgIcon(svgEl, kind) {
    if (!svgEl) return;
    while (svgEl.firstChild) svgEl.removeChild(svgEl.firstChild);
    var ns = 'http://www.w3.org/2000/svg';
    if (kind === 'copy') {
      var rect = document.createElementNS(ns, 'rect');
      rect.setAttribute('x', '9');
      rect.setAttribute('y', '9');
      rect.setAttribute('width', '11');
      rect.setAttribute('height', '11');
      rect.setAttribute('rx', '2');
      var path = document.createElementNS(ns, 'path');
      path.setAttribute('d', 'M5 15V5a2 2 0 0 1 2-2h10');
      svgEl.appendChild(rect);
      svgEl.appendChild(path);
    } else {
      var tick = document.createElementNS(ns, 'path');
      tick.setAttribute('d', 'M20 6 9 17l-5-5');
      svgEl.appendChild(tick);
    }
  }
  var COPIED_MS = 1600;

  function setBadge(badge, label, code) {
    // A pending "Copied" revert would otherwise fire later and put the old
    // size's label back over the one being set here.
    if (badge.bbRevertTimer) {
      clearTimeout(badge.bbRevertTimer);
      badge.bbRevertTimer = null;
    }

    var textEl = badge.querySelector('.bb-card__price-badge-text');
    var iconEl = badge.querySelector('.bb-card__price-badge-icon');

    if (textEl) textEl.textContent = label;
    if (iconEl) {
      setSvgIcon(iconEl, 'copy');
      iconEl.style.display = code ? '' : 'none';
    }

    if (code) {
      badge.setAttribute('data-coupon', code);
      badge.setAttribute('title', 'Copy coupon code');
      badge.style.cursor = 'pointer';
    } else {
      badge.removeAttribute('data-coupon');
      badge.removeAttribute('title');
      badge.style.cursor = 'default';
    }
  }

  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:0;left:-9999px;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    try { ta.setSelectionRange(0, ta.value.length); } catch (e) {}
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    return ok;
  }

  function writeClipboard(text, done) {
    if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () {
        done(true);
      })['catch'](function () {
        done(legacyCopy(text));
      });
      return;
    }
    done(legacyCopy(text));
  }

  function copyCoupon(badge) {
    if (!badge) return;
    var code = badge.getAttribute('data-coupon');
    if (!code) return;

    writeClipboard(code, function (ok) {
      if (!ok) return;

      var textEl = badge.querySelector('.bb-card__price-badge-text');
      var iconEl = badge.querySelector('.bb-card__price-badge-icon');
      // Only capture the label if no revert is already pending, so a second
      // click while showing "Copied" cannot store "Copied" as the label.
      if (!badge.bbRevertTimer && textEl) badge.bbLabel = textEl.textContent;

      if (textEl) textEl.textContent = 'Copied';
      if (iconEl) setSvgIcon(iconEl, 'tick');

      if (badge.bbRevertTimer) clearTimeout(badge.bbRevertTimer);
      badge.bbRevertTimer = setTimeout(function () {
        badge.bbRevertTimer = null;
        if (textEl && badge.bbLabel) textEl.textContent = badge.bbLabel;
        if (iconEl) setSvgIcon(iconEl, 'copy');
      }, COPIED_MS);
    });
  }

  function bindBadges() {
    var badges = document.querySelectorAll('.bb-card__price-badge');
    for (var i = 0; i < badges.length; i++) {
      (function (badge) {
        if (badge.bbBound) return;
        badge.bbBound = true;

        // stopPropagation keeps the click off the card, which would otherwise
        // run its own onclick and change the selection.
        badge.addEventListener('click', function (e) {
          e.preventDefault();
          e.stopPropagation();
          copyCoupon(badge);
        });

        badge.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
            e.preventDefault();
            e.stopPropagation();
            copyCoupon(badge);
          }
        });
      }(badges[i]));
    }
  }

  function firstAvailableProduct() {
    var products = currentProducts();
    for (var i = 0; i < products.length; i++) {
      if (getPrice(products[i]) !== null) return products[i];
    }
    return null;
  }

  function resolveSelection() {
    var products = currentProducts();
    var current  = null;
    for (var i = 0; i < products.length; i++) {
      if (products[i].id === state.selected) { current = products[i]; break; }
    }
    if (!current || getPrice(current) === null) {
      var fallback = firstAvailableProduct();
      state.selected = fallback ? fallback.id : '';
    }
  }

  // ── Public API ────────────────────────────────────────────────────────────
  function setModel(m) {
    state.model = m;
    var products = currentProducts();
    state.selected = products[0].id;
    var sizes = currentSizes();
    state.size = sizes[Math.floor(sizes.length / 2)];
    resolveSelection();

    var wrap = el('cardsWrap');
    wrap.style.opacity   = '0';
    wrap.style.transform = 'translateY(10px)';

    setTimeout(function () {
      render();
      wrap.style.transition = 'all 0.35s ease';
      wrap.style.opacity    = '1';
      wrap.style.transform  = 'translateY(0)';
    }, 150);
  }

  function setSize(s) {
    state.size = s;
    resolveSelection();
    render();
  }

  function setSel(id) {
    var products = currentProducts();
    for (var i = 0; i < products.length; i++) {
      if (products[i].id === id) {
        if (getPrice(products[i]) !== null) state.selected = id;
        break;
      }
    }
    render();
  }

  function toggleComp() {
    state.compOpen = !state.compOpen;
    el('compTable').classList.toggle('open', state.compOpen);
    el('compToggleShow').style.display = state.compOpen ? 'none' : '';
    el('compToggleHide').style.display = state.compOpen ? ''     : 'none';
  }

  // ── Render ────────────────────────────────────────────────────────────────
  function render() {
    var products = currentProducts();

    // 1. Model toggle buttons
    el('modelEval').className    = 'bb-model-btn bb-model-btn--eval'    + (state.model === 'eval'    ? ' active' : '');
    el('modelInstant').className = 'bb-model-btn bb-model-btn--instant' + (state.model === 'instant' ? ' active' : '');

    // 2. Size pills — show correct group, mark active pill
    var evalPills    = el('sizePills-eval');
    var instantPills = el('sizePills-instant');
    evalPills.style.display    = state.model === 'eval'    ? '' : 'none';
    instantPills.style.display = state.model === 'instant' ? '' : 'none';

    var activePillGroup = state.model === 'eval' ? evalPills : instantPills;
    var pills = activePillGroup.querySelectorAll('.bb-size-pill');
    for (var i = 0; i < pills.length; i++) {
      pills[i].className = 'bb-size-pill' + (pills[i].getAttribute('data-size') === state.size ? ' active' : '');
    }

    // 3. Card grids — show correct group, update each card
    var evalGrid    = el('cardGrid-eval');
    var instantGrid = el('cardGrid-instant');
    evalGrid.style.display    = state.model === 'eval'    ? '' : 'none';
    instantGrid.style.display = state.model === 'instant' ? '' : 'none';

    var activeGrid = state.model === 'eval' ? evalGrid : instantGrid;

    // Count what is actually on screen for this size, so the grid does not keep
    // a column open for a card that is not being rendered.
    var visibleCount = 0;
    for (var v = 0; v < products.length; v++) {
      if (!isHidden(products[v])) visibleCount++;
    }

    // Drop to the same single card layout the Synthetic model uses: .one-col is
    // a centred flex row, so the card keeps its own width instead of stretching
    // across the grid. The stylesheet's .two-cols .bb-card:only-child rule
    // cannot do this for us, because a card hidden with display:none is still a
    // child and the card left over is never :only-child.
    // .one-col already carries display:flex in the stylesheet, and the visible
    // grid's inline display was cleared a few lines above, so no inline display
    // is needed here.
    //
    // The column count comes from what is on screen, not from products.length:
    // with three Evaluation products, $200K hides Flex 1 Step and a grid still
    // set to three columns would leave a gap where that card used to be.
    var colsClass = visibleCount === 1 ? 'one-col'
                  : visibleCount === 2 ? 'two-cols'
                  : 'three-cols';

    activeGrid.className = 'bb-cards ' + colsClass;
    activeGrid.style.gridTemplateColumns = '';

    for (var j = 0; j < products.length; j++) {
      var p          = products[j];
      var card       = el('card-' + p.id);
      if (!card) continue;

      var hidden     = isHidden(p);
      card.style.display = hidden ? 'none' : '';

      if (hidden) {
        // Clear any active or disabled state left from a size where this card
        // was on screen, so it cannot come back styled as the selection.
        card.className = 'bb-card d' + (j + 1);
        card.style.maxWidth = '';
        card.style.width    = '';
        continue;
      }

      // In the single card layout, constrain to the same width the Synthetic
      // card uses so both models present identically.
      card.style.maxWidth = visibleCount === 1 ? '420px' : '';
      card.style.width    = visibleCount === 1 ? '100%'  : '';

      var pr         = getPrice(p);
      var isActive   = state.selected === p.id;
      var isDisabled = pr === null;
      var variantId  = getVariantId(p);

      // Card class & inline styles
      card.className   = 'bb-card d' + (j + 1) + (isActive ? ' active' : '') + (isDisabled ? ' bb-card--disabled' : '');
      card.style.borderColor = '';
      card.style.boxShadow   = '';
      card.style.opacity     = isDisabled ? '0.6' : '1';
      card.style.cursor      = isDisabled ? 'not-allowed' : 'pointer';

      // Radio
      var radio    = card.querySelector('.bb-card__radio');
      var radioDot = card.querySelector('.bb-card__radio-dot');
      if (radio)    radio.style.borderColor = '';
      if (radioDot) radioDot.style.display  = isDisabled ? 'none' : '';

      // Price area
      var priceEl      = card.querySelector('.bb-card__price');
      var priceOrigEl  = card.querySelector('.bb-card__price-original');
      var labelEl      = card.querySelector('.bb-card__price-label');
      var priceNaEl    = card.querySelector('.bb-card__price-na');
      var badgeEl      = card.querySelector('.bb-card__price-badge');
      var isPrime      = p.id === 'prime';
      var discount     = p.discount > 0 ? p.discount : 0;
      var hasDiscount  = discount > 0 && pr !== null;

      if (isDisabled) {
        if (priceOrigEl) priceOrigEl.style.display = 'none';
        if (badgeEl)     badgeEl.style.display  = 'none';
        if (priceEl)     priceEl.style.display  = 'none';
        if (labelEl)     labelEl.style.display  = 'none';
        if (priceNaEl)   priceNaEl.style.display = '';
      } else {
        if (priceOrigEl) {
          priceOrigEl.style.display = hasDiscount ? 'inline-block' : 'none';
          if (hasDiscount) priceOrigEl.textContent = fmtPrice(pr);
        }
        if (badgeEl) {
          badgeEl.style.display = hasDiscount ? '' : 'none';
          if (hasDiscount) {
            setBadge(badgeEl, Math.round(discount * 100) + '% Off'
                            + (p.coupon ? ' | ' + p.coupon : ''), p.coupon || '');
          }
        }
        if (priceEl) {
          priceEl.style.display  = '';
          priceEl.textContent    = hasDiscount ? '$' + (pr * (1 - discount)).toFixed(2) : fmtPrice(pr);
        }
        if (labelEl)   labelEl.style.display  = '';
        if (priceNaEl) priceNaEl.style.display = 'none';
      }

      // CTA
      var ctaSelect = card.querySelector('.cta-select');
      var ctaBuy    = card.querySelector('.cta-buy');
      var ctaNa     = card.querySelector('.cta-na');

      if (isDisabled) {
        if (ctaSelect) ctaSelect.style.display = 'none';
        if (ctaBuy)    ctaBuy.style.display    = 'none';
        if (ctaNa)     ctaNa.style.display     = '';
      } else if (variantId) {
        // Every card on sale carries its checkout link, selected or not: the
        // box selects, the CTA goes straight to checkout. Labels and the hover
        // look are handled in the page stylesheet.
        if (ctaSelect) ctaSelect.style.display = 'none';
        if (ctaBuy) {
          ctaBuy.style.display  = '';
            // PRIME30 coupon temporarily disabled, restore by appending '&coupon-apply=PRIME30' to the isPrime branch
          var safeVariant = parseInt(variantId, 10);
          ctaBuy.href           = Number.isFinite(safeVariant)
            ? '/checkout/?add-to-cart=' + safeVariant
            : '#';
          ctaBuy.style.background = '';
          ctaBuy.style.boxShadow  = '';
          ctaBuy.style.border     = '';
        }
        if (ctaNa) ctaNa.style.display = 'none';
      } else {
        if (ctaSelect) {
          ctaSelect.style.display  = '';
          ctaSelect.style.background = '';
          ctaSelect.style.boxShadow  = '';
          ctaSelect.style.border     = '';
        }
        if (ctaBuy) ctaBuy.style.display = 'none';
        if (ctaNa)  ctaNa.style.display  = 'none';
      }

      // Avg Payout
      var avgEl = card.querySelector('.avg-number');
      if (avgEl) {
        var ap = p.avgPayouts ? p.avgPayouts[state.size] : null;
        avgEl.textContent = ap != null ? fmtPayout(ap) : '—';
      }
    }

    // 4. Comparison tables — show correct group
    var evalTable    = el('compTable-eval');
    var instantTable = el('compTable-instant');
    evalTable.style.display    = state.model === 'eval'    ? '' : 'none';
    instantTable.style.display = state.model === 'instant' ? '' : 'none';

    var activeTable = state.model === 'eval' ? evalTable : instantTable;

    // Drop the column for any product hidden at this size. .cols-1 is already
    // defined in the stylesheet for exactly this, so swap the class rather than
    // writing an inline grid width over it.
    var compRows = activeTable.querySelectorAll('.bb-comp-row');
    for (var r = 0; r < compRows.length; r++) {
      var row = compRows[r];

      // Remember the authored column class the first time we touch a row, so
      // restoring it puts back exactly what the template had. The Instant table
      // uses cols-6, not cols-2, so assuming a value here would silently
      // rewrite its layout.
      if (!row.hasAttribute('data-cols-default')) {
        var authored = row.className.match(/\bcols-(\d+)\b/);
        row.setAttribute('data-cols-default', authored ? authored[1] : '');
      }

      var defaultCols = row.getAttribute('data-cols-default');
      if (!defaultCols) continue;

      // Only narrow the row, never widen it: the authored class is the truth
      // when every product is on screen. The Instant table is authored cols-6
      // for two products, so deriving the class from visibleCount in that case
      // would rewrite its layout.
      var targetCols = visibleCount < products.length ? String(visibleCount) : defaultCols;

      row.className = row.className.replace(/\bcols-\d+\b/g, '').replace(/\s+/g, ' ').trim();
      row.classList.add('cols-' + targetCols);
    }

    // Update column header visibility and selected state
    var heads = activeTable.querySelectorAll('[data-comp-head]');
    for (var h = 0; h < heads.length; h++) {
      var head = heads[h];
      var hpid = head.getAttribute('data-comp-head');
      var hprod = null;
      for (var hp = 0; hp < products.length; hp++) {
        if (products[hp].id === hpid) { hprod = products[hp]; break; }
      }

      if (hprod) {
        head.style.display = isHidden(hprod) ? 'none' : '';
        head.style.color   = '';
      }

      // Mirrors .bb-comp-cell: the selected column's header carries .active so
      // [data-comp-head].active in _pricing.scss can style it.
      head.classList.toggle('active', state.selected === hpid);
    }

    // Update cell active states and price values
    var cells = activeTable.querySelectorAll('.bb-comp-cell');
    for (var c = 0; c < cells.length; c++) {
      var cell  = cells[c];
      var cpid  = cell.getAttribute('data-product');
      var crow  = cell.getAttribute('data-row');
      var isAct = state.selected === cpid;
      var cprod = null;
      for (var cp = 0; cp < products.length; cp++) {
        if (products[cp].id === cpid) { cprod = products[cp]; break; }
      }

      if (cprod) {
        cell.style.display = isHidden(cprod) ? 'none' : '';
        if (isHidden(cprod)) continue;
      }

      cell.classList.toggle('active', isAct);

      // The comp table is styled entirely from .bb-comp-cell.active in
      // _pricing.scss. Clear instead of skip: the authored markup carries a
      // per-product inline colour on the selected column that would otherwise
      // outrank the stylesheet.
      cell.style.color      = '';
      cell.style.background = '';

      // Refresh price text
      if (crow === 'price') {
        var priceSpan = cell.querySelector('.comp-price-val');
        if (priceSpan && cprod) {
          var cpr = getPrice(cprod);
          priceSpan.textContent = cpr !== null ? fmtPrice(cpr) : '—';
        }
      }
    }

    // Keep comparison panel open/closed
    el('compTable').classList.toggle('open', state.compOpen);
  }

  // ── Init ──────────────────────────────────────────────────────────────────
  function init() {
    function boot() {
      bindBadges();
      render();
    }
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', boot);
    } else {
      boot();
    }
  }

  // ── Expose ────────────────────────────────────────────────────────────────
  window.BBFunding = {
    setModel  : setModel,
    setSize   : setSize,
    setSel    : setSel,
    toggleComp: toggleComp,
    copyCoupon: copyCoupon
  };

  init();

}()); } catch (e) { console.warn('[newpricing]', e); }
    try { 
            (function() {
                'use strict';

                // Prices and variant IDs per product. Card text lives in the markup
                // above; the comparison columns are matched by data-product.
                var SYN = {
                    size: '$50K',
                    selected: 'synthetic-1-step',
                    // Sub tab on screen ('eval' or 'instant') and the card each
                    // sub tab last had selected, so switching back restores it.
                    group: 'eval',
                    selectedBy: {
                        eval: 'synthetic-1-step',
                        instant: 'synthetic-instant'
                    },
                    products: [{
                        id: 'synthetic-demo',
                        group: 'eval',
                        fixedSize: '$10K',
                        highlight: true,
                        prices:   {'$10K': 0},
                        variants: {'$10K': 1119810}
                    }, {
                        id: 'synthetic-instant',
                        group: 'instant',
                        prices:   {'$2.5K': 47, '$5K': 95, '$10K': 175, '$25K': 308, '$50K': 640, '$100K': 1000},
                        variants: {'$2.5K': 1082525, '$5K': 1082526, '$10K': 1082527, '$25K': 1082529, '$50K': 1082530, '$100K': 1082531}
                    }, {
                        id: 'synthetic-instant-core',
                        group: 'instant',
                        prices:   {'$2.5K': 29, '$5K': 59, '$10K': 114, '$20K': 164, '$30K': 234, '$50K': 414, '$100K': 649},
                        variants: {'$2.5K': 1119782, '$5K': 1119781, '$10K': 1119780, '$20K': 1119778, '$30K': 1119777, '$50K': 1119776, '$100K': 1119775}
                    }, {
                        id: 'synthetic-1-step',
                        group: 'eval',
                        prices:   {'$2.5K': 39, '$5K': 71, '$10K': 143, '$25K': 246, '$50K': 520, '$100K': 800},
                        variants: {'$2.5K': 1082510, '$5K': 1082511, '$10K': 1082512, '$25K': 1082513, '$50K': 1082514, '$100K': 1082515}
                    }, {
                        id: 'synthetic-2-step',
                        group: 'eval',
                        prices:   {'$2.5K': 34, '$5K': 62, '$10K': 125, '$25K': 216, '$50K': 455, '$100K': 700},
                        variants: {'$2.5K': 1082518, '$5K': 1082519, '$10K': 1082520, '$25K': 1082521, '$50K': 1082522, '$100K': 1082523}
                    }, {
                        id: 'synthetic-3-step',
                        group: 'eval',
                        prices:   {'$2.5K': 19, '$5K': 25, '$10K': 39, '$20K': 49, '$30K': 69, '$50K': 129, '$100K': 199},
                        variants: {'$2.5K': 1119799, '$5K': 1119798, '$10K': 1119797, '$20K': 1119796, '$30K': 1119795, '$50K': 1119794, '$100K': 1119793}
                    }]
                };

                var CHECKOUT_BASE = '/checkout/?add-to-cart=';
                var SWAP_DELAY = 160;

                function el(id) {
                    return document.getElementById(id);
                }

                function fmtPrice(v) {
                    if (v === null || v === undefined) return 'N/A';
                    if (parseFloat(v) === 0) return 'Free';
                    return '$' + (parseFloat(v) === parseInt(v, 10) ? v : parseFloat(v).toFixed(2));
                }

                function findProduct(id) {
                    for (var i = 0; i < SYN.products.length; i++) {
                        if (SYN.products[i].id === id) return SYN.products[i];
                    }
                    return null;
                }

                // A product with fixedSize (the free demo) is offered at one size
                // only and stays available whichever size pill is active.
                function sizeFor(p) {
                    return p.fixedSize || SYN.size;
                }

                function isAvailable(p) {
                    var s = sizeFor(p);
                    return p.prices[s] !== undefined && p.variants[s] !== undefined;
                }

                // On screen: in the active sub tab and sold at the active size.
                function isShown(p) {
                    return p.group === SYN.group && isAvailable(p);
                }

                function renderSubTabs() {
                    var map = { eval: 'synSubEval', instant: 'synSubInstant' };
                    for (var g in map) {
                        if (!map.hasOwnProperty(g)) continue;
                        var b = el(map[g]);
                        if (!b) continue;
                        var on = SYN.group === g;
                        b.className = 'bb-syn-sub-btn' + (on ? ' active' : '');
                        b.setAttribute('aria-selected', on ? 'true' : 'false');
                    }
                }

                function renderSynthetic() {
                    var pills = el('sizePills-synthetic');
                    if (pills) {
                        var btns = pills.querySelectorAll('.bb-size-pill');
                        for (var i = 0; i < btns.length; i++) {
                            btns[i].className = 'bb-size-pill' + (btns[i].getAttribute('data-size') === SYN.size ? ' active' : '');
                        }
                    }

                    renderSubTabs();

                    // Fall back to the sub tab's own pick, then to the first product
                    // on sale at this size, the same way BBFunding resolves its selection.
                    var current = findProduct(SYN.selected);
                    if (!current || !isShown(current)) {
                        var remembered = findProduct(SYN.selectedBy[SYN.group]);
                        if (remembered && isShown(remembered)) {
                            SYN.selected = remembered.id;
                        } else {
                            for (var f = 0; f < SYN.products.length; f++) {
                                if (isShown(SYN.products[f])) { SYN.selected = SYN.products[f].id; break; }
                            }
                        }
                    }

                    var visible = 0;
                    for (var v = 0; v < SYN.products.length; v++) {
                        if (isShown(SYN.products[v])) visible++;
                    }

                    for (var j = 0; j < SYN.products.length; j++) {
                        var p = SYN.products[j];
                        var card = el('card-' + p.id);
                        if (!card) continue;

                        var available = isShown(p);

                        // A product outside the sub tab or not sold at this size is taken off screen,
                        // the same way BBFunding treats Evaluation and Instant.
                        card.style.display = available ? '' : 'none';
                        if (!available) {
                            card.className = 'bb-card d' + (j + 1) + (p.highlight ? ' bb-card--highlight' : '');
                            continue;
                        }
                        var isActive = available && SYN.selected === p.id;

                        // Selection styling comes from .bb-card.active in _pricing.scss,
                        // so drop the inline colours the markup was authored with.
                        card.className = 'bb-card d' + (j + 1) + (p.highlight ? ' bb-card--highlight' : '') + (isActive ? ' active' : '');
                        card.style.borderColor = '';
                        card.style.boxShadow = '';
                        card.style.opacity = available ? '1' : '0.6';
                        card.style.cursor = available ? 'pointer' : 'not-allowed';

                        var radio = card.querySelector('.bb-card__radio');
                        if (radio) radio.style.borderColor = '';

                        var priceEl = card.querySelector('.bb-card__price');
                        var labelEl = card.querySelector('.bb-card__price-label');
                        var naEl = card.querySelector('.bb-card__price-na');
                        var selectEl = card.querySelector('.cta-select');
                        var buyEl = card.querySelector('.cta-buy');
                        var naBtn = card.querySelector('.cta-na');

                        if (priceEl) {
                            priceEl.style.display = available ? '' : 'none';
                            if (available) priceEl.textContent = fmtPrice(p.prices[sizeFor(p)]);
                        }
                        if (labelEl) labelEl.style.display = available ? '' : 'none';
                        if (naEl) naEl.style.display = available ? 'none' : '';

                        // Every card on sale carries its checkout link. The box
                        // itself still selects; the CTA goes straight to checkout.
                        if (selectEl) selectEl.style.display = 'none';
                        if (naBtn) naBtn.style.display = available ? 'none' : '';
                        if (buyEl) {
                            buyEl.style.display = available ? '' : 'none';
                            buyEl.style.background = '';
                            buyEl.style.boxShadow = '';
                            buyEl.style.border = '';
                            if (available) {
                                var safeSynVariant = parseInt(p.variants[sizeFor(p)], 10);
                                buyEl.href = Number.isFinite(safeSynVariant) ? CHECKOUT_BASE + safeSynVariant : '#';
                            }
                        }
                    }

                    layoutSynthetic(visible);

                    var table = el('compTable-synthetic');
                    if (!table) return;
                    table.style.setProperty('--syn-cols', visible);

                    var heads = table.querySelectorAll('[data-comp-head]');
                    for (var h = 0; h < heads.length; h++) {
                        var hprod = findProduct(heads[h].getAttribute('data-comp-head'));
                        heads[h].style.display = hprod && !isShown(hprod) ? 'none' : '';
                        heads[h].style.color = '';
                        heads[h].classList.toggle('active', heads[h].getAttribute('data-comp-head') === SYN.selected);
                    }

                    var cells = table.querySelectorAll('.bb-comp-cell');
                    for (var c = 0; c < cells.length; c++) {
                        var cell = cells[c];
                        var cid = cell.getAttribute('data-product');
                        var cellProd = findProduct(cid);
                        cell.style.display = cellProd && !isShown(cellProd) ? 'none' : '';
                        cell.classList.toggle('active', cid === SYN.selected);
                        cell.style.color = '';
                        cell.style.background = '';

                        if (cell.getAttribute('data-row') === 'price') {
                            var cprod = findProduct(cid);
                            var span = cell.querySelector('.comp-price-val');
                            if (span && cprod) span.textContent = isShown(cprod) ? fmtPrice(cprod.prices[sizeFor(cprod)]) : 'N/A';
                        }
                    }
                }

                /**
                 * Every card of the sub tab on one line on desktop. Four cards may
                 * run wider than the container (never wider than four standard
                 * cards); three or fewer use standard card widths, centred.
                 * Tablets get two per row, phones one.
                 */
                var ROW_MIN_CARD = 232;
                var ROW_MIN_VIEWPORT = 1251;
                var ROW_GAP = 16;
                var ROW_MAX_WIDTH = 1680;
                var ROW_CARD_MAX = 390;
                var ROW_SIDE_GUTTER = 24;
                var TABLET_MIN_VIEWPORT = 761;

                function layoutSynthetic(count) {
                    var grid = el('cardGrid-synthetic');
                    if (!grid) return;

                    if (count === undefined) {
                        count = 0;
                        for (var i = 0; i < SYN.products.length; i++) {
                            if (isShown(SYN.products[i])) count++;
                        }
                    }

                    // On a single line the row may run wider than the container,
                    // up to ROW_MAX_WIDTH, centred on it.
                    var wrap = grid.parentNode;
                    var inner = wrap ? wrap.clientWidth : 0;
                    var maxRow = count ? Math.min(ROW_MAX_WIDTH, count * ROW_CARD_MAX + (count - 1) * ROW_GAP) : ROW_MAX_WIDTH;
                    var rowWidth = Math.max(inner, Math.min(window.innerWidth - ROW_SIDE_GUTTER * 2, maxRow));
                    var perCard = count ? (rowWidth - (count - 1) * ROW_GAP) / count : 0;
                    var oneRow = count > 3 && window.innerWidth >= ROW_MIN_VIEWPORT && perCard >= ROW_MIN_CARD;

                    // Three or fewer cards: one column per card so nothing sits
                    // beside an empty column (two per row on tablets).
                    var cols = '';
                    if (oneRow) {
                        cols = 'repeat(' + count + ', minmax(0, 1fr))';
                    } else if (count > 0 && window.innerWidth >= TABLET_MIN_VIEWPORT) {
                        var perRow = Math.min(count, window.innerWidth >= ROW_MIN_VIEWPORT ? 3 : 2);
                        cols = 'repeat(' + perRow + ', minmax(0, ' + ROW_CARD_MAX + 'px))';
                    }

                    grid.classList.toggle('bb-cards--row', oneRow);
                    grid.classList.toggle('bb-cards--compact', oneRow && perCard < 300);
                    grid.style.gridTemplateColumns = cols;
                    grid.style.width = oneRow ? rowWidth + 'px' : '';
                    grid.style.marginLeft = oneRow ? ((inner - rowWidth) / 2) + 'px' : '';
                }

                var resizeTimer = null;
                window.addEventListener('resize', function() {
                    clearTimeout(resizeTimer);
                    resizeTimer = setTimeout(function() {
                        var grid = el('cardGrid-synthetic');
                        if (grid && grid.style.display !== 'none') layoutSynthetic();
                    }, 120);
                });

                function toggleSynthetic(show) {
                    var pills = el('sizePills-synthetic');
                    var grid = el('cardGrid-synthetic');
                    var table = el('compTable-synthetic');
                    var btn = el('modelSynthetic');
                    var sub = el('synSubBar');

                    if (sub) sub.style.display = show ? '' : 'none';
                    if (pills) pills.style.display = show ? '' : 'none';
                    if (grid) grid.style.display = show ? '' : 'none';
                    if (table) table.style.display = show ? '' : 'none';
                    if (btn) btn.className = 'bb-model-btn bb-model-btn--synthetic' + (show ? ' active' : '');

                    if (show) renderSynthetic();
                }

                /**
                 * Wraps BBFunding.setModel so the existing eval/instant logic stays untouched.
                 * Passing an unknown model id makes the original render() hide every
                 * eval/instant pill group, card grid and comparison table, which is exactly
                 * the state we want before showing the synthetic set.
                 */
                function patch() {
                    if (!window.BBFunding || typeof window.BBFunding.setModel !== 'function') return false;
                    if (window.BBFunding.__synPatched) return true;

                    var origSetModel = window.BBFunding.setModel;

                    window.BBFunding.setModel = function(m) {
                        var isSynthetic = m === 'synthetic';
                        origSetModel(m);
                        setTimeout(function() {
                            toggleSynthetic(isSynthetic);
                        }, SWAP_DELAY);
                    };

                    window.BBFunding.__synPatched = true;
                    toggleSynthetic(false);
                    return true;
                }

                function start() {
                    if (patch()) return;
                    var tries = 0;
                    var timer = setInterval(function() {
                        if (patch() || ++tries > 240) clearInterval(timer);
                    }, 25);
                }

                window.BBSyn = {
                    select: function() {
                        patch();
                        if (window.BBFunding && typeof window.BBFunding.setModel === 'function') {
                            window.BBFunding.setModel('synthetic');
                        }
                    },
                    setSize: function(s) {
                        SYN.size = s;
                        renderSynthetic();
                    },
                    setSel: function(id) {
                        var p = findProduct(id);
                        if (p && isShown(p)) {
                            SYN.selected = id;
                            SYN.selectedBy[SYN.group] = id;
                        }
                        renderSynthetic();
                    },
                    setGroup: function(g) {
                        if (g !== 'eval' && g !== 'instant') return;
                        if (SYN.group === g) return;
                        SYN.group = g;
                        SYN.selected = SYN.selectedBy[g];
                        renderSynthetic();
                    }
                };

                if (document.readyState === 'loading') {
                    document.addEventListener('DOMContentLoaded', start);
                } else {
                    start();
                }
            }());
         } catch (e) { console.warn('[home-inline]', e); }
try { 
            (function() {
                'use strict';

                var DESKTOP = '(hover: hover) and (pointer: fine) and (min-width: 768px)';

                function isDesktop() {
                    return !!(window.matchMedia && window.matchMedia(DESKTOP).matches);
                }

                function cardFrom(target) {
                    return target && target.closest ? target.closest('.bb-card') : null;
                }

                function start() {
                    var wrap = document.getElementById('cardsWrap');
                    if (!wrap) return;

                    // Capture phase: stop manual pointer clicks on desktop card body
                    // (React onMouseEnter handles desktop hover-to-select). Allow programmatic
                    // card.click() (isTrusted === false) from #typePills and links/badges.
                    wrap.addEventListener('click', function(e) {
                        if (!e.isTrusted || !isDesktop()) return;
                        var t = e.target;
                        if (!t || !t.closest) return;
                        if (t.closest('a, .bb-card__price-badge')) return;
                        if (cardFrom(t)) e.stopPropagation();
                    }, true);
                }

                if (document.readyState === 'loading') {
                    document.addEventListener('DOMContentLoaded', start);
                } else {
                    start();
                }
            }());
         } catch (e) { console.warn('[home-inline]', e); }
try { 
            (function() {
                'use strict';

                var GRIDS = ['cardGrid-eval', 'cardGrid-instant', 'cardGrid-synthetic'];
                var MOBILE_MAX = 767;
                var HEADER_OFFSET = 90;
                var queued = false;

                function shown(node) {
                    return node && node.style.display !== 'none' && window.getComputedStyle(node).display !== 'none';
                }

                function activeGrid() {
                    for (var i = 0; i < GRIDS.length; i++) {
                        var g = document.getElementById(GRIDS[i]);
                        if (shown(g)) return g;
                    }
                    return null;
                }

                // Card name without its chip, minus the model prefix the tab
                // already states ("Synthetic Starter" reads as "Starter").
                function labelFor(card) {
                    var name = card.querySelector('.bb-card__name');
                    if (!name) return card.getAttribute('data-id');
                    var copy = name.cloneNode(true);
                    var extras = copy.querySelectorAll('.bb-card__tag, svg, img');
                    for (var i = 0; i < extras.length; i++) extras[i].parentNode.removeChild(extras[i]);
                    return copy.textContent.replace(/\s+/g, ' ').trim().replace(/^Synthetic\s+/i, '');
                }

                function selectable(card) {
                    if (!shown(card)) return false;
                    var na = card.querySelector('.cta-na');
                    return !(na && na.style.display !== 'none' && window.getComputedStyle(na).display !== 'none');
                }

                function build() {
                    queued = false;
                    var bar = document.getElementById('typeBar');
                    var pills = document.getElementById('typePills');
                    if (!bar || !pills) return;

                    var grid = activeGrid();
                    var cards = grid ? grid.querySelectorAll('.bb-card') : [];
                    var items = [];
                    for (var i = 0; i < cards.length; i++) {
                        var card = cards[i];
                        if (!selectable(card)) continue;
                        items.push({
                            id: card.id,
                            active: card.classList.contains('active'),
                            label: labelFor(card)
                        });
                    }

                    var signature = items.map(function(it) {
                        return it.id + ':' + (it.active ? '1' : '0') + ':' + it.label;
                    }).join('|');

                    if (pills.getAttribute('data-sig') !== signature) {
                        pills.setAttribute('data-sig', signature);
                        while (pills.firstChild) pills.removeChild(pills.firstChild);
                        items.forEach(function(it) {
                            var btn = document.createElement('button');
                            btn.type = 'button';
                            btn.className = 'bb-size-pill' + (it.active ? ' active' : '');
                            btn.setAttribute('data-card', it.id);
                            btn.textContent = it.label;
                            pills.appendChild(btn);
                        });
                    }
                    bar.classList.toggle('is-empty', items.length === 0);
                }

                function queue() {
                    if (queued) return;
                    queued = true;
                    (window.requestAnimationFrame || setTimeout)(build);
                }

                function scrollToCard(card) {
                    var top = card.getBoundingClientRect().top + window.pageYOffset - HEADER_OFFSET;
                    window.scrollTo({ top: top, behavior: 'smooth' });
                }

                function onPick(e) {
                    var btn = e.target.closest ? e.target.closest('[data-card]') : null;
                    if (!btn) return;
                    var cardId = btn.getAttribute('data-card');
                    if (!cardId || !/^[A-Za-z0-9_-]+$/.test(cardId)) return;
                    var card = document.getElementById(cardId);
                    if (!card) return;

                    // The card's own onclick selects it through BBFunding / BBSyn,
                    // which swaps its Select button for Get Funded.
                    card.click();

                    if (window.innerWidth <= MOBILE_MAX) {
                        setTimeout(function() { scrollToCard(card); }, 60);
                    }
                }

                function start() {
                    var pills = document.getElementById('typePills');
                    var wrap = document.getElementById('cardsWrap');
                    if (!pills || !wrap) return;

                    pills.addEventListener('click', onPick);

                    // Rebuild whenever the pricing scripts restyle the cards:
                    // model switch, size change or a new selection.
                    if (window.MutationObserver) {
                        new MutationObserver(queue).observe(wrap, {
                            subtree: true,
                            attributes: true,
                            attributeFilter: ['class', 'style']
                        });
                    }

                    build();
                }

                if (document.readyState === 'loading') {
                    document.addEventListener('DOMContentLoaded', start);
                } else {
                    start();
                }
            }());
         } catch (e) { console.warn('[home-inline]', e); }
    try { /**
 * Trade Smarter — GSAP ScrollTrigger three-beat reveal.
 *
 * The section pins and scrubs through the three states in the comp:
 *   1. the three cards sit stacked and fanned in the middle, under the
 *      "#3 Steps" plate;
 *   2. the plate drops away and the cards slide out to their row, each showing
 *      only its step badge, its big title centred in the card, and the dots;
 *   3. the big title shrinks back into its slot under the badge while the 3D
 *      mark and the copy fill in behind it, one card after the other.
 *
 * The cards are a fixed-height grid, so the reveal is opacity/offset rather
 * than a height tween: the card cannot grow, and scrubbing a height would
 * thrash layout on every frame. The title follows the same rule — it is
 * scaled and translated from its resting slot, never re-typeset, so beat 2
 * and beat 3 are the same element and the shrink is continuous.
 *
 * Start offsets are measured from the resting layout rather than hard-coded, so
 * the stack lands dead centre and each title lands dead centre in its card at
 * any width, and both survive a resize.
 *
 * Requires: gsap.min.js + ScrollTrigger.min.js (loaded before this file).
 * Desktop only (min-width: 992px) — below that the cards stack vertically and
 * everything is simply visible.
 */

(function () {
  "use strict";

  var FAN = [-8, 0, 8];    // degrees each card is rotated in the stack
  var SCROLL_LENGTH = 1.8; // multiples of viewport height for the whole beat
  var TITLE_SCALE = 1.8;   // 36px resting h3 -> ~65px in the beat-2 state

  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
    console.warn("[steps-scroll] GSAP / ScrollTrigger not found — skipping.");
    return;
  }

  function init() {
    var section = document.querySelector(".steps-sec");
    if (!section) return;

    var stage = section.querySelector(".steps-stage");
    var intro = section.querySelector(".steps-intro");
    var cards = gsap.utils.toArray(".steps-sec .step-card");
    if (!stage || cards.length < 3) return;

    // Icon then copy, card by card, so the stagger reads as each card filling
    // in rather than every icon appearing before any text. The dots are left
    // out: they are already up in beat 2, same as the comp.
    var titles = [];
    var reveals = [];
    cards.forEach(function (card) {
      var title = card.querySelector(".title");
      var icon = card.querySelector(".step-icon");
      var text = card.querySelector(".step-text");
      if (title) titles.push(title);
      if (icon) reveals.push(icon);
      if (text) reveals.push(text);
    });

    gsap.registerPlugin(ScrollTrigger);

    var mm = gsap.matchMedia();

    mm.add("(min-width: 992px)", function () {
      section.classList.add("is-animating");

      // Distance each card must travel to sit on the stage's centre line.
      function stackOffset(card) {
        var s = stage.getBoundingClientRect();
        var c = card.getBoundingClientRect();
        return s.left + s.width / 2 - (c.left + c.width / 2);
      }

      // Where each title has to sit to be dead centre in its card in beat 2.
      // The heading is a block filling the card's content box, so its own rect
      // gives the content width, while a range over its text gives the width of
      // the glyphs -- the block rect would centre the box, not the word.
      // It scales about its left edge and its own centre line, so x only has to
      // cover the grown text and y is unaffected by the growth.
      function titleShift(title) {
        var card = title.closest(".step-card");
        var c = card.getBoundingClientRect();
        var t = title.getBoundingClientRect();
        var range = document.createRange();
        range.selectNodeContents(title);
        var textWidth = range.getBoundingClientRect().width;
        return {
          x: (t.width - textWidth * TITLE_SCALE) / 2,
          y: c.top + c.height / 2 - (t.top + t.height / 2),
        };
      }

      // Measured with transforms cleared so the numbers are the resting ones.
      function setStart() {
        gsap.set(cards, { clearProps: "transform" });
        gsap.set(titles, { clearProps: "transform" });
        var offsets = cards.map(stackOffset);
        var shifts = titles.map(titleShift);

        cards.forEach(function (card, i) {
          gsap.set(card, {
            x: offsets[i],
            rotate: FAN[i],
            scale: 0.94,
            transformOrigin: "center center",
          });
        });
        titles.forEach(function (title, i) {
          gsap.set(title, {
            x: shifts[i].x,
            y: shifts[i].y,
            scale: TITLE_SCALE,
            transformOrigin: "left center",
          });
        });
        gsap.set(reveals, { opacity: 0, y: 24 });
        gsap.set(intro, { opacity: 1, scale: 1, y: 0 });
      }
      setStart();

      var tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          // Anchored to the bottom: the section locks with its bottom edge
          // 20px above the viewport bottom, rather than its top 20px below
          // the viewport top.
          start: "bottom bottom-=-90",
          end: function () {
            return "+=" + window.innerHeight * SCROLL_LENGTH;
          },
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: setStart,
        },
      });

      // 1 -> 2: the plate drops away and the stack fans out into the row.
      // The row is settled by ~0.77; the gap to 0.95 is the beat-2 hold, so
      // the big titles get a moment on screen before they start shrinking.
      tl.to(intro, { opacity: 0, scale: 0.9, y: 30, ease: "power1.in" }, 0)
        .to(cards, {
          x: 0,
          rotate: 0,
          scale: 1,
          ease: "power2.out",
          stagger: 0.06,
        }, 0.15);

      // 2 -> 3: each big title eases back up into its slot under the badge...
      tl.to(titles, {
        x: 0,
        y: 0,
        scale: 1,
        duration: 0.6,
        ease: "power2.inOut",
        stagger: 0.14,
      }, 0.95);

      // ...and the card fills in behind it, icon then copy, card by card.
      tl.to(reveals, {
        opacity: 1,
        y: 0,
        ease: "power2.out",
        stagger: 0.07,
      }, 1.2);

      return function () {
        section.classList.remove("is-animating");
        tl.scrollTrigger && tl.scrollTrigger.kill();
        tl.kill();
        gsap.set(cards, { clearProps: "all" });
        gsap.set(titles, { clearProps: "all" });
        gsap.set(reveals, { clearProps: "all" });
        gsap.set(intro, { clearProps: "all" });
      };
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

})();
 } catch (e) { console.warn('[steps-scroll]', e); }
    try { /**
 * About Story Section — GSAP ScrollTrigger horizontal scroll.
 *
 *   • .about-slider is pinned in the viewport and the .about-track inside it is
 *     driven sideways, so the panels read "01/02" then "02/02" — the counters
 *     baked into each one.
 *   • The track follows the scroll position directly: scrolling down moves the
 *     panels left, scrolling up moves them back, and stopping mid-way leaves
 *     them mid-way. Native wheel, trackpad, touch and scrollbar input all work
 *     unchanged, because nothing is intercepted.
 *
 * Runs at every width, phones included.
 *
 * Requires: gsap.min.js + ScrollTrigger.min.js (loaded before this file).
 */

(function () {
  "use strict";

  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
    console.warn("[about-scroll] GSAP / ScrollTrigger not found — skipping.");
    return;
  }

  function init() {
    var slider = document.querySelector(".about-slider");
    if (!slider) return;

    // The panels are whatever sits directly in the track -- each one wraps its
    // own .container, so match on position rather than a content class.
    var panels = gsap.utils.toArray(".about-slider .about-track > *");
    if (panels.length < 2) return;

    gsap.registerPlugin(ScrollTrigger);

    var mm = gsap.matchMedia();

    mm.add("all", function () {
      // CSS hook: only clip the track while the horizontal scroll is live, so
      // the stacked fallback is never cut off.
      slider.classList.add("is-scrolling");

      var steps = panels.length - 1;

      var tween = gsap.to(panels, {
        xPercent: -100 * steps,
        ease: "none",
        scrollTrigger: {
          trigger: slider,
          // Pin once the section's top sits 10px down the viewport.
          start: "top 10px",
          // One slider-width of scrolling per panel of travel, so adding a
          // third panel lengthens the section rather than doubling its speed.
          // Recomputed on refresh so a resize does not leave it stale.
          end: function () {
            return "+=" + slider.offsetWidth * steps;
          },
          pin: true,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // matchMedia reverts the tween on teardown, but drop the clip hook and
      // any leftover transform too.
      return function () {
        slider.classList.remove("is-scrolling");
        if (tween.scrollTrigger) tween.scrollTrigger.kill();
        tween.kill();
        gsap.set(panels, { clearProps: "all" });
      };
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

})();
 } catch (e) { console.warn('[about-scroll]', e); }
    try { /**
 * Affiliate "How to Become part of us" — GSAP ScrollTrigger.
 *
 * Two layouts, so two animations, both pinned and scrubbed like
 * steps-scroll.js:
 *
 *   • desktop (min-width: 992px) -- the steps sit on the curve. The line draws
 *     itself left to right, each icon pops as the sweep reaches it, and its
 *     card follows a beat later. The reveal is timed off where each step
 *     actually sits along the wrap, so moving a --step-x in _affiliate.scss
 *     re-times the sequence with it rather than desynchronising from the line.
 *   • below that -- _affiliate.scss drops the line and turns the steps into a
 *     grid, then a stack, so there is no curve to follow. They rise in from
 *     150px and fade, one after another.
 *
 * The icons and cards are centred with margin rather than transform (see
 * _affiliate.scss), which is exactly what leaves `transform` free to be
 * animated here.
 *
 * Requires: gsap.min.js + ScrollTrigger.min.js (loaded before this file).
 */

(function () {
  "use strict";

  // Viewport heights of scrolling the desktop reveal is spread over.
  var SCROLL_LENGTH = 1.4;
  // Timeline seconds the line sweep takes; the steps are placed inside it.
  var LINE_DUR = 1.4;

  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
    console.warn("[stepbox-scroll] GSAP / ScrollTrigger not found — skipping.");
    return;
  }

  function init() {
    var sec = document.querySelector(".step-box-sec");
    if (!sec) return;

    var wrap = sec.querySelector(".step-box-wrap");
    var line = sec.querySelector(".step-line");
    var boxes = gsap.utils.toArray(sec.querySelectorAll(".step-box"));
    if (!wrap || boxes.length < 2) return;

    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    var mm = gsap.matchMedia();

    /* ---------- 01. Desktop: the line draws and the steps land on it ------ */

    mm.add("(min-width: 992px) and (prefers-reduced-motion: no-preference)", function () {
      var icons = boxes.map(function (b) { return b.querySelector(".box-icon"); });
      var cards = boxes.map(function (b) { return b.querySelector(".box-content"); });

      // Where each step sits along the wrap, 0 to 1. The --step-x values are
      // percentages, so this is width-independent and only needs reading once.
      var wrapBox = wrap.getBoundingClientRect();
      var at = boxes.map(function (b) {
        var r = b.getBoundingClientRect();
        return gsap.utils.clamp(0, 1, (r.left + r.width / 2 - wrapBox.left) / wrapBox.width);
      });

      function setStart() {
        if (line) gsap.set(line, { clipPath: "inset(0 100% 0 0)" });
        gsap.set(icons, { scale: 0.2, autoAlpha: 0, transformOrigin: "50% 50%" });
        cards.forEach(function (card, i) {
          // Each card slides out of its own icon: the two above the line come
          // up, the one hanging below it goes down.
          gsap.set(card, {
            y: boxes[i].classList.contains("style-bottom") ? -24 : 24,
            autoAlpha: 0,
          });
        });
      }
      setStart();

      var tl = gsap.timeline({
        scrollTrigger: {
          trigger: sec,
          // Same anchor as steps-scroll.js: the section locks with its bottom
          // edge just past the viewport bottom, rather than its top just below
          // the viewport top.
          start: "bottom bottom-=-90",
          end: function () {
            return "+=" + window.innerHeight * SCROLL_LENGTH;
          },
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          // Before the tweens re-read their start values, not after, or they
          // would capture whatever the scrub had left on screen.
          onRefreshInit: setStart,
        },
      });

      if (line) {
        tl.to(line, { clipPath: "inset(0 0% 0 0)", ease: "none", duration: LINE_DUR }, 0);
      }

      boxes.forEach(function (box, i) {
        var t = LINE_DUR * at[i];
        tl.to(icons[i], { scale: 1, autoAlpha: 1, duration: 0.35, ease: "back.out(2)" }, t)
          .to(cards[i], { y: 0, autoAlpha: 1, duration: 0.4, ease: "power2.out" }, t + 0.12);
      });

      return function () {
        tl.scrollTrigger && tl.scrollTrigger.kill();
        tl.kill();
        gsap.set(icons.concat(cards, line ? [line] : []), { clearProps: "all" });
      };
    });

    /* ---------- 02. Grid and stack: the steps rise in ---------------------- */

    mm.add("(max-width: 991px) and (prefers-reduced-motion: no-preference)", function () {
      var tl = gsap.timeline({
        defaults: { ease: "power2.out" },
        scrollTrigger: {
          trigger: sec,
          start: "top -180px",
          end: "+=" + boxes.length * 30 + "%",
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      boxes.forEach(function (box, i) {
        tl.fromTo(box, { y: 150, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1 }, i);
      });

      return function () {
        tl.scrollTrigger && tl.scrollTrigger.kill();
        tl.kill();
        gsap.set(boxes, { clearProps: "all" });
      };
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
 } catch (e) { console.warn('[stepbox-scroll]', e); }
    try { /**
 * Drives every [data-lottie] box on the page.
 *
 * Each box ships with the still image it replaces. The image is only dropped
 * once a frame has actually been drawn, so a slow or failed load leaves the
 * original artwork on screen instead of a hole. Playback is tied to the
 * viewport, because a page carrying half a dozen of these should not be
 * running all of them at once.
 *
 * The first drawn frame is the signal rather than DOMLoaded: that event never
 * fires for a composition lottie cannot fully resolve (an export missing one of
 * its precomps, say), and such a file still renders everything else fine.
 */
(function () {
    'use strict';

    var boxes = document.querySelectorAll('[data-lottie]');

    if (!boxes.length || typeof lottie === 'undefined') {
        return;
    }

    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var observer = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            var anim = entry.target.blueberryLottie;

            if (!anim) {
                return;
            }

            if (entry.isIntersecting) {
                anim.play();
            } else {
                anim.pause();
            }
        });
    }, { rootMargin: '200px 0px' }) : null;

    Array.prototype.forEach.call(boxes, function (box) {
        var lottieAttr = box.getAttribute('data-lottie');
        if (!lottieAttr || !/^lottie:[A-Za-z0-9_.-]+$/.test(lottieAttr) || !window.__LOTTIE) {
            return;
        }
        var lottieSlug = lottieAttr.slice(7);
        var lottieKey = Object.keys(window.__LOTTIE).find(function (k) {
            return k.indexOf(lottieSlug) > -1;
        });
        if (!lottieKey || typeof window.__LOTTIE[lottieKey] !== 'string') {
            return;
        }
        var anim = lottie.loadAnimation({
            container: box,
            renderer: 'svg',
            loop: box.getAttribute('data-lottie-loop') !== '0',
            autoplay: false,
            animationData: JSON.parse(window.__LOTTIE[lottieKey])
        });

        box.blueberryLottie = anim;

        var reveal = function () {
            anim.removeEventListener('enterFrame', reveal);
            box.classList.add('is-loaded');
        };

        anim.addEventListener('enterFrame', reveal);

        anim.addEventListener('data_failed', function () {
            // Leave the still image up rather than an empty box.
            box.blueberryLottie = null;
            anim.destroy();
        });

        // Anyone who asked for less motion still gets the finished composition,
        // just held on its last frame instead of looping.
        if (reduceMotion) {
            anim.addEventListener('data_ready', function () {
                anim.goToAndStop(Math.max(anim.totalFrames - 1, 0), true);
            });
            return;
        }

        if (observer) {
            observer.observe(box);
        } else {
            anim.play();
        }
    });
})();
 } catch (e) { console.warn('[lottie-anim]', e); }
    try { /**
 * Plays [data-inview] videos only while they are on screen.
 *
 * These carry no autoplay attribute, so nothing is fetched until the box comes
 * into view. Until then the poster stands in, which is also what anyone
 * without scripting keeps.
 */
(function () {
    'use strict';

    var videos = document.querySelectorAll('video[data-inview]');

    if (!videos.length) {
        return;
    }

    // Anyone who asked for less motion keeps the poster.
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    // play() rejects on its own whenever the browser declines to autoplay, and
    // the poster is already the fallback, so there is nothing to handle.
    var play = function (video) {
        var started = video.play();

        if (started && started.catch) {
            started.catch(function () {});
        }
    };

    if (!('IntersectionObserver' in window)) {
        Array.prototype.forEach.call(videos, play);
        return;
    }

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                play(entry.target);
            } else {
                entry.target.pause();
            }
        });
    }, { rootMargin: '200px 0px' });

    Array.prototype.forEach.call(videos, function (video) {
        observer.observe(video);
    });
})();
 } catch (e) { console.warn('[video-inview]', e); }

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
    if (!hash || typeof hash !== 'string') return;
    var cleanId = hash.replace(/^#/, '');
    if (!/^[A-Za-z0-9_-]+$/.test(cleanId)) return;
    var el = document.getElementById(cleanId);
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
