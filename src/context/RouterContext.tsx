import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export type AppRoute =
  | '/'
  | '/synthetic'
  | '/about'
  | '/contact'
  | '/affiliate'
  | '/futures';

interface RouterContextValue {
  currentPath: AppRoute;
  pendingHash: string;
  clearPendingHash: () => void;
  navigate: (path: AppRoute, hash?: string) => void;
}

const VALID_ROUTES: AppRoute[] = [
  '/',
  '/synthetic',
  '/about',
  '/contact',
  '/affiliate',
  '/futures',
];

export function normalizeRoute(pathname: string): AppRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (VALID_ROUTES.includes(cleaned as AppRoute)) {
    return cleaned as AppRoute;
  }
  return '/';
}

const RouterContext = createContext<RouterContextValue | null>(null);

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [currentPath, setCurrentPath] = useState<AppRoute>(() =>
    normalizeRoute(window.location.pathname)
  );
  const [pendingHash, setPendingHash] = useState<string>(() => window.location.hash || '');

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizeRoute(window.location.pathname));
      setPendingHash(window.location.hash || '');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const clearPendingHash = useCallback(() => {
    setPendingHash('');
  }, []);

  const navigate = useCallback(
    (path: AppRoute, hash = '') => {
      const target = normalizeRoute(path);
      const nextUrl = `${target}${hash}`;

      if (`${window.location.pathname}${window.location.hash}` !== nextUrl) {
        window.history.pushState({}, '', nextUrl);
      }

      if (target === currentPath) {
        if (hash) {
          window.__APEX_SCROLL_TO_HASH__?.(hash);
        } else {
          window.__APEX_SCROLL_TOP__?.();
        }
        return;
      }

      setPendingHash(hash);
      setCurrentPath(target);
      if (!hash) {
        window.__APEX_SCROLL_TOP__?.();
      }
    },
    [currentPath]
  );

  return (
    <RouterContext.Provider
      value={{
        currentPath,
        pendingHash,
        clearPendingHash,
        navigate,
      }}
    >
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}
