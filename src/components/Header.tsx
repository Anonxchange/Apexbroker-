import React, { useState } from 'react';
import { AppRoute, useRouter } from '../context/RouterContext';

const LOGO_SRC = '/images/img_d0cb33ea4128.svg';

export function Header() {
  const { currentPath, navigate } = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedVoucher, setCopiedVoucher] = useState(false);

  const go = (e: React.MouseEvent, path: AppRoute, hash = '') => {
    e.preventDefault();
    setMobileMenuOpen(false);
    navigate(path, hash);
  };

  const handleCopyVoucher = (e: React.MouseEvent) => {
    e.preventDefault();
    const code = 'NEW20';
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopiedVoucher(true);
    setTimeout(() => setCopiedVoucher(false), 1800);
  };

  const isNavActive = (path: AppRoute) => currentPath === path;

  return (
    <>
      {/* Mobile Menu Drawer */}
      <div className={`ot-menu-wrapper${mobileMenuOpen ? ' ot-body-visible' : ''}`}>
        <div className="menu-close-bg" onClick={() => setMobileMenuOpen(false)} />
        <div className="container">
          <div className="ot-menu-area">
            <div className="ot-mobile-menu">
              <ul id="menu-primary-menu">
                <li
                  className={`menu-item menu-item-type-custom menu-item-object-custom ${
                    isNavActive('/') ? 'current-menu-item current_page_item' : ''
                  }`}
                >
                  <a href="/#pricing" onClick={(e) => go(e, '/', '#pricing')}>
                    Challenges
                  </a>
                </li>
                <li
                  className={`menu-item menu-item-type-post_type menu-item-object-page ${
                    isNavActive('/synthetic') ? 'current-menu-item current_page_item' : ''
                  }`}
                >
                  <a href="/synthetic" onClick={(e) => go(e, '/synthetic')}>
                    Synthetic
                  </a>
                </li>
                <li
                  className={`menu-item menu-item-type-post_type menu-item-object-page ${
                    isNavActive('/about') ? 'current-menu-item current_page_item' : ''
                  }`}
                >
                  <a href="/about" onClick={(e) => go(e, '/about')}>
                    About
                  </a>
                </li>
                <li className="menu-item menu-item-type-custom menu-item-object-custom">
                  <a
                    target="_blank"
                    rel="noreferrer"
                    href="https://help.blueberryfunded.com/en/"
                  >
                    FAQ
                  </a>
                </li>
                <li
                  className={`menu-item menu-item-type-post_type menu-item-object-page ${
                    isNavActive('/contact') ? 'current-menu-item current_page_item' : ''
                  }`}
                >
                  <a href="/contact" onClick={(e) => go(e, '/contact')}>
                    Contact
                  </a>
                </li>
                <li className="menu-item menu-item-type-post_type menu-item-object-page">
                  <a
                    target="_blank"
                    rel="noreferrer"
                    href="https://blueberryfunded.com/blueberry/"
                  >
                    Apexbridge
                  </a>
                </li>
              </ul>
            </div>

            <div className="menu-buttons">
              <a
                href="/affiliate"
                onClick={(e) => go(e, '/affiliate')}
                className="ot-btn style4 btn-sm"
              >
                Join Affiliate
              </a>
              <a
                target="_blank"
                rel="noreferrer"
                href="https://dashboard.blueberryfunded.com/sign-in"
                className="ot-btn style4 btn-sm"
              >
                Login
              </a>
              <a
                href="/#pricing"
                onClick={(e) => go(e, '/', '#pricing')}
                className="ot-btn style5 btn-sm"
              >
                Get Funded
              </a>
            </div>

            <div className="menu-buttons">
              <div className="header-switcher">
                <a
                  data-tab="forex-tab"
                  className={currentPath !== '/futures' ? 'active' : ''}
                  href="/"
                  onClick={(e) => go(e, '/')}
                >
                  Forex
                </a>
                <a
                  data-tab="futures-tab"
                  className={currentPath === '/futures' ? 'active' : ''}
                  href="/futures"
                  onClick={(e) => go(e, '/futures')}
                >
                  Futures
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Shared Single Site Header */}
      <header className="ot-header header-layout1">
        <div className="sticky-wrapper">
          <div className="header-top">
            <div className="container">
              <div className="header-notice">
                <div className="ticker-ani">
                  {[0, 1, 2, 3].map((idx) => (
                    <p key={idx}>
                      <svg className="icon-crown text-white ot-icon">
                        <use href="#icon-crown" />
                      </svg>
                      <span className="text">20% off instant core (Synthetics) </span>
                      <button
                        type="button"
                        className="voucher-copy"
                        onClick={handleCopyVoucher}
                      >
                        <span className="text">{copiedVoucher ? 'Copied' : 'NEW20'}</span>{' '}
                        <svg className="icon-copy ot-icon">
                          <use href="#icon-copy" />
                        </svg>
                      </button>
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="menu-area">
            <div className="container">
              <div className="row align-items-center justify-content-between">
                <div className="col-auto order-0">
                  <div className="header-logo">
                    <a href="/" onClick={(e) => go(e, '/')}>
                      <img src={LOGO_SRC} alt="Apexbridge Funded" width={88} height={28} />
                    </a>
                  </div>
                </div>

                <div className="col-auto me-lg-0 me-auto">
                  <div className="header-switcher">
                    <a
                      data-tab="forex-tab"
                      className={currentPath !== '/futures' ? 'active' : ''}
                      href="/"
                      onClick={(e) => go(e, '/')}
                    >
                      Forex
                    </a>
                    <a
                      data-tab="futures-tab"
                      className={currentPath === '/futures' ? 'active' : ''}
                      href="/futures"
                      onClick={(e) => go(e, '/futures')}
                    >
                      Futures
                    </a>
                  </div>
                </div>

                <div className="col-auto me-lg-auto">
                  <nav className="main-menu d-none d-lg-inline-block">
                    <ul id="menu-primary-menu-1">
                      <li
                        className={`menu-item menu-item-type-custom menu-item-object-custom menu-item-8312 ${
                          isNavActive('/') ? 'current-menu-item current_page_item' : ''
                        }`}
                      >
                        <a
                          href="/#pricing"
                          aria-current={isNavActive('/') ? 'page' : undefined}
                          onClick={(e) => go(e, '/', '#pricing')}
                        >
                          Challenges
                        </a>
                      </li>
                      <li
                        className={`menu-item menu-item-type-post_type menu-item-object-page menu-item-1103265 ${
                          isNavActive('/synthetic') ? 'current-menu-item current_page_item' : ''
                        }`}
                      >
                        <a
                          href="/synthetic"
                          aria-current={isNavActive('/synthetic') ? 'page' : undefined}
                          onClick={(e) => go(e, '/synthetic')}
                        >
                          Synthetic
                        </a>
                      </li>
                      <li
                        className={`menu-item menu-item-type-post_type menu-item-object-page menu-item-8279 ${
                          isNavActive('/about') ? 'current-menu-item current_page_item' : ''
                        }`}
                      >
                        <a
                          href="/about"
                          aria-current={isNavActive('/about') ? 'page' : undefined}
                          onClick={(e) => go(e, '/about')}
                        >
                          About
                        </a>
                      </li>
                      <li className="menu-item menu-item-type-custom menu-item-object-custom menu-item-8282">
                        <a
                          target="_blank"
                          rel="noreferrer"
                          href="https://help.blueberryfunded.com/en/"
                        >
                          FAQ
                        </a>
                      </li>
                      <li
                        className={`menu-item menu-item-type-post_type menu-item-object-page menu-item-8287 ${
                          isNavActive('/contact') ? 'current-menu-item current_page_item' : ''
                        }`}
                      >
                        <a
                          href="/contact"
                          aria-current={isNavActive('/contact') ? 'page' : undefined}
                          onClick={(e) => go(e, '/contact')}
                        >
                          Contact
                        </a>
                      </li>
                      <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-1098288">
                        <a
                          target="_blank"
                          rel="noreferrer"
                          href="https://blueberryfunded.com/blueberry/"
                        >
                          Apexbridge
                        </a>
                      </li>
                    </ul>
                  </nav>

                  <button
                    type="button"
                    aria-label="Toggle navigation menu"
                    aria-expanded={mobileMenuOpen}
                    onClick={() => setMobileMenuOpen((prev) => !prev)}
                    className={`ot-menu-toggle d-inline-block d-lg-none${
                      mobileMenuOpen ? ' ot-active' : ''
                    }`}
                  >
                    <span />
                    <span />
                    <span />
                  </button>
                </div>

                <div className="col-auto d-none d-lg-inline-block">
                  <div className="header-button">
                    <a
                      href="/affiliate"
                      onClick={(e) => go(e, '/affiliate')}
                      className="ot-btn style4 btn-sm"
                    >
                      Become an Affiliate
                    </a>
                    <a
                      target="_blank"
                      rel="noreferrer"
                      href="https://dashboard.blueberryfunded.com/sign-in"
                      className="ot-btn style4 btn-sm"
                    >
                      Login
                    </a>
                    <a
                      href="/#pricing"
                      onClick={(e) => go(e, '/', '#pricing')}
                      className="ot-btn style5 btn-sm"
                    >
                      Get Funded{' '}
                      <svg className="icon-arrow-right ot-icon">
                        <use href="#icon-arrow-right" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
