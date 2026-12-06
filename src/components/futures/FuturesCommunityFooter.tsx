import React, { useState } from 'react';
import { AppRoute, useRouter } from '../../context/RouterContext';
import { FuturesPrimaryButton } from './FuturesButtons';

const JOIN_BG_SRC = '/images/futures/img_8d256c2de14d.svg';
const CARD_1_SRC = '/images/futures/card_4babfd3d15d5.svg';
const CARD_2_SRC = '/images/futures/card_dbb234961b76.svg';
const CARD_3_SRC = '/images/futures/card_bbe15ba99c7d.svg';
const LOGO_SRC = '/images/futures/img_efc7e0e384ec.svg';
const POWERED_BY_SRC = '/images/futures/img_241fc21aad9b.svg';

const LINKEDIN_ICON = '/images/futures/img_79a83a5dea51.svg';
const LINKEDIN_HOVER = '/images/futures/img_5a9e8ceca3e4.svg';
const FB_ICON = '/images/futures/img_30a802c5d118.svg';
const FB_HOVER = '/images/futures/img_e48804fec75b.svg';
const IG_ICON = '/images/futures/img_eea8bad2a3d5.svg';
const IG_HOVER = '/images/futures/img_2e22f4a2ebd0.svg';

const MARQUEE_CARDS = [
  CARD_2_SRC,
  CARD_3_SRC,
  CARD_1_SRC,
  CARD_2_SRC,
  CARD_3_SRC,
  CARD_1_SRC,
  CARD_2_SRC,
  CARD_3_SRC,
  CARD_1_SRC,
];

interface FuturesCommunityFooterProps {
  onScrollToPlan: () => void;
}

