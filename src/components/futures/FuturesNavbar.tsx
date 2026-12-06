import React, { useState } from 'react';
import { AppRoute, useRouter } from '../../context/RouterContext';
import { FuturesPrimaryButton, FuturesSecondaryButton } from './FuturesButtons';

const LOGO_SRC = '/images/futures/img_efc7e0e384ec.svg';
const TICKER_FIRE_SRC = '/images/futures/img_2817556a184e.svg';
const COPY_ICON_SRC = '/images/futures/img_d860ab91db8c.svg';

interface FuturesNavbarProps {
  onScrollToPlan: () => void;
}

export function FuturesNavbar({ onScrollToPlan }: FuturesNavbarProps) {
  const { navigate } = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const handleInternalLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: AppRoute,
    hash = ''
  ) => {
    e.preventDefault();
    setMenuOpen(false);
    if (path === '/futures' && hash === '#plan') {
      onScrollToPlan();
      return;
    }
    navigate(path, hash);
  };

  const handleCopyTicker = (e: React.MouseEvent, idx: number) => {
    e.preventDefault();
    const code = 'FUTURES60';
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopiedIdx(idx);
    window.setTimeout(() => {
      setCopiedIdx((prev) => (prev === idx ? null : prev));
    }, 1600);
  };

  const tickerItems = [
    '60% off - use code ',
    '60% off - use code',
    '60% off - use code',
    '60% off - use code',
    '60% OFF',
  ];

  return (
    <div className="navber-wrapper">
      <section className="section-2">
        <div className="logo-slider">
          <div className="news_ticker">
            <ul role="list" className="news-group">
              {tickerItems.map((text, idx) => (
                <li key={idx} className="list-item-tricker _1">
                  <div className="tricker-text-wrap">
                    <p className="tricker-text">{text}</p>
                    <img src={TICKER_FIRE_SRC} loading="lazy" alt="" />
                  </div>
                  <div className="copy-btn">
                    <a
                      href="#plan"
                      className="link"
                      onClick={(e) => handleCopyTicker(e, idx)}
                    >
                      {copiedIdx === idx ? 'Copied' : 'FUTURES60'}
                    </a>
                    {copiedIdx !== idx && (
                      <img src={COPY_ICON_SRC} loading="lazy" alt="" />
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="navbar-no-shadow">
        <div
          role="banner"
          className="navbar-no-shadow-container w-nav"
        >
          <div className="container-regular">
            <div className="navbar-wrapper">
              <div className="nav-logo-wrap">
                <a
                  href="/futures"
                  onClick={(e) => handleInternalLink(e, '/futures')}
                  aria-current="page"
                  className="navbar-brand w-nav-brand w--current"
                >
                  <img
                    src={LOGO_SRC}
                    loading="lazy"
                    alt="Apexbridge Futures"
                    className="Apexbridge-logo"
                  />
                </a>
                <div className="logo-inner-wrap navber">
                  <a
                    href="/"
                    onClick={(e) => handleInternalLink(e, '/')}
                    className="futures-btn"
                  >
                    Forex
                  </a>
                  <a
                    href="/futures"
                    onClick={(e) => handleInternalLink(e, '/futures')}
                    className="futures-btn white"
                  >
                    Futures
                  </a>
                </div>
              </div>

              <div className="logo-inner-wrap">
                <a
                  href="/"
                  onClick={(e) => handleInternalLink(e, '/')}
                  className="futures-btn"
                >
                  CFDs
                </a>
                <a
                  href="/futures"
                  onClick={(e) => handleInternalLink(e, '/futures')}
                  className="futures-btn white"
                >
                  Futures
                </a>
              </div>

              <nav
                role="navigation"
                className={`nav-menu-wrapper w-nav-menu${menuOpen ? ' is-open' : ''}`}
              >
                <ul role="list" className="nav-menu w-list-unstyled">
                  <li>
                    <a
                      href="/futures#plan"
                      onClick={(e) => handleInternalLink(e, '/futures', '#plan')}
                      className="nav-link-block w-inline-block"
                    >
                      <div className="nav-link _01">Plans</div>
                      <div className="nav-link _02">Plans</div>
                    </a>
                  </li>
                  <li>
                    <a
                      href="/about"
                      onClick={(e) => handleInternalLink(e, '/about')}
                      className="nav-link-block w-inline-block"
                    >
                      <div className="nav-link _01">About Us</div>
                      <div className="nav-link _02">About Us</div>
                    </a>
                  </li>
                  <li>
                    <a
                      href="/affiliate"
                      onClick={(e) => handleInternalLink(e, '/affiliate')}
                      className="nav-link-block w-inline-block"
                    >
                      <div className="nav-link _01">Affiliate</div>
                      <div className="nav-link _02">Affiliate</div>
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://help.blueberryfutures.com/en/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nav-link-block w-inline-block"
                    >
                      <div className="nav-link _01">FAQ</div>
                      <div className="nav-link _02">FAQ</div>
                    </a>
                  </li>
                  <li>
                    <a
                      href="/contact"
                      onClick={(e) => handleInternalLink(e, '/contact')}
                      className="nav-link-block w-inline-block"
                    >
                      <div className="nav-link _01">Contact</div>
                      <div className="nav-link _02">Contact</div>
                    </a>
                  </li>
                </ul>

                <div className="div-block-17" />

                <div className="nav-button-wrapper navber">
                  <FuturesSecondaryButton
                    label="Sign in"
                    href="https://portal.blueberryfutures.com/"
                  />
                  <FuturesPrimaryButton
                    label="Sign up"
                    href="https://portal.blueberryfutures.com/"
                    className="navber"
                  />
                </div>
              </nav>

              <div className="navber-menu-wrap">
                <div className="nav-button-wrapper">
                  <FuturesSecondaryButton
                    label="Sign in"
                    href="https://portal.blueberryfutures.com/"
                  />
                  <FuturesPrimaryButton
                    label="Sign up"
                    href="https://portal.blueberryfutures.com/"
                    className="navber"
                  />
                </div>

                <button
                  type="button"
                  aria-label="Toggle navigation menu"
                  aria-expanded={menuOpen}
                  onClick={() => setMenuOpen((prev) => !prev)}
                  className={`menu-button w-nav-button${menuOpen ? ' w--open' : ''}`}
                  style={{ background: 'transparent', border: 'none' }}
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    {menuOpen ? (
                      <>
                        <line x1="6" y1="6" x2="18" y2="18" />
                        <line x1="18" y1="6" x2="6" y2="18" />
                      </>
                    ) : (
                      <>
                        <line x1="4" y1="7" x2="20" y2="7" />
                        <line x1="4" y1="12" x2="20" y2="12" />
                        <line x1="4" y1="17" x2="20" y2="17" />
                      </>
                    )}
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="navber-bg" />
      </div>
    </div>
  );
}
