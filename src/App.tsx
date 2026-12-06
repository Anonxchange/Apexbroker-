/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useLayoutEffect } from 'react';
import { RouterProvider, useRouter } from './context/RouterContext';
import { FuturesLayout } from './layouts/FuturesLayout';
import { MainLayout } from './layouts/MainLayout';
import { AboutPage } from './pages/AboutPage';
import { AffiliatePage } from './pages/AffiliatePage';
import { ContactPage } from './pages/ContactPage';
import { FuturesPage } from './pages/FuturesPage';
import { HomePage } from './pages/HomePage';
import { SyntheticPage } from './pages/SyntheticPage';
import { applyRouteStylesheet } from './utils/themeStyles';

function AppRoutes() {
  const { currentPath } = useRouter();

  useLayoutEffect(() => {
    applyRouteStylesheet(currentPath);
  }, [currentPath]);

  // Futures pages use standalone FuturesLayout without the shared Header & Footer.
  if (currentPath === '/futures') {
    return (
      <FuturesLayout>
        <FuturesPage />
      </FuturesLayout>
    );
  }

  // All other pages share ONE Header and ONE Footer via MainLayout.
  const renderStandardPage = () => {
    switch (currentPath) {
      case '/':
        return <HomePage />;
      case '/synthetic':
        return <SyntheticPage />;
      case '/about':
        return <AboutPage />;
      case '/contact':
        return <ContactPage />;
      case '/affiliate':
        return <AffiliatePage />;
      default:
        return <HomePage />;
    }
  };

  return <MainLayout>{renderStandardPage()}</MainLayout>;
}

export default function App() {
  return (
    <RouterProvider>
      <AppRoutes />
    </RouterProvider>
  );
}
