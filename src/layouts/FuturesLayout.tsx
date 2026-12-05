import React from 'react';
import { SvgSprite } from '../components/SvgSprite';

export function FuturesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SvgSprite />
      <div id="page" className="site futures-page">
        {children}
      </div>
    </>
  );
}
