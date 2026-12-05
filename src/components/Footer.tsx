import React, { useRef, useState } from 'react';
import { AppRoute, useRouter } from '../context/RouterContext';

const FOOTER_LOGO_SRC = '/images/img_144465b85116.svg';
const FOOTER_BG_SRC = '/images/img_7ee92ce70fdb.webp';

export function Footer() {
  const { navigate } = useRouter();
  const [email, setEmail] = useState('');
  const [newsletterMsg, setNewsletterMsg] = useState<{
    text: string;
    isError: boolean;
  } | null>(null);

  const shapeRef = useRef<SVGSVGElement>(null);
  const glowRef = useRef<SVGRadialGradientElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const go = (e: React.MouseEvent, path: AppRoute, hash = '') => {
    e.preventDefault();
    navigate(path, hash);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const svg = shapeRef.current;
    const glow = glowRef.current;
    if (!svg || !glow) return;
    const ctm = svg.getScreenCTM();
    if (!ctm) return;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const local = pt.matrixTransform(ctm.inverse());
    glow.setAttribute('cx', local.x.toFixed(1));
    glow.setAttribute('cy', local.y.toFixed(1));
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNewsletterMsg({
        text: 'Please enter a valid email address to subscribe.',
        isError: true,
      });
      return;
    }
    setNewsletterMsg({
      text: `Subscribed ${trimmed} to Apexbridge Funded updates.`,
      isError: false,
    });
    setEmail('');
  };

  return (
    <footer
      className="footer-wrapper footer-layout1 background-image"
      data-bg-src={FOOTER_BG_SRC}
      style={{ backgroundImage: `url(${FOOTER_BG_SRC})` }}
    >
      <div className="container">
        <div
          ref={panelRef}
          className="widget-area"
          onPointerMove={handlePointerMove}
          onPointerEnter={() => panelRef.current?.classList.add('shape-active')}
          onPointerLeave={() => panelRef.current?.classList.remove('shape-active')}
        >
          <div className="footer-shape">
            <svg
              ref={shapeRef}
              width="428"
              height="404"
              viewBox="0 0 428 404"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <path
                  id="footerShapePath"
                  d="M106.188 223.42L150.921 256.707V346H277.101C302.242 346 319.166 340.352 329.797 329.784C340.429 319.215 344.67 303.821 344.67 284.557C344.67 265.287 340.28 249.743 329.194 239.026C318.113 228.314 300.438 222.519 274.086 222.519H104.978L106.188 223.42ZM106.188 58.8252L150.921 92.1123V169.247H272.909C297.158 169.247 313.178 164.215 323.131 154.876C333.092 145.529 336.875 131.964 336.875 115.143C336.875 95.5967 333.082 81.2633 323.254 71.835C313.433 62.413 297.697 57.998 274.086 57.998H151.921V57.9238H104.978L106.188 58.8252ZM73.3789 222.768L73.1768 222.617L1.51074 169.321H73.3789V0.5H297.104C342.035 0.500065 372.56 11.6021 391.851 29.6875C411.137 47.7688 419.271 72.9025 419.271 101.13C419.27 126.958 412.95 146.044 401.784 160.18C390.615 174.32 374.557 183.561 354.982 189.622L354.63 189.731V198.421L355.006 198.518C375.198 203.69 393.073 212.952 405.901 228.316C418.726 243.676 426.551 265.185 426.551 294.937C426.551 329.265 415.724 356.377 394.037 374.917C372.337 393.468 339.691 403.5 295.93 403.5H73.3789V222.768Z"
                />
                <radialGradient
                  id="footerShapeBase"
                  cx="0"
                  cy="0"
                  r="1"
                  gradientUnits="userSpaceOnUse"
                  gradientTransform="translate(166.5 202) rotate(76.895) scale(207.402 219.235)"
                >
                  <stop stopColor="#99e9fc" />
                  <stop offset="0.75" stopColor="#99e9fc" stopOpacity="0" />
                </radialGradient>
                <radialGradient
                  ref={glowRef}
                  id="footerShapeGlow"
                  cx="166.5"
                  cy="202"
                  r="130"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#ffffff" />
                  <stop offset="0.4" stopColor="#99e9fc" />
                  <stop offset="1" stopColor="#99e9fc" stopOpacity="0" />
                </radialGradient>
              </defs>
              <use className="shape-base" href="#footerShapePath" stroke="url(#footerShapeBase)" />
              <use
                className="shape-glow"
                href="#footerShapePath"
                stroke="url(#footerShapeGlow)"
                strokeWidth="1.5"
              />
            </svg>
          </div>

          <div className="row">
            <div className="col-lg-7">
              <div className="ot-widget-about" data-cue="slideInUp">
                <div className="about-logo">
                  <a href="/" onClick={(e) => go(e, '/')}>
                    <img
                      loading="lazy"
                      src={FOOTER_LOGO_SRC}
                      alt="Apexbridge Funded"
                      width={114}
                      height={35}
                    />
                  </a>
                </div>
                <p className="footer-text">
                  <strong>
                    Apexbridge Funded is a prop firm backed by the globally recognized broker
                    Apexbridge Markets
                  </strong>
                  . At Apexbridge Funded we aim to take on the prop trading space by providing
                  sustainable trading challenges that empower traders with top tier customer
                  service, industry leading technology, and efficient payouts, all managed by a
                  team of CFD professionals with{' '}
                  <strong>20+ years of combined industry experience.</strong>
                </p>
              </div>
            </div>

            <div className="col-lg-5">
              <div className="widget footer-widget newsletter-widget" data-cue="slideInUp">
                <h3 className="box-title">
                  Trade Sharper. <br /> Join Our Newsletter.
                </h3>
                <div className="newsletter-form">
                  <form className="wpcf7-form" onSubmit={handleNewsletterSubmit} noValidate>
                    <p>
                      <span className="wpcf7-form-control-wrap">
                        <input
                          size={40}
                          maxLength={400}
                          className="wpcf7-form-control wpcf7-email form-control"
                          placeholder="Enter your email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          aria-label="Newsletter email"
                        />
                      </span>
                      <br />
                      <input
                        className="wpcf7-form-control wpcf7-submit ot-btn"
                        type="submit"
                        value="Subscribe"
                      />
                    </p>
                    {newsletterMsg && (
                      <div
                        className={`apex-form-status${newsletterMsg.isError ? ' is-error' : ''}`}
                        role="status"
                      >
                        {newsletterMsg.text}
                      </div>
                    )}
                  </form>
                </div>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-7">
              <div className="footer-divider" />
              <div className="footer-widget footer-social" data-cue="slideInUp">
                <p className="widget_title">Join Socials</p>
                <div className="social-links">
                  <a
                    aria-label="twitter"
                    href="https://x.com/BlueberryFunded"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <svg className="icon-twitter ot-icon">
                      <use href="#icon-twitter" />
                    </svg>
                  </a>
                  <a
                    aria-label="instagram"
                    href="https://www.instagram.com/blueberryfunded"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <svg className="icon-instagram ot-icon">
                      <use href="#icon-instagram" />
                    </svg>
                  </a>
                  <a
                    aria-label="linkedin"
                    href="https://www.linkedin.com/company/blueberry-funded/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <svg className="icon-linkedin ot-icon">
                      <use href="#icon-linkedin" />
                    </svg>
                  </a>
                  <a
                    aria-label="discord"
                    href="https://discord.gg/blueberryfunded"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <svg className="icon-discord ot-icon">
                      <use href="#icon-discord" />
                    </svg>
                  </a>
                  <a
                    aria-label="facebook"
                    href="https://www.facebook.com/profile.php?id=61561353454301"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <svg className="icon-facebook ot-icon">
                      <use href="#icon-facebook" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            <div className="col-lg-5">
              <div className="footer-divider" />
              <div className="footer-widget-wrap">
                <div className="w-col">
                  <div className="widget widget_nav_menu footer-widget" data-cue="slideInUp">
                    <h4 className="widget_title">Main Home</h4>
                    <div className="menu-all-pages-container">
                      <ul className="menu">
                        <li>
                          <a href="/" onClick={(e) => go(e, '/')}>
                            Home
                          </a>
                        </li>
                        <li>
                          <a href="/synthetic" onClick={(e) => go(e, '/synthetic')}>
                            Synthetic
                          </a>
                        </li>
                        <li>
                          <a href="/about" onClick={(e) => go(e, '/about')}>
                            About
                          </a>
                        </li>
                        <li>
                          <a
                            target="_blank"
                            rel="noreferrer"
                            href="https://help.blueberryfunded.com/en/"
                          >
                            FAQ
                          </a>
                        </li>
                        <li>
                          <a href="/contact" onClick={(e) => go(e, '/contact')}>
                            Contact
                          </a>
                        </li>
                        <li>
                          <a href="/affiliate" onClick={(e) => go(e, '/affiliate')}>
                            Affiliate
                          </a>
                        </li>
                        <li>
                          <a href="/#pricing" onClick={(e) => go(e, '/', '#pricing')}>
                            Pricing
                          </a>
                        </li>
                        <li>
                          <a
                            target="_blank"
                            rel="noreferrer"
                            href="https://dashboard.blueberryfunded.com/sign-in"
                          >
                            Login
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="w-col">
                  <div className="widget widget_nav_menu footer-widget" data-cue="slideInUp">
                    <h4 className="widget_title">Legal</h4>
                    <div className="menu-all-pages-container">
                      <ul className="menu">
                        <li>
                          <a
                            target="_blank"
                            rel="noreferrer"
                            href="https://blueberryfunded.com/wp-content/uploads/2024/08/BBF-Privacy-Policy.pdf"
                          >
                            Privacy Policy
                          </a>
                        </li>
                        <li>
                          <a
                            target="_blank"
                            rel="noreferrer"
                            href="https://blueberryfunded.com/wp-content/uploads/2024/08/BBF-Technology-Access-and-Trader-Assessment-Program-Terms-and-Conditions.pdf"
                          >
                            Terms and conditions
                          </a>
                        </li>
                        <li>
                          <a
                            target="_blank"
                            rel="noreferrer"
                            href="https://blueberryfunded.com/wp-content/uploads/2026/10/bbf-outline-and-fees.pdf"
                          >
                            Outline &amp; Fees
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <p className="disclaimer-text" data-cue="slideInUp">
                ApexbridgeFunded is owned and operated by Apexbridge Markets (SVG) LLC (2090 LLC
                2022), Euro House, Richmond Hill Road, P.O Box 2897, Kingstown, Saint Vincent and
                the Grenadines VC0100. Treasury services are facilitated by BBF Treasury Pty Ltd.
                The content of this website is not intended for residents of any country where its
                distribution would contravene local laws. ApexbridgeFunded offers only virtual
                accounts to all users within its challenges. Funds paid to ApexbridgeFunded do
                not constitute client money and are a subscription paid to ApexbridgeFunded to
                participate in trading challenges. Trading on Margin Carries High Risk.
                <br />
                <br />
                <b>Payment Settlement by Odeonpay ALE S.R.L (&quot;Paysagi&quot;) </b>
                <br />
                The Supplier is Apexbridge Markets (SVG) doing business as Apexbridge Funded.
                Payments are settled via Odeonpay ALE S.R.L. (“Paysagi”), acting solely as
                Merchant of Record for transaction settlement purposes. Paysagi is not the supplier
                of the goods or services. Payment settlement is subject to Paysagi’s Terms of Use,
                available at{' '}
                <a href="https://paysagi.com/terms-of-use/" target="_blank" rel="noreferrer">
                  https://paysagi.com/terms-of-use/
                </a>
                , which are presented to customers during the payment process.
              </p>
            </div>
          </div>

          <div className="copyright-wrap">
            <div className="row gy-2 align-items-center">
              <div className="col-lg-7" data-cue="slideInUp">
                <p className="copyright-text">
                  &copy; 2024 - 2026 <strong>ApexbridgeFunded</strong>. All rights reserved.
                </p>
              </div>
              <div className="col-lg-5" data-cue="slideInUp">
                <div className="footer-links">
                  <ul>
                    <li>
                      <a
                        target="_blank"
                        rel="noreferrer"
                        href="https://blueberryfunded.com/wp-content/uploads/2024/08/BBF-Privacy-Policy.pdf"
                      >
                        Privacy Policy
                      </a>
                    </li>
                    <li>
                      <a
                        target="_blank"
                        rel="noreferrer"
                        href="https://blueberryfunded.com/wp-content/uploads/2024/08/BBF-Technology-Access-and-Trader-Assessment-Program-Terms-and-Conditions.pdf"
                      >
                        Terms and conditions
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
