import React from 'react';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { SvgSprite } from '../components/SvgSprite';

export function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SvgSprite />
      <div id="page" className="site">
        <Header />
        <main id="primary" className="site-main">
          {children}
        </main>
        <Footer />
      </div>
    </>
  );
}
