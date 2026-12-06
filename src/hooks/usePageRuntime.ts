import { RefObject, useEffect } from 'react';
import { AppRoute, normalizeRoute, useRouter } from '../context/RouterContext';

const INTERNAL_PATHS = new Set<string>([
  '/',
  '/synthetic',
  '/about',
  '/contact',
  '/affiliate',
  '/futures',
]);

interface PageRuntimeOptions {
  title: string;
  bodyClass: string;
  containerRef: RefObject<HTMLDivElement | null>;
}

export function usePageRuntime({ title, bodyClass, containerRef }: PageRuntimeOptions) {
  const { navigate, pendingHash, clearPendingHash } = useRouter();

  useEffect(() => {
    document.title = title;
    if (bodyClass) {
      document.body.className = bodyClass;
    }

    let cancelled = false;
    let bootTimer: number | undefined;

    const runBoot = () => {
      if (cancelled) return;
      if (typeof window.__APEX_BOOT_PAGE__ === 'function' && typeof window.jQuery !== 'undefined') {
        window.__APEX_BOOT_PAGE__();
        if (pendingHash) {
          window.setTimeout(() => {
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

    const rafId = window.requestAnimationFrame(runBoot);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      if (bootTimer) window.clearTimeout(bootTimer);
      window.__APEX_CLEANUP_PAGE__?.();
    };
  }, [title, bodyClass, pendingHash, clearPendingHash]);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const rawHref = anchor.getAttribute('href') || '';
      if (!rawHref || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) {
        return;
      }

      if (rawHref.startsWith('#')) {
        if (/^#[A-Za-z0-9_-]+$/.test(rawHref)) {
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

      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return;
      if (parsed.origin !== window.location.origin) return;
      const cleanPath = parsed.pathname.replace(/\/+$/, '') || '/';
      if (INTERNAL_PATHS.has(cleanPath)) {
        e.preventDefault();
        navigate(normalizeRoute(cleanPath) as AppRoute, parsed.hash || '');
      }
    };

    root.addEventListener('click', handleClick);
    return () => {
      root.removeEventListener('click', handleClick);
    };
  }, [containerRef, navigate]);
}
