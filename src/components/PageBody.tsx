import { useEffect, useRef, useState } from 'react';
import { AppRoute, normalizeRoute, useRouter } from '../context/RouterContext';

interface PageDataPayload {
  key: string;
  title: string;
  bodyClass: string;
  mainHtml: string;
}

const INTERNAL_PATHS = new Set<string>([
  '/',
  '/synthetic',
  '/about',
  '/contact',
  '/affiliate',
  '/futures',
]);

export function PageBody({ pageKey }: { pageKey: 'home' | 'synthetic' | 'about' | 'contact' | 'affiliate' }) {
  const { navigate, pendingHash, clearPendingHash } = useRouter();
  const [pageData, setPageData] = useState<PageDataPayload | null>(null);
  const [loadError, setLoadError] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    setLoadError(false);

    fetch(`/pages-data/${pageKey}.json`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<PageDataPayload>;
      })
      .then((data) => {
        if (active) {
          setPageData(data);
        }
      })
      .catch(() => {
        if (active) {
          setLoadError(true);
        }
      });

    return () => {
      active = false;
    };
  }, [pageKey]);

  useEffect(() => {
    if (!pageData) return;

    document.title = pageData.title;
    if (pageData.bodyClass) {
      document.body.className = pageData.bodyClass;
    }

    let cancelled = false;
    let bootTimer: number | undefined;

    const runBoot = () => {
      if (cancelled) return;
      if (typeof window.__APEX_BOOT_PAGE__ === 'function' && typeof window.jQuery !== 'undefined') {
        window.__APEX_BOOT_PAGE__();
        if (pendingHash) {
          setTimeout(() => {
            if (!cancelled) {
              window.__APEX_SCROLL_TO_HASH__?.(pendingHash);
              clearPendingHash();
            }
          }, 120);
        }
      } else {
        bootTimer = window.setTimeout(runBoot, 60);
      }
    };

    // Wait one animation frame for React DOM commit
    const rafId = window.requestAnimationFrame(runBoot);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      if (bootTimer) window.clearTimeout(bootTimer);
      window.__APEX_CLEANUP_PAGE__?.();
    };
  }, [pageData, pendingHash, clearPendingHash]);

  useEffect(() => {
    const root = containerRef.current;
    if (!root || !pageData) return;

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const rawHref = anchor.getAttribute('href') || '';
      if (!rawHref || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) {
        return;
      }

      if (rawHref.startsWith('#')) {
        if (rawHref.length > 1) {
          e.preventDefault();
          window.__APEX_SCROLL_TO_HASH__?.(rawHref);
        }
        return;
      }

      let parsed: URL;
      try {
        parsed = new URL(rawHref, window.location.origin);
      } catch {
        return;
      }

      if (parsed.origin !== window.location.origin) return;
      const cleanPath = parsed.pathname.replace(/\/+$/, '') || '/';
      if (INTERNAL_PATHS.has(cleanPath)) {
        e.preventDefault();
        navigate(normalizeRoute(cleanPath) as AppRoute, parsed.hash || '');
      }
    };

    const handleFormSubmit = (e: Event) => {
      const form = e.target as HTMLFormElement | null;
      if (!form || !form.classList.contains('wpcf7-form')) return;
      e.preventDefault();

      const emailInput = form.querySelector('input[type="email"]') as HTMLInputElement | null;
      const nameInput = form.querySelector('input[name="your-name"]') as HTMLInputElement | null;
      const existingStatus = form.querySelector('.apex-form-status');
      if (existingStatus) existingStatus.remove();

      const statusEl = document.createElement('div');
      statusEl.className = 'apex-form-status';

      if (nameInput && !nameInput.value.trim()) {
        statusEl.classList.add('is-error');
        statusEl.textContent = 'Please enter your name before submitting.';
        form.appendChild(statusEl);
        return;
      }

      if (emailInput && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
        statusEl.classList.add('is-error');
        statusEl.textContent = 'Please enter a valid email address.';
        form.appendChild(statusEl);
        return;
      }

      statusEl.textContent =
        'Message received locally. Connect your backend endpoint when ready to process live submissions.';
      form.appendChild(statusEl);
      form.reset();
    };

    root.addEventListener('click', handleClick);
    root.addEventListener('submit', handleFormSubmit);
    return () => {
      root.removeEventListener('click', handleClick);
      root.removeEventListener('submit', handleFormSubmit);
    };
  }, [pageData, navigate]);

  if (loadError) {
    return (
      <div className="container py-5 text-center text-white">
        <p>Unable to load page content.</p>
      </div>
    );
  }

  if (!pageData) {
    return <div style={{ minHeight: '70vh' }} />;
  }

  return <div ref={containerRef} dangerouslySetInnerHTML={{ __html: pageData.mainHtml }} />;
}