export function FuturesCommunityFooter({ onScrollToPlan }: FuturesCommunityFooterProps) {
  const { navigate } = useRouter();
  const [email, setEmail] = useState('');
  const [subStatus, setSubStatus] = useState<{ text: string; isError: boolean } | null>(null);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, path: AppRoute, hash = '') => {
    e.preventDefault();
    if (path === '/futures' && hash === '#plan') {
      onScrollToPlan();
      return;
    }
    navigate(path, hash);
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setSubStatus({ text: 'Please enter a valid email address.', isError: true });
      return;
    }
    setSubStatus({
      text: `Subscribed ${cleaned} to Apexbridge Futures updates.`,
      isError: false,
    });
    setEmail('');
  };

  return (
    <>
      <section className="section join">
        <div className="w-layout-blockcontainer container w-container">
          <div className="join-wrapper">
            <div className="join-title-wrap">
              <img src={JOIN_BG_SRC} loading="lazy" alt="" className="join-image-bg" />
              <div>
                <div className="overflow-hidden">
                  <h1 className="section-title _1">Join our</h1>
                </div>
                <div className="overflow-hidden flex">
                  <h1 className="section-title _2">community</h1>
                </div>
              </div>
              <p className="sign-center">
                Sign into our Discord Server for access to ongoing promotions, careers, and
                account Giveaways!
              </p>
              <img src={CARD_1_SRC} loading="lazy" alt="" className="join-image _1" />
              <img src={CARD_2_SRC} loading="lazy" alt="" className="join-image _2" />
              <img src={CARD_3_SRC} loading="lazy" alt="" className="join-image _3" />
              <div className="btn-wrap">
                <FuturesPrimaryButton
                  label="Get Funded Now"
                  href="https://portal.blueberryfutures.com/"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="logo-slider v2">
          <div className="news_ticker">
            {[0, 1].map((loopIdx) => (
              <ul key={loopIdx} role="list" className="join-community">
                {MARQUEE_CARDS.map((src, idx) => (
                  <li key={`${loopIdx}-${idx}`} className="list-item-tricker _1">
                    <div className="tricker-text-wrap">
                      <img src={src} loading="lazy" alt="" />
                    </div>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      <section className="section footer">
        <div className="w-layout-blockcontainer container w-container">
          <div className="footer-flex-wrap">
            <div className="footer-inner-flex">
              <div className="footer-left-box">
                <a
                  href="/futures"
                  onClick={(e) => go(e, '/futures')}
                  aria-current="page"
                  className="footer-logo-box w-inline-block w--current"
                >
                  <img loading="lazy" src={LOGO_SRC} alt="Apexbridge Futures" className="logo" />
                </a>
                <div className="footer-description-box">
                  <p className="small-text-regular">
                    Apexbridge Futures provides funding opportunities for skilled traders through
                    our evaluation program. Show your expertise and gain access to professional
                    capital.
                  </p>
                </div>
                <div className="footer-social-icon-wrap">
                  <a
                    href="https://www.linkedin.com/feed/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="footer-social-icon-box w-inline-block"
                  >
                    <img loading="lazy" src={LINKEDIN_ICON} alt="" className="footer-social-icon" />
                    <img
                      loading="lazy"
                      src={LINKEDIN_HOVER}
                      alt=""
                      className="footer-social-hover-icon"
                    />
                  </a>
                  <a
                    href="https://www.facebook.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="footer-social-icon-box w-inline-block"
                  >
                    <img loading="lazy" src={FB_ICON} alt="" className="footer-social-icon" />
                    <img
                      loading="lazy"
                      src={FB_HOVER}
                      alt=""
                      className="footer-social-hover-icon"
                    />
                  </a>
                  <a
                    href="https://www.instagram.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="footer-social-icon-box w-inline-block"
                  >
                    <img loading="lazy" src={IG_ICON} alt="" className="footer-social-icon" />
                    <img
                      loading="lazy"
                      src={IG_HOVER}
                      alt=""
                      className="footer-social-hover-icon"
                    />
                  </a>
                </div>
              </div>

              <div className="footer-right-box">
                <div className="footer-top-righ-box">
                  <div className="footer-wedget-wrap">
                    <div className="footer-single-widget">
                      <div className="footer-wized-title">Plans</div>
                      <a
                        href="/futures#plan"
                        onClick={(e) => go(e, '/futures', '#plan')}
                        className="footer-menu"
                      >
                        Ascent
                      </a>
                      <a
                        href="/futures#plan"
                        onClick={(e) => go(e, '/futures', '#plan')}
                        className="footer-menu"
                      >
                        Accelerated
                      </a>
                    </div>

                    <div className="footer-single-widget">
                      <div className="footer-wized-title">Company</div>
                      <a
                        href="/about"
                        onClick={(e) => go(e, '/about')}
                        className="footer-menu"
                      >
                        About Us
                      </a>
                    </div>

                    <div className="footer-single-widget">
                      <div className="footer-wized-title">Resources</div>
                      <a
                        href="https://help.blueberryfutures.com/en/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="footer-menu"
                      >
                        FAQ
                      </a>
                      <a
                        href="/contact"
                        onClick={(e) => go(e, '/contact')}
                        className="footer-menu"
                      >
                        Support
                      </a>
                      <a
                        href="/affiliate"
                        onClick={(e) => go(e, '/affiliate')}
                        className="footer-menu"
                      >
                        Affiliate
                      </a>
                    </div>

                    <div className="footer-single-widget">
                      <div className="footer-wized-title">Legal</div>
                      <a
                        href="https://cdn.prod.website-files.com/6922a36fb3d7d3bf8749fdd4/6922a36fb3d7d3bf8749fe46_Blueberry%20Futures%20Terms%20and%20Conditions.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="footer-menu"
                      >
                        Terms and Conditions
                      </a>
                      <a
                        href="https://blueberryfutures.com/disclaimers"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="footer-menu"
                      >
                        Disclaimers
                      </a>
                      <a
                        href="https://blueberryfutures.com/privacy-policy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="footer-menu"
                      >
                        Privacy Policy
                      </a>
                      <a
                        href="https://blueberryfutures.com/cookie-policy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="footer-menu"
                      >
                        Cookie Policy
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="line" />

          <div className="powered-by-wrapper">
            <div className="powered-by-wrap">
              <p className="powered-by-text">Powered by</p>
              <img src={POWERED_BY_SRC} loading="lazy" alt="Apexbridge Markets" />
              <p className="company-text">© 2026 Apexbridge Futures. All rights reserved.</p>
            </div>

            <div className="footer-right-wrap">
              <div className="newsletter-wrap">
                <div className="footer-form-block w-form">
                  <form id="email-form" onSubmit={handleSubscribe} noValidate>
                    <label htmlFor="futures-newsletter-email" className="newsletter">
                      Subscribe to Our Newsletter
                    </label>
                    <div className="futures-newsletter-row">
                      <input
                        id="futures-newsletter-email"
                        type="email"
                        maxLength={256}
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="futures-newsletter-input"
                        aria-label="Email address"
                      />
                      <button type="submit" className="futures-newsletter-submit">
                        Subscribe
                      </button>
                    </div>
                    {subStatus && (
                      <div
                        className={`futures-newsletter-status${
                          subStatus.isError ? ' is-error' : ''
                        }`}
                        role="status"
                      >
                        {subStatus.text}
                      </div>
                    )}
                  </form>
                </div>
              </div>
            </div>
          </div>

          <div className="line" />

          <div>
            <p className="permitted-text">
              Apexbridge Futures operated by BBEducation Incorporated in Cayman Islands located at
              3rd Floor, Athena Towers, 71 Fort Street, PO Box 10035, George Town, Grand Cayman
              KY1-1001, Cayman Islands
              <br />
              <span className="footer-span v1">
                Treasury services are facilitated by BBFH Pty Ltd.
              </span>
              <br />
              Payment Processing by Odeonpay ALE S.R.L (&quot;Paysagi&quot;) All payments, or
              payments for specific parts or regions, are processed by Odeonpay ALE S.R.L.
              (&quot;Paysagi&quot;) acting as the Merchant of Record (MOR). These payments are
              subject to Paysagi&apos;s Terms of Use, which can be found at{' '}
              <a
                href="https://paysagi.com/terms-of-use/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link-text"
              >
                terms of use
              </a>
              . Customers will be presented with these terms during the payment process.
              <br />
              <span className="footer-span">
                Permitted Products: Apexbridge Futures traders are allowed to trade listed Futures
                products only; we allow trading on the following exchanges: CME, CBOT, NYMEX, and
                COMEX. Trading of Stocks, Options, Forex, Cryptocurrency, and CFDs are not
                permitted nor available in our program or platforms.
              </span>
              <br />
              <span className="footer-span">
                Risk Disclosure: Futures trading contains substantial risk and is not for every
                investor. An investor could potentially lose all or more than the initial
                investment. You should only put capital at risk that you can afford to lose. Past
                performance is not necessarily indicative of future results.
              </span>
              <br />
              <span className="footer-span">
                BBEducation Evaluation Challenge Disclaimer: The Evaluation Challenge is a realistic
                simulation of trading under actual market conditions and is difficult to pass even
                for experienced traders. Testimonials appearing on this website may not be
                representative of other clients or customers and are not a guarantee of future
                performance or success.
              </span>
              <br />
              <span className="footer-span">
                Simulated Trading; CFTC Rule 4.41: During the Evaluation Challenge, users trade in
                simulated markets. Hypothetical or simulated performance results have certain
                limitations. Unlike an actual performance record, simulated results do not represent
                actual trading. Also, since the trades have not been executed, the results may have
                under-or-over compensated for the impact, if any, of certain market factors, such as
                lack of liquidity. Simulated trading programs in general are also subject to the
                fact that they are designed with the benefit of hindsight. No representation is
                being made that any account will or is likely to achieve profit or losses similar
                to those shown.
              </span>
              <br />
              <span className="footer-span">
                Refund Policy: Apexbridge Futures works with a number of third-party service
                providers that require immediate commitment from Apexbridge Futures when an account
                is opened, as such we are unable to offer a refund after purchase. All membership
                fees are considered used in full.
              </span>
              <br />
              <span className="footer-span">
                Apexbridge Futures is not registered in any capacity with the SEC or CFTC.
              </span>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
