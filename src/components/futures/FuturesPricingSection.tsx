import React, { useState } from 'react';
import { FuturesPrimaryButton } from './FuturesButtons';
import { FUTURES_PRICING_TABS, FuturesTabData } from './futuresPricingData';

const TAB_ICON_SRC = '/images/futures/img_7a9841d97ace.svg';

export function FuturesPricingSection() {
  const [activeKey, setActiveKey] = useState<FuturesTabData['key']>('25k');
  const [copiedCode, setCopiedCode] = useState(false);

  const activeTab =
    FUTURES_PRICING_TABS.find((t) => t.key === activeKey) || FUTURES_PRICING_TABS[0];

  const handleCopyCoupon = (e: React.MouseEvent) => {
    e.preventDefault();
    const code = 'FUTURES60';
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopiedCode(true);
    window.setTimeout(() => setCopiedCode(false), 1800);
  };

  return (
    <section id="plan" className="section pricing">
      <div className="w-layout-blockcontainer container w-container">
        <div className="section-title-wrap">
          <div>
            <div className="overflow-hidden">
              <h2 className="section-title _1">
                Choose your <br />
              </h2>
            </div>
            <div className="overflow-hidden flex">
              <h2 className="section-title _2 secondaery">Trading Evaluation</h2>
            </div>
          </div>
          <p className="section-sub-title">
            Select Your Challenge and Begin Your Journey to Live Funded Trading with Apexbridge
            Futures
          </p>
        </div>

        <div className="pricing-wrapper">
          <div className="use-code-wrap">
            <div className="tricker-text-wrap">
              <p className="tricker-text">60% off - use code</p>
            </div>
            <div className="copy-btn v1">
              <a href="#plan" className="link v1" onClick={handleCopyCoupon}>
                {copiedCode ? 'Copied' : 'FUTURES60'}
              </a>
            </div>
          </div>

          <p className="pricing-title">Account size</p>

          <div className="tap-pricing-wrapper">
            <div className="tabs-menu" role="tablist" aria-label="Account sizes">
              {FUTURES_PRICING_TABS.map((tab) => {
                const isActive = tab.key === activeKey;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveKey(tab.key)}
                    className={`tab-link ${tab.tabClass}${isActive ? ' w--current' : ''}`}
                    style={
                      isActive
                        ? { backgroundColor: 'rgb(232,235,235)', color: 'rgb(11,24,24)' }
                        : undefined
                    }
                  >
                    <div className="tab-text">{tab.label}</div>
                    <img
                      src={TAB_ICON_SRC}
                      loading="lazy"
                      style={{ opacity: isActive ? 1 : 0 }}
                      alt=""
                      className="tab-icon"
                    />
                  </button>
                );
              })}
            </div>

            <div className="tab-content-wrapper">
              <div className="pricing-four-content" style={{ display: 'block' }}>
                <div className="pricing-top-content">
                  {activeTab.popular && <p className="popular-text">✨ Popular</p>}

                  <div className="pricing-box-wrapper">
                    {activeTab.cards.map((card, cIdx) => {
                      const isSecond = cIdx === 1;
                      return (
                        <div
                          key={card.badge}
                          className={`pricing-single-box-wrap${isSecond ? ' v1' : ''}`}
                        >
                          <div className="pricing-box-top-wrap">
                            <div className={`pro-btn${isSecond ? ' v1' : ''}`}>{card.badge}</div>
                            <div className="pricing-content-wrap">
                              <h2 className="pricing-text">{card.salePrice}</h2>
                              <div className="div-block-39">
                                <h2 className="pricing-text main-price">{card.origPrice}</h2>
                                <div className="line-price" />
                              </div>
                              <p>/month</p>
                            </div>
                            {!isSecond && <div className="pricing-blur-box" />}
                          </div>

                          <div className="line" />

                          <div className="pricing-box-bottom-wrap">
                            <div>
                              <p className="size">Size</p>
                              {card.rows.map((row) => (
                                <div key={row.label} className="pricing-item-wrap">
                                  <p className="pricing-text-table">{row.label}</p>
                                  <div className="line v1" />
                                </div>
                              ))}
                            </div>

                            <div>
                              <p className="size">Price &amp; More</p>
                              {card.rows.map((row) => (
                                <div key={row.label} className="pricing-item-wrap">
                                  <p className="pricing-text-table">{row.value || '\u00A0'}</p>
                                  <div className="line v1" />
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="pricing-btn-wrap">
                            <FuturesPrimaryButton
                              label="Get Funded Now"
                              href="https://portal.blueberryfutures.com/"
                              className="br-12"
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="plan-details-wrap">
                  <div className="plan-details">
                    <p className="plan-title">Plan Details Comparison</p>
                    <p>Get access to support around.</p>
                  </div>

                  <div className="pricing-table-wrapper">
                    <div className="pricing-table-wrap">
                      <div className="pricing-top-wrap">
                        {activeTab.comparison.headers.map((headerText, hIdx) => (
                          <p key={hIdx} className="paragraph">
                            {headerText}
                          </p>
                        ))}
                      </div>

                      <div className="pricing-content-wrapper">
                        <div className="pricing-bottom-table">
                          {activeTab.comparison.rows.map((r, rIdx) => {
                            const isLast = rIdx === activeTab.comparison.rows.length - 1;
                            const isLive = r.feature.toLowerCase().includes('live account');
                            return (
                              <div
                                key={r.feature}
                                className={`pricing-item-wrap${isLive ? ' live' : ''}`}
                              >
                                <p className="pricing-text-table">{r.feature}</p>
                                {!isLast && <div className={`line ${isLive ? 'primary' : 'v1'}`} />}
                              </div>
                            );
                          })}
                        </div>

                        <div className="pricing-bottom-table np">
                          {activeTab.comparison.rows.map((r, rIdx) => {
                            const isLast = rIdx === activeTab.comparison.rows.length - 1;
                            const isLive = r.feature.toLowerCase().includes('live account');
                            return (
                              <div key={r.feature} className="pricing-item-wrap">
                                <p className={`pricing-text-table${isLast ? ' v1' : ''}`}>{r.pro}</p>
                                {!isLast && <div className={`line ${isLive ? 'primary' : 'v1'}`} />}
                              </div>
                            );
                          })}
                        </div>

                        <div className="pricing-bottom-table v1">
                          {activeTab.comparison.rows.map((r, rIdx) => {
                            const isLast = rIdx === activeTab.comparison.rows.length - 1;
                            const isLive = r.feature.toLowerCase().includes('live account');
                            return (
                              <div key={r.feature} className="pricing-item-wrap">
                                <p className={`pricing-text-table${isLast ? ' v1' : ''}`}>
                                  {r.standard}
                                </p>
                                {!isLast && <div className={`line ${isLive ? 'primary' : 'v1'}`} />}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pricing-bottom-blur" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
