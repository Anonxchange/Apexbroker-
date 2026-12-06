import React from 'react';
import { HomePricingComparison } from './HomePricingComparison';

const DESKTOP_HOVER_QUERY = '(hover: hover) and (pointer: fine) and (min-width: 768px)';

function isDesktopHover(): boolean {
  return typeof window !== 'undefined' && !!window.matchMedia?.(DESKTOP_HOVER_QUERY).matches;
}

export function HomePricingSection() {
  return (
    <>
      <section className="bb-pricing pricing-sec space" id="pricing">
        <div className="container">
            <div className="title-area text-center mb-40">
                <h2 className="sec-title" data-cue="slideInUp" data-delay="10">Choose Your <br /> <span className="text-gradient">Path to Funding</span></h2>
                <p className="sec-text text-title" data-cue="slideInUp" data-delay="100" id="pricing">Broker backed · No time limit · Up to $2,000,000 in sim capital</p>
                <div className="sec-voucher" data-cue="slideInUp" data-delay="150">
                    <span className="text">20% off instant core (Synthetics) <span className="off">Code </span> </span>
                    <button className="voucher-copy"><span className="text">NEW20</span> <svg className="icon-copy ot-icon"><use href="#icon-copy"></use></svg></button>
                </div>
            </div>
            {/* Model Selector */}
            <div className="bb-model-bar fade-up d1">
                <div className="bb-model-toggle">
                    <button className="bb-model-btn bb-model-btn--eval active" id="modelEval" onClick={() => { window.BBFunding?.setModel('eval'); }}>
                        Evaluation Model
                        <span className="bb-badge bb-badge--popular">3 Plans</span>
                    </button>
                    <button className="bb-model-btn bb-model-btn--instant" id="modelInstant" onClick={() => { window.BBFunding?.setModel('instant'); }}>
                        Instant Model
                        <span className="bb-badge bb-badge--funded">Funded Now</span>
                    </button>
                    <button className="bb-model-btn bb-model-btn--synthetic" id="modelSynthetic" onClick={() => { window.BBSyn?.select(); }}>
                        Synthetic Indices
                        <span className="bb-badge bb-badge--funded">New Release</span>
                    </button>
                </div>
            </div>

            {/* Synthetic sub tabs: shown only while the Synthetic Indices tab is active */}
            <div className="bb-syn-sub-bar" id="synSubBar" style={{ display: 'none' } as React.CSSProperties}>
                <div className="bb-syn-sub-toggle" role="tablist">
                    <button type="button" className="bb-syn-sub-btn active" id="synSubEval" role="tab" aria-selected="true" onClick={() => { window.BBSyn?.setGroup('eval'); }}>Synthetic Evaluations</button>
                    <button type="button" className="bb-syn-sub-btn" id="synSubInstant" role="tab" aria-selected="false" onClick={() => { window.BBSyn?.setGroup('instant'); }}>Synthetic Instants</button>
                </div>
            </div>

            {/* Size Selector */}
            <div className="bb-size-bar fade-up d2" id="sizeBar">
                <span className="bb-size-label">Account Size</span>
                <div className="bb-size-pills" id="sizePills-eval">
                    <button className="bb-size-pill" data-size="$2.5K" onClick={() => { window.BBFunding?.setSize('$2.5K'); }}>$2.5K</button>
                    <button className="bb-size-pill" data-size="$5K" onClick={() => { window.BBFunding?.setSize('$5K'); }}>$5K</button>
                    <button className="bb-size-pill" data-size="$10K" onClick={() => { window.BBFunding?.setSize('$10K'); }}>$10K</button>
                    <button className="bb-size-pill" data-size="$25K" onClick={() => { window.BBFunding?.setSize('$25K'); }}>$25K</button>
                    <button className="bb-size-pill active" data-size="$50K" onClick={() => { window.BBFunding?.setSize('$50K'); }}>$50K</button>
                    <button className="bb-size-pill" data-size="$100K" onClick={() => { window.BBFunding?.setSize('$100K'); }}>$100K</button>
                    <button className="bb-size-pill" data-size="$200K" onClick={() => { window.BBFunding?.setSize('$200K'); }}>$200K</button>
                </div>
                <div className="bb-size-pills" id="sizePills-instant" style={{ display: 'none' } as React.CSSProperties}>
                    <button className="bb-size-pill" data-size="$1.25K" onClick={() => { window.BBFunding?.setSize('$1.25K'); }}>$1.25K</button>
                    <button className="bb-size-pill" data-size="$2.5K" onClick={() => { window.BBFunding?.setSize('$2.5K'); }}>$2.5K</button>
                    <button className="bb-size-pill" data-size="$5K" onClick={() => { window.BBFunding?.setSize('$5K'); }}>$5K</button>
                    <button className="bb-size-pill active" data-size="$10K" onClick={() => { window.BBFunding?.setSize('$10K'); }}>$10K</button>
                    <button className="bb-size-pill" data-size="$25K" onClick={() => { window.BBFunding?.setSize('$25K'); }}>$25K</button>
                    <button className="bb-size-pill" data-size="$50K" onClick={() => { window.BBFunding?.setSize('$50K'); }}>$50K</button>
                    <button className="bb-size-pill" data-size="$100K" onClick={() => { window.BBFunding?.setSize('$100K'); }}>$100K</button>
                </div>
                <div className="bb-size-pills" id="sizePills-synthetic" style={{ display: 'none' } as React.CSSProperties}>
                    <button className="bb-size-pill" data-size="$2.5K" onClick={() => { window.BBSyn?.setSize('$2.5K'); }}>$2.5K</button>
                    <button className="bb-size-pill" data-size="$5K" onClick={() => { window.BBSyn?.setSize('$5K'); }}>$5K</button>
                    <button className="bb-size-pill" data-size="$10K" onClick={() => { window.BBSyn?.setSize('$10K'); }}>$10K</button>
                    <button className="bb-size-pill" data-size="$20K" onClick={() => { window.BBSyn?.setSize('$20K'); }}>$20K</button>
                    <button className="bb-size-pill" data-size="$25K" onClick={() => { window.BBSyn?.setSize('$25K'); }}>$25K</button>
                    <button className="bb-size-pill" data-size="$30K" onClick={() => { window.BBSyn?.setSize('$30K'); }}>$30K</button>
                    <button className="bb-size-pill active" data-size="$50K" onClick={() => { window.BBSyn?.setSize('$50K'); }}>$50K</button>
                    <button className="bb-size-pill" data-size="$100K" onClick={() => { window.BBSyn?.setSize('$100K'); }}>$100K</button>
                </div>
            </div>

            {/* Account Type (mobile only): one pill per card on screen; built by the
            account type controller below from whichever card grid is showing */}
            <div className="bb-size-bar bb-type-bar fade-up d2" id="typeBar">
                <span className="bb-size-label">Account Type</span>
                <div className="bb-size-pills" id="typePills"></div>
            </div>

            {/* Cards */}
            <div id="cardsWrap">

                {/* EVAL CARDS */}
                <div className="bb-cards three-cols" id="cardGrid-eval">

                    {/* Flex 1 Step */}
                    <div className="bb-card d2" id="card-one-step" data-id="one-step" data-model="eval" data-color="#55ccf7" data-grad="linear-gradient(135deg,#55ccf7,#3ad8ed)" data-prices='{"$5K":105,"$10K":155,"$25K":330,"$50K":490,"$100K":835,"$200K":1600}' data-variants='{"$5K":1073038,"$10K":1073044,"$25K":1073046,"$50K":1073048,"$100K":1073050,"$200K":1073052}' onClick={() => { window.BBFunding?.setSel('one-step'); }} onMouseEnter={() => { if (isDesktopHover()) { window.BBFunding?.setSel('one-step'); } }} style={{ borderColor: '#a855f750', boxShadow: '0 10px 40px #a855f718', opacity: '1', cursor: 'pointer' } as React.CSSProperties}>
                        <div className="bb-card__pulse-ring" style={{ borderColor: '#55ccf7' } as React.CSSProperties}></div>
                        <div className="bb-card__head">
                            {/* <span class="bb-card__tag" style="color:#55ccf7;background:#a855f714">Most Popular</span> */}
                            <div className="bb-card__radio" style={{ borderColor: '#55ccf7' } as React.CSSProperties}>
                                <div className="bb-card__radio-dot" style={{ background: '#55ccf7' } as React.CSSProperties}></div>
                            </div>
                        </div>
                        <h3 className="bb-card__name">Flex 1 Step</h3>
                        <p className="bb-card__desc">One evaluation. Prove it once, get funded.</p>
                        <div className="bb-card__price-area">
                            <div className="price-wrap">
                                <span className="bb-card__price-original" style={{ display: 'inline-block', textDecoration: 'line-through', color: 'rgba(255,255,255,0.4)', fontSize: '1.1em', lineHeight: '1.2', fontWeight: '500' } as React.CSSProperties}>$490</span>
                                <span className="bb-card__price" style={{ background: 'linear-gradient(135deg,#55ccf7,#3ad8ed)', WebkitbackgroundClip: 'text', WebkittextFillColor: 'transparent', backgroundClip: 'text' } as React.CSSProperties}>$343.00</span>
                            </div>
                            <span className="bb-card__price-label">one-time fee <span className="bb-card__price-badge" role="button" tabIndex={0} data-coupon="FLEX30" title="Copy coupon code" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', background: '#55ccf7', color: '#ffffff', borderRadius: '4px', padding: '2px 6px', fontSize: '0.7em', fontWeight: '700', verticalAlign: 'middle', marginLeft: '4px', cursor: 'pointer', userSelect: 'none', WebkituserSelect: 'none' } as React.CSSProperties}><span className="bb-card__price-badge-text">30% Off | FLEX30</span><svg className="bb-card__price-badge-icon" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: 'none' } as React.CSSProperties}>
                                        <rect x="9" y="9" width="11" height="11" rx="2"></rect>
                                        <path d="M5 15V5a2 2 0 0 1 2-2h10"></path>
                                    </svg></span></span>
                            <span className="bb-card__price-na" style={{ display: 'none' } as React.CSSProperties}>N/A for this size</span>
                        </div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Max Drawdown</span><span className="bb-card__stat-val">12%</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Daily Drawdown</span><span className="bb-card__stat-val">3%</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Profit Target</span><span className="bb-card__stat-val">12%</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Consistency</span><span className="bb-card__stat-val">None</span></div>

                        <div className="bb-card__stat">
                            <span className="bb-card__stat-label">
                                Max Risk/Trade Idea
                                <details style={{ display: 'inline-block', position: 'relative', marginLeft: '6px' } as React.CSSProperties}>
                                    <summary style={{ listStyle: 'none', cursor: 'pointer', display: 'inline-block', color: '#6b7280' } as React.CSSProperties}>
                                        ⓘ
                                    </summary>

                                    <div style={{ position: 'absolute', top: '22px', left: '50%', transform: 'translateX(-50%)', background: '#ffffff', border: '1px solid #e5e7eb', borderRadius: '8px', padding: '8px 12px', whiteSpace: 'nowrap', boxShadow: '0 8px 20px rgba(0,0,0,.1)', zIndex: '100' } as React.CSSProperties}>
                                        <a className="tooltip-link" href="https://help.blueberryfunded.com/en/articles/14072474-1-5-risk-per-trade-idea-rule" target="_blank" rel="noopener noreferrer">
                                            Learn More
                                        </a>
                                    </div>
                                </details>
                            </span>
                            <span className="bb-card__stat-val">1%</span>
                        </div>

                        <div className="bb-card__stat"><span className="bb-card__stat-label">Min Days</span><span className="bb-card__stat-val">None</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Profit Split</span><span className="bb-card__stat-val" style={{ color: '#55ccf7' } as React.CSSProperties}>85% Bi-Weekly</span></div>
                        <div className="bb-card__cta">
                            <button className="cta-select" onClick={(e) => { e.stopPropagation(); window.BBFunding?.setSel('one-step'); }} style={{ display: 'none' } as React.CSSProperties}>Select</button>
                            <a className="cta-buy" href="/checkout/?add-to-cart=1073048" onClick={(e) => { e.stopPropagation(); }} style={{ background: 'linear-gradient(135deg,#55ccf7,#3ad8ed)', border: 'none', boxShadow: '0 4px 20px #a855f730' } as React.CSSProperties}><span className="cta-lbl-select">Select</span><span className="cta-lbl-buy">Get Funded &rarr;</span></a>
                            <button className="cta-na" disabled style={{ display: 'none', opacity: '0.35', cursor: 'not-allowed' } as React.CSSProperties}>Not Available</button>
                        </div>
                        <p className="avg-payout mb-0 mt-3 text-center">Avg. Payout: <b className="text-title avg-number">—</b></p>
                    </div>


                    {/* Prime 2-Step */}
                    <div className="bb-card d1 active" id="card-prime" data-id="prime" data-model="eval" data-color="#f59e0b" data-grad="linear-gradient(135deg,#f59e0b,#d97706)" data-prices='{"$2.5K":37,"$5K":69,"$10K":112,"$25K":206,"$50K":434,"$100K":893}' data-variants='{"$2.5K":779231,"$5K":400389,"$10K":400393,"$25K":400397,"$50K":400401,"$100K":400405}' onClick={() => { window.BBFunding?.setSel('prime'); }} onMouseEnter={() => { if (isDesktopHover()) { window.BBFunding?.setSel('prime'); } }} style={{ borderColor: 'rgba(255,255,255,0.06)', boxShadow: 'none', opacity: '1', cursor: 'pointer' } as React.CSSProperties}>
                        <div className="bb-card__pulse-ring" style={{ borderColor: '#f59e0b' } as React.CSSProperties}></div>
                        <div className="bb-card__head">
                            <div className="bb-card__radio">
                                <div className="bb-card__radio-dot" style={{ background: '#f59e0b' } as React.CSSProperties}></div>
                            </div>
                        </div>
                        <h3 className="bb-card__name"><img loading="lazy" src="/images/img_2d8819974ded.svg" alt="icon" width="17" height="15" /> Prime 2-Step <span className="bb-card__tag" style={{ color: '#f59e0b', background: '#f59e0b14' } as React.CSSProperties}>Elite</span></h3>
                        <p className="bb-card__desc">Premium challenge with the tightest drawdown control.</p>
                        <div className="bb-card__price-area">
                            <div className="price-wrap">
                                <span className="bb-card__price-original" style={{ display: 'inline-block', textDecoration: 'line-through', color: 'rgba(255,255,255,0.4)', fontSize: '1.1em', lineHeight: '1.2', fontWeight: '500' } as React.CSSProperties}>$434</span>
                                <span className="bb-card__price" style={{ background: 'linear-gradient(135deg,#f59e0b,#d97706)', WebkitbackgroundClip: 'text', WebkittextFillColor: 'transparent', backgroundClip: 'text' } as React.CSSProperties}>$303.80</span>
                            </div>
                            <span className="bb-card__price-label">one-time fee <span className="bb-card__price-badge" role="button" tabIndex={0} data-coupon="PRIME30" title="Copy coupon code" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', background: '#f59e0b', color: '#000000', borderRadius: '4px', padding: '2px 6px', fontSize: '0.7em', fontWeight: '700', verticalAlign: 'middle', marginLeft: '4px', cursor: 'pointer', userSelect: 'none', WebkituserSelect: 'none' } as React.CSSProperties}><span className="bb-card__price-badge-text">30% Off | PRIME30</span><svg className="bb-card__price-badge-icon" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: 'none' } as React.CSSProperties}>
                                        <rect x="9" y="9" width="11" height="11" rx="2"></rect>
                                        <path d="M5 15V5a2 2 0 0 1 2-2h10"></path>
                                    </svg></span></span>
                            <span className="bb-card__price-na" style={{ display: 'none' } as React.CSSProperties}>N/A for this size</span>
                        </div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Max Drawdown</span><span className="bb-card__stat-val">10%</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Daily Drawdown</span><span className="bb-card__stat-val">4%</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Profit Target</span><span className="bb-card__stat-val">P1: 8% / P2: 6%</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Consistency</span><span className="bb-card__stat-val">None</span></div>
                        <div className="bb-card__stat">
                            <span className="bb-card__stat-label">
                                Max Risk/Trade Idea
                                <details style={{ display: 'inline-block', position: 'relative', marginLeft: '6px' } as React.CSSProperties}>
                                    <summary style={{ listStyle: 'none', cursor: 'pointer', display: 'inline-block', color: '#6b7280' } as React.CSSProperties}>
                                        ⓘ
                                    </summary>

                                    <div style={{ position: 'absolute', top: '22px', left: '50%', transform: 'translateX(-50%)', background: '#ffffff', border: '1px solid #e5e7eb', borderRadius: '8px', padding: '8px 12px', whiteSpace: 'nowrap', boxShadow: '0 8px 20px rgba(0,0,0,.1)', zIndex: '100' } as React.CSSProperties}>
                                        <a className="tooltip-link" href="https://help.blueberryfunded.com/en/articles/14072474-1-5-risk-per-trade-idea-rule" target="_blank" rel="noopener noreferrer">
                                            Learn More
                                        </a>
                                    </div>
                                </details>
                            </span>
                            <span className="bb-card__stat-val">None</span>
                        </div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Min Days</span><span className="bb-card__stat-val">3 Days / Phase</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Profit Split</span><span className="bb-card__stat-val" style={{ color: '#f59e0b' } as React.CSSProperties}>80%</span></div>
                        <div className="bb-card__cta">
                            <button className="cta-select" onClick={(e) => { e.stopPropagation(); window.BBFunding?.setSel('prime'); }}>Select</button>
                            <a className="cta-buy" href="#" onClick={(e) => { e.stopPropagation(); }} style={{ display: 'none' } as React.CSSProperties}><span className="cta-lbl-select">Select</span><span className="cta-lbl-buy">Get Funded &rarr;</span></a>
                            <button className="cta-na" disabled style={{ display: 'none', opacity: '0.35', cursor: 'not-allowed' } as React.CSSProperties}>Not Available</button>
                        </div>
                        <p className="avg-payout mb-0 mt-3 text-center">Avg. Payout: <b className="text-title avg-number">—</b></p>
                    </div>

                    {/* 1 Step */}
                    <div className="bb-card d3" id="card-1-step" data-id="1-step" data-model="eval" data-color="#6366f1" data-grad="linear-gradient(135deg,#6366f1,#4f46e5)" data-prices='{"$5K":44,"$10K":82.5,"$25K":202,"$50K":340,"$100K":605,"$200K":1210}' data-variants='{"$5K":6034,"$10K":6022,"$25K":6031,"$50K":6037,"$100K":6025,"$200K":6028}' onClick={() => { window.BBFunding?.setSel('1-step'); }} onMouseEnter={() => { if (isDesktopHover()) { window.BBFunding?.setSel('1-step'); } }} style={{ borderColor: 'rgba(255,255,255,0.06)', boxShadow: 'none', opacity: '1', cursor: 'pointer' } as React.CSSProperties}>
                        <div className="bb-card__pulse-ring" style={{ borderColor: '#6366f1' } as React.CSSProperties}></div>
                        <div className="bb-card__head">
                            <div className="bb-card__radio">
                                <div className="bb-card__radio-dot" style={{ background: '#6366f1' } as React.CSSProperties}></div>
                            </div>
                        </div>
                        <h3 className="bb-card__name">1-Step</h3>
                        <p className="bb-card__desc">One evaluation. Prove it once, get funded.</p>
                        <div className="bb-card__price-area">
                            <div className="price-wrap">
                                <span className="bb-card__price-original" style={{ display: 'none', textDecoration: 'line-through', color: 'rgba(255,255,255,0.4)', fontSize: '1.1em', lineHeight: '1.2', fontWeight: '500' } as React.CSSProperties}>$340</span>
                                <span className="bb-card__price" style={{ background: 'linear-gradient(135deg,#6366f1,#4f46e5)', WebkitbackgroundClip: 'text', WebkittextFillColor: 'transparent', backgroundClip: 'text' } as React.CSSProperties}>$340</span>
                            </div>
                            <span className="bb-card__price-label">one-time fee <span className="bb-card__price-badge" role="button" tabIndex={0} style={{ display: 'none', alignItems: 'center', gap: '5px', background: '#6366f1', color: '#ffffff', borderRadius: '4px', padding: '2px 6px', fontSize: '0.7em', fontWeight: '700', verticalAlign: 'middle', marginLeft: '4px', cursor: 'pointer', userSelect: 'none', WebkituserSelect: 'none' } as React.CSSProperties}><span className="bb-card__price-badge-text"></span><svg className="bb-card__price-badge-icon" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: 'none' } as React.CSSProperties}>
                                        <rect x="9" y="9" width="11" height="11" rx="2"></rect>
                                        <path d="M5 15V5a2 2 0 0 1 2-2h10"></path>
                                    </svg></span></span>
                            <span className="bb-card__price-na" style={{ display: 'none' } as React.CSSProperties}>N/A for this size</span>
                        </div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Max Drawdown</span><span className="bb-card__stat-val">6%</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Daily Drawdown</span><span className="bb-card__stat-val">4%</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Profit Target</span><span className="bb-card__stat-val">10%</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Consistency</span><span className="bb-card__stat-val">None</span></div>

                        <div className="bb-card__stat">
                            <span className="bb-card__stat-label">
                                Max Risk/Trade Idea
                                <details style={{ display: 'inline-block', position: 'relative', marginLeft: '6px' } as React.CSSProperties}>
                                    <summary style={{ listStyle: 'none', cursor: 'pointer', display: 'inline-block', color: '#6b7280' } as React.CSSProperties}>
                                        ⓘ
                                    </summary>

                                    <div style={{ position: 'absolute', top: '22px', left: '50%', transform: 'translateX(-50%)', background: '#ffffff', border: '1px solid #e5e7eb', borderRadius: '8px', padding: '8px 12px', whiteSpace: 'nowrap', boxShadow: '0 8px 20px rgba(0,0,0,.1)', zIndex: '100' } as React.CSSProperties}>
                                        <a className="tooltip-link" href="https://help.blueberryfunded.com/en/articles/14072474-1-5-risk-per-trade-idea-rule" target="_blank" rel="noopener noreferrer">
                                            Learn More
                                        </a>
                                    </div>
                                </details>
                            </span>
                            <span className="bb-card__stat-val">1.5% (Funded)</span>
                        </div>

                        <div className="bb-card__stat"><span className="bb-card__stat-label">Min Days</span><span className="bb-card__stat-val">3 days / phase</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Profit Split</span><span className="bb-card__stat-val" style={{ color: '#6366f1' } as React.CSSProperties}>80%</span></div>
                        <div className="bb-card__cta">
                            <button className="cta-select" onClick={(e) => { e.stopPropagation(); window.BBFunding?.setSel('1-step'); }}>Select</button>
                            <a className="cta-buy" href="#" onClick={(e) => { e.stopPropagation(); }} style={{ display: 'none' } as React.CSSProperties}><span className="cta-lbl-select">Select</span><span className="cta-lbl-buy">Get Funded &rarr;</span></a>
                            <button className="cta-na" disabled style={{ display: 'none', opacity: '0.35', cursor: 'not-allowed' } as React.CSSProperties}>Not Available</button>
                        </div>
                        <p className="avg-payout mb-0 mt-3 text-center">Avg. Payout: <b className="text-title avg-number">—</b></p>
                    </div>

                </div>{/* /#cardGrid-eval */}

                {/* INSTANT CARDS */}
                <div className="bb-cards two-cols" id="cardGrid-instant" style={{ display: 'none' } as React.CSSProperties}>

                    {/* Instant Elite */}
                    <div className="bb-card d1 active" id="card-instant-elite" data-id="instant-elite" data-model="instant" data-color="#22c55e" data-grad="linear-gradient(135deg,#22c55e,#16a34a)" data-prices='{"$2.5K":100,"$5K":200,"$10K":400,"$25K":800,"$50K":1500}' data-variants='{"$2.5K":333340,"$5K":333344,"$10K":333348,"$25K":333352,"$50K":333361}' onClick={() => { window.BBFunding?.setSel('instant-elite'); }} onMouseEnter={() => { if (isDesktopHover()) { window.BBFunding?.setSel('instant-elite'); } }} style={{ borderColor: '#22c55e50', boxShadow: '0 10px 40px #22c55e18', opacity: '1', cursor: 'pointer' } as React.CSSProperties}>
                        <div className="bb-card__pulse-ring" style={{ borderColor: '#22c55e' } as React.CSSProperties}></div>
                        <div className="bb-card__head">
                            <div className="bb-card__radio" style={{ borderColor: '#22c55e' } as React.CSSProperties}>
                                <div className="bb-card__radio-dot" style={{ background: '#22c55e' } as React.CSSProperties}></div>
                            </div>
                        </div>
                        <h3 className="bb-card__name">Instant Elite <span className="bb-card__tag" style={{ color: '#22c55e', background: '#22c55e14' } as React.CSSProperties}>No Eval</span></h3>
                        <p className="bb-card__desc">Skip evaluation entirely. Start trading funded immediately.</p>
                        <div className="bb-card__price-area">
                            <span className="bb-card__price" style={{ background: 'linear-gradient(135deg,#22c55e,#16a34a)', WebkitbackgroundClip: 'text', WebkittextFillColor: 'transparent', backgroundClip: 'text' } as React.CSSProperties}>$400</span>
                            <span className="bb-card__price-label">one-time fee</span>
                            <span className="bb-card__price-na" style={{ display: 'none' } as React.CSSProperties}>N/A for this size</span>
                        </div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Max Drawdown</span><span className="bb-card__stat-val">10%</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Daily Drawdown</span><span className="bb-card__stat-val">None</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Profit Target</span><span className="bb-card__stat-val">None</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Consistency</span><span className="bb-card__stat-val">None</span></div>

                        <div className="bb-card__stat">
                            <span className="bb-card__stat-label">
                                Max Risk/Trade Idea
                                <details style={{ display: 'inline-block', position: 'relative', marginLeft: '6px' } as React.CSSProperties}>
                                    <summary style={{ listStyle: 'none', cursor: 'pointer', display: 'inline-block', color: '#6b7280' } as React.CSSProperties}>
                                        ⓘ
                                    </summary>

                                    <div style={{ position: 'absolute', top: '22px', left: '50%', transform: 'translateX(-50%)', background: '#ffffff', border: '1px solid #e5e7eb', borderRadius: '8px', padding: '8px 12px', whiteSpace: 'nowrap', boxShadow: '0 8px 20px rgba(0,0,0,.1)', zIndex: '100' } as React.CSSProperties}>
                                        <a className="tooltip-link" href="https://help.blueberryfunded.com/en/articles/14072474-1-5-risk-per-trade-idea-rule" target="_blank" rel="noopener noreferrer">
                                            Learn More
                                        </a>
                                    </div>
                                </details>
                            </span>
                            <span className="bb-card__stat-val">1.5% (Funded)</span>
                        </div>

                        <div className="bb-card__stat"><span className="bb-card__stat-label">Min Days</span><span className="bb-card__stat-val">5 days</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Profit Split</span><span className="bb-card__stat-val" style={{ color: '#22c55e' } as React.CSSProperties}>80%</span></div>
                        <div className="bb-card__cta">
                            <button className="cta-select" onClick={(e) => { e.stopPropagation(); window.BBFunding?.setSel('instant-elite'); }} style={{ display: 'none' } as React.CSSProperties}>Select</button>
                            <a className="cta-buy" href="/checkout/?add-to-cart=333348" onClick={(e) => { e.stopPropagation(); }} style={{ background: 'linear-gradient(135deg,#22c55e,#16a34a)', border: 'none', boxShadow: '0 4px 20px #22c55e30' } as React.CSSProperties}><span className="cta-lbl-select">Select</span><span className="cta-lbl-buy">Get Funded &rarr;</span></a>
                            <button className="cta-na" disabled style={{ display: 'none', opacity: '0.35', cursor: 'not-allowed' } as React.CSSProperties}>Not Available</button>
                        </div>
                        <p className="avg-payout mb-0 mt-3 text-center">Avg. Payout: <b className="text-title avg-number">—</b></p>
                    </div>

                    {/* Instant Lite */}
                    <div className="bb-card d2" id="card-instant-lite" data-id="instant-lite" data-model="instant" data-color="#06b6d4" data-grad="linear-gradient(135deg,#06b6d4,#0891b2)" data-prices='{"$1.25K":42.5,"$2.5K":58.5,"$5K":85.5,"$10K":125,"$25K":314,"$50K":404,"$100K":707}' data-variants='{"$1.25K":333369,"$2.5K":333373,"$5K":333377,"$10K":333381,"$25K":333385,"$50K":333389,"$100K":333393}' onClick={() => { window.BBFunding?.setSel('instant-lite'); }} onMouseEnter={() => { if (isDesktopHover()) { window.BBFunding?.setSel('instant-lite'); } }} style={{ borderColor: 'rgba(255,255,255,0.06)', boxShadow: 'none', opacity: '1', cursor: 'pointer' } as React.CSSProperties}>
                        <div className="bb-card__pulse-ring" style={{ borderColor: '#06b6d4' } as React.CSSProperties}></div>
                        <div className="bb-card__head">
                            <div className="bb-card__radio">
                                <div className="bb-card__radio-dot" style={{ background: '#06b6d4' } as React.CSSProperties}></div>
                            </div>
                        </div>
                        <h3 className="bb-card__name">Instant Lite <span className="bb-card__tag" style={{ color: '#06b6d4', background: '#06b6d414' } as React.CSSProperties}>Entry Level</span></h3>
                        <p className="bb-card__desc">Smaller accounts, lower barrier. Get in and grow.</p>
                        <div className="bb-card__price-area">
                            <span className="bb-card__price" style={{ background: 'linear-gradient(135deg,#06b6d4,#0891b2)', WebkitbackgroundClip: 'text', WebkittextFillColor: 'transparent', backgroundClip: 'text' } as React.CSSProperties}>$125</span>
                            <span className="bb-card__price-label">one-time fee</span>
                            <span className="bb-card__price-na" style={{ display: 'none' } as React.CSSProperties}>N/A for this size</span>
                        </div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Max Drawdown</span><span className="bb-card__stat-val">4%</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Daily Drawdown</span><span className="bb-card__stat-val">2%</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Profit Target</span><span className="bb-card__stat-val">None</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Consistency</span><span className="bb-card__stat-val">15%</span></div>

                        <div className="bb-card__stat">
                            <span className="bb-card__stat-label">
                                Max Risk/Trade Idea
                                <details style={{ display: 'inline-block', position: 'relative', marginLeft: '6px' } as React.CSSProperties}>
                                    <summary style={{ listStyle: 'none', cursor: 'pointer', display: 'inline-block', color: '#6b7280' } as React.CSSProperties}>
                                        ⓘ
                                    </summary>

                                    <div style={{ position: 'absolute', top: '22px', left: '50%', transform: 'translateX(-50%)', background: '#ffffff', border: '1px solid #e5e7eb', borderRadius: '8px', padding: '8px 12px', whiteSpace: 'nowrap', boxShadow: '0 8px 20px rgba(0,0,0,.1)', zIndex: '100' } as React.CSSProperties}>
                                        <a className="tooltip-link" href="https://help.blueberryfunded.com/en/articles/14072474-1-5-risk-per-trade-idea-rule" target="_blank" rel="noopener noreferrer">
                                            Learn More
                                        </a>
                                    </div>
                                </details>
                            </span>
                            <span className="bb-card__stat-val">1.5% (Funded)</span>
                        </div>

                        <div className="bb-card__stat"><span className="bb-card__stat-label">Min Days</span><span className="bb-card__stat-val">None</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Profit Split</span><span className="bb-card__stat-val" style={{ color: '#06b6d4' } as React.CSSProperties}>80%</span></div>
                        <div className="bb-card__cta">
                            <button className="cta-select" onClick={(e) => { e.stopPropagation(); window.BBFunding?.setSel('instant-lite'); }}>Select</button>
                            <a className="cta-buy" href="#" onClick={(e) => { e.stopPropagation(); }} style={{ display: 'none' } as React.CSSProperties}><span className="cta-lbl-select">Select</span><span className="cta-lbl-buy">Get Funded &rarr;</span></a>
                            <button className="cta-na" disabled style={{ display: 'none', opacity: '0.35', cursor: 'not-allowed' } as React.CSSProperties}>Not Available</button>
                        </div>
                        <p className="avg-payout mb-0 mt-3 text-center">Avg. Payout: <b className="text-title avg-number">—</b></p>
                    </div>

                </div>{/* /#cardGrid-instant */}

                {/* SYNTHETIC CARDS */}
                                <div className="bb-cards three-cols" id="cardGrid-synthetic" style={{ display: 'none' } as React.CSSProperties}>

                    {/* Synthetic Demo */}
                    <div className="bb-card d1 bb-card--highlight" id="card-synthetic-demo" data-id="synthetic-demo" data-model="synthetic" data-color="#55ccf7" data-grad="linear-gradient(135deg,#55ccf7,#3ad8ed)" data-prices='{"$10K":0}' data-variants='{"$10K":1119810}' onClick={() => { window.BBSyn?.setSel('synthetic-demo'); }} onMouseEnter={() => { if (isDesktopHover()) { window.BBSyn?.setSel('synthetic-demo'); } }} style={{ borderColor: 'rgba(255,255,255,0.06)', boxShadow: 'none', opacity: '1', cursor: 'pointer' } as React.CSSProperties}>
                        <div className="bb-card__pulse-ring" style={{ borderColor: '#55ccf7' } as React.CSSProperties}></div>
                        <div className="bb-card__head">
                            <div className="bb-card__radio">
                                <div className="bb-card__radio-dot" style={{ background: '#55ccf7' } as React.CSSProperties}></div>
                            </div>
                        </div>
                        <h3 className="bb-card__name">Synthetic Demo <span className="bb-card__tag bb-card__tag--free">Try Free</span></h3>
                        <div className="bb-card__price-area">
                            <span className="bb-card__price" style={{ background: 'linear-gradient(135deg,#55ccf7,#3ad8ed)', WebkitbackgroundClip: 'text', WebkittextFillColor: 'transparent', backgroundClip: 'text' } as React.CSSProperties}>Free</span>
                            <span className="bb-card__price-label">$10K account &middot; no fee</span>
                            <span className="bb-card__price-na" style={{ display: 'none' } as React.CSSProperties}>N/A for this size</span>
                        </div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Profit target</span><span className="bb-card__stat-val">Phase 1: 10% / Phase 2: 5%</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Max daily loss</span><span className="bb-card__stat-val">4%</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Max total loss</span><span className="bb-card__stat-val">10%</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Minimum trading days</span><span className="bb-card__stat-val">3 (min 0.5% return each)</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Expiry</span><span className="bb-card__stat-val">14 days each phase</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Consistency rule</span><span className="bb-card__stat-val">25% (funded stage only)</span></div>
                        <div className="bb-card__cta">
                            <button className="cta-select" onClick={(e) => { e.stopPropagation(); window.BBSyn?.setSel('synthetic-demo'); }}>Select</button>
                            <a className="cta-buy" href="#" onClick={(e) => { e.stopPropagation(); }} style={{ display: 'none' } as React.CSSProperties}><span className="cta-lbl-select">Select</span><span className="cta-lbl-buy">Start Free Demo &rarr;</span></a>
                            <button className="cta-na" disabled style={{ display: 'none', opacity: '0.35', cursor: 'not-allowed' } as React.CSSProperties}>Not Available</button>
                        </div>
                    </div>

                    {/* Synthetic Instant */}
                    <div className="bb-card d2" id="card-synthetic-instant" data-id="synthetic-instant" data-model="synthetic" data-color="#55ccf7" data-grad="linear-gradient(135deg,#55ccf7,#3ad8ed)" data-prices='{"$2.5K":47,"$5K":95,"$10K":175,"$25K":308,"$50K":640,"$100K":1000}' data-variants='{"$2.5K":1082525,"$5K":1082526,"$10K":1082527,"$25K":1082529,"$50K":1082530,"$100K":1082531}' onClick={() => { window.BBSyn?.setSel('synthetic-instant'); }} onMouseEnter={() => { if (isDesktopHover()) { window.BBSyn?.setSel('synthetic-instant'); } }} style={{ borderColor: 'rgba(255,255,255,0.06)', boxShadow: 'none', opacity: '1', cursor: 'pointer' } as React.CSSProperties}>
                        <div className="bb-card__pulse-ring" style={{ borderColor: '#55ccf7' } as React.CSSProperties}></div>
                        <div className="bb-card__head">
                            <div className="bb-card__radio">
                                <div className="bb-card__radio-dot" style={{ background: '#55ccf7' } as React.CSSProperties}></div>
                            </div>
                        </div>
                        <h3 className="bb-card__name">Synthetic Instant</h3>
                        <div className="bb-card__price-area">
                            <span className="bb-card__price" style={{ background: 'linear-gradient(135deg,#55ccf7,#3ad8ed)', WebkitbackgroundClip: 'text', WebkittextFillColor: 'transparent', backgroundClip: 'text' } as React.CSSProperties}>$640</span>
                            <span className="bb-card__price-label">one-time fee</span>
                            <span className="bb-card__price-na" style={{ display: 'none' } as React.CSSProperties}>N/A for this size</span>
                        </div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Profit target</span><span className="bb-card__stat-val">None</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Max daily loss</span><span className="bb-card__stat-val">3%</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Max total loss</span><span className="bb-card__stat-val">10%</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Minimum trading days</span><span className="bb-card__stat-val">5 (min 0.5% return each)</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Consistency rule</span><span className="bb-card__stat-val">25% (funded stage)</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Profit split</span><span className="bb-card__stat-val" style={{ color: '#55ccf7' } as React.CSSProperties}>80% / 20%</span></div>
                        <div className="bb-card__cta">
                            <button className="cta-select" onClick={(e) => { e.stopPropagation(); window.BBSyn?.setSel('synthetic-instant'); }}>Select</button>
                            <a className="cta-buy" href="#" onClick={(e) => { e.stopPropagation(); }} style={{ display: 'none' } as React.CSSProperties}><span className="cta-lbl-select">Select</span><span className="cta-lbl-buy">Get Funded &rarr;</span></a>
                            <button className="cta-na" disabled style={{ display: 'none', opacity: '0.35', cursor: 'not-allowed' } as React.CSSProperties}>Not Available</button>
                        </div>
                    </div>

                    {/* Synthetic Instant Core */}
                    <div className="bb-card d3" id="card-synthetic-instant-core" data-id="synthetic-instant-core" data-model="synthetic" data-color="#55ccf7" data-grad="linear-gradient(135deg,#55ccf7,#3ad8ed)" data-prices='{"$2.5K":29,"$5K":59,"$10K":114,"$20K":164,"$30K":234,"$50K":414,"$100K":649}' data-variants='{"$2.5K":1119782,"$5K":1119781,"$10K":1119780,"$20K":1119778,"$30K":1119777,"$50K":1119776,"$100K":1119775}' onClick={() => { window.BBSyn?.setSel('synthetic-instant-core'); }} onMouseEnter={() => { if (isDesktopHover()) { window.BBSyn?.setSel('synthetic-instant-core'); } }} style={{ borderColor: 'rgba(255,255,255,0.06)', boxShadow: 'none', opacity: '1', cursor: 'pointer' } as React.CSSProperties}>
                        <div className="bb-card__pulse-ring" style={{ borderColor: '#55ccf7' } as React.CSSProperties}></div>
                        <div className="bb-card__head">
                            <div className="bb-card__radio">
                                <div className="bb-card__radio-dot" style={{ background: '#55ccf7' } as React.CSSProperties}></div>
                            </div>
                        </div>
                        <h3 className="bb-card__name">Synthetic Instant Core</h3>
                        <div className="bb-card__price-area">
                            <span className="bb-card__price" style={{ background: 'linear-gradient(135deg,#55ccf7,#3ad8ed)', WebkitbackgroundClip: 'text', WebkittextFillColor: 'transparent', backgroundClip: 'text' } as React.CSSProperties}>$414</span>
                            <span className="bb-card__price-label">one-time fee</span>
                            <span className="bb-card__price-na" style={{ display: 'none' } as React.CSSProperties}>N/A for this size</span>
                        </div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Profit target</span><span className="bb-card__stat-val">None</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Max daily loss</span><span className="bb-card__stat-val">3%</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Max total loss</span><span className="bb-card__stat-val">6% trailing (locks at starting balance)</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Minimum trading days</span><span className="bb-card__stat-val">5 active days per payout cycle</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Consistency rule</span><span className="bb-card__stat-val">15% <a className="bb-card__stat-link" href="https://blueberryfunded.com/faq/" target="_blank" rel="noopener noreferrer" onClick={(e) => { e.stopPropagation(); }}>(Read more)</a></span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Max risk / trade idea</span><span className="bb-card__stat-val">1% of initial balance</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Profit split</span><span className="bb-card__stat-val" style={{ color: '#55ccf7' } as React.CSSProperties}>60% / 40%</span></div>
                        <div className="bb-card__cta">
                            <button className="cta-select" onClick={(e) => { e.stopPropagation(); window.BBSyn?.setSel('synthetic-instant-core'); }}>Select</button>
                            <a className="cta-buy" href="#" onClick={(e) => { e.stopPropagation(); }} style={{ display: 'none' } as React.CSSProperties}><span className="cta-lbl-select">Select</span><span className="cta-lbl-buy">Get Funded &rarr;</span></a>
                            <button className="cta-na" disabled style={{ display: 'none', opacity: '0.35', cursor: 'not-allowed' } as React.CSSProperties}>Not Available</button>
                        </div>
                    </div>

                    {/* Synthetic 1-Step */}
                    <div className="bb-card d4 active" id="card-synthetic-1-step" data-id="synthetic-1-step" data-model="synthetic" data-color="#55ccf7" data-grad="linear-gradient(135deg,#55ccf7,#3ad8ed)" data-prices='{"$2.5K":39,"$5K":71,"$10K":143,"$25K":246,"$50K":520,"$100K":800}' data-variants='{"$2.5K":1082510,"$5K":1082511,"$10K":1082512,"$25K":1082513,"$50K":1082514,"$100K":1082515}' onClick={() => { window.BBSyn?.setSel('synthetic-1-step'); }} onMouseEnter={() => { if (isDesktopHover()) { window.BBSyn?.setSel('synthetic-1-step'); } }} style={{ borderColor: '#a855f750', boxShadow: '0 10px 40px #a855f718', opacity: '1', cursor: 'pointer' } as React.CSSProperties}>
                        <div className="bb-card__pulse-ring" style={{ borderColor: '#55ccf7' } as React.CSSProperties}></div>
                        <div className="bb-card__head">
                            <div className="bb-card__radio" style={{ borderColor: '#55ccf7' } as React.CSSProperties}>
                                <div className="bb-card__radio-dot" style={{ background: '#55ccf7' } as React.CSSProperties}></div>
                            </div>
                        </div>
                        <h3 className="bb-card__name">Synthetic 1-Step</h3>
                        <div className="bb-card__price-area">
                            <span className="bb-card__price" style={{ background: 'linear-gradient(135deg,#55ccf7,#3ad8ed)', WebkitbackgroundClip: 'text', WebkittextFillColor: 'transparent', backgroundClip: 'text' } as React.CSSProperties}>$520</span>
                            <span className="bb-card__price-label">one-time fee</span>
                            <span className="bb-card__price-na" style={{ display: 'none' } as React.CSSProperties}>N/A for this size</span>
                        </div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Profit target</span><span className="bb-card__stat-val">8%</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Max daily loss</span><span className="bb-card__stat-val">4%</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Max total loss</span><span className="bb-card__stat-val">8%</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Minimum trading days</span><span className="bb-card__stat-val">5 (min 0.5% return each)</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Consistency rule</span><span className="bb-card__stat-val">25% (funded stage only)</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Profit split</span><span className="bb-card__stat-val" style={{ color: '#55ccf7' } as React.CSSProperties}>80% / 20%</span></div>
                        <div className="bb-card__cta">
                            <button className="cta-select" onClick={(e) => { e.stopPropagation(); window.BBSyn?.setSel('synthetic-1-step'); }} style={{ display: 'none' } as React.CSSProperties}>Select</button>
                            <a className="cta-buy" href="/checkout/?add-to-cart=1082514" onClick={(e) => { e.stopPropagation(); }} style={{ background: 'linear-gradient(135deg,#55ccf7,#3ad8ed)', border: 'none', boxShadow: '0 4px 20px #a855f730' } as React.CSSProperties}><span className="cta-lbl-select">Select</span><span className="cta-lbl-buy">Get Funded &rarr;</span></a>
                            <button className="cta-na" disabled style={{ display: 'none', opacity: '0.35', cursor: 'not-allowed' } as React.CSSProperties}>Not Available</button>
                        </div>
                    </div>

                    {/* Synthetic 2-Step */}
                    <div className="bb-card d5" id="card-synthetic-2-step" data-id="synthetic-2-step" data-model="synthetic" data-color="#55ccf7" data-grad="linear-gradient(135deg,#55ccf7,#3ad8ed)" data-prices='{"$2.5K":34,"$5K":62,"$10K":125,"$25K":216,"$50K":455,"$100K":700}' data-variants='{"$2.5K":1082518,"$5K":1082519,"$10K":1082520,"$25K":1082521,"$50K":1082522,"$100K":1082523}' onClick={() => { window.BBSyn?.setSel('synthetic-2-step'); }} onMouseEnter={() => { if (isDesktopHover()) { window.BBSyn?.setSel('synthetic-2-step'); } }} style={{ borderColor: 'rgba(255,255,255,0.06)', boxShadow: 'none', opacity: '1', cursor: 'pointer' } as React.CSSProperties}>
                        <div className="bb-card__pulse-ring" style={{ borderColor: '#55ccf7' } as React.CSSProperties}></div>
                        <div className="bb-card__head">
                            <div className="bb-card__radio">
                                <div className="bb-card__radio-dot" style={{ background: '#55ccf7' } as React.CSSProperties}></div>
                            </div>
                        </div>
                        <h3 className="bb-card__name">Synthetic 2-Step</h3>
                        <div className="bb-card__price-area">
                            <span className="bb-card__price" style={{ background: 'linear-gradient(135deg,#55ccf7,#3ad8ed)', WebkitbackgroundClip: 'text', WebkittextFillColor: 'transparent', backgroundClip: 'text' } as React.CSSProperties}>$455</span>
                            <span className="bb-card__price-label">one-time fee</span>
                            <span className="bb-card__price-na" style={{ display: 'none' } as React.CSSProperties}>N/A for this size</span>
                        </div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Profit target</span><span className="bb-card__stat-val">Phase 1: 10% / Phase 2: 5%</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Max daily loss</span><span className="bb-card__stat-val">4%</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Max total loss</span><span className="bb-card__stat-val">10%</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Minimum trading days</span><span className="bb-card__stat-val">3 (min 0.5% return each)</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Consistency rule</span><span className="bb-card__stat-val">25% (funded stage only)</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Profit split</span><span className="bb-card__stat-val" style={{ color: '#55ccf7' } as React.CSSProperties}>80% / 20%</span></div>
                        <div className="bb-card__cta">
                            <button className="cta-select" onClick={(e) => { e.stopPropagation(); window.BBSyn?.setSel('synthetic-2-step'); }}>Select</button>
                            <a className="cta-buy" href="#" onClick={(e) => { e.stopPropagation(); }} style={{ display: 'none' } as React.CSSProperties}><span className="cta-lbl-select">Select</span><span className="cta-lbl-buy">Get Funded &rarr;</span></a>
                            <button className="cta-na" disabled style={{ display: 'none', opacity: '0.35', cursor: 'not-allowed' } as React.CSSProperties}>Not Available</button>
                        </div>
                    </div>

                    {/* Synthetic Starter (slug synthetic-3-step) */}
                    <div className="bb-card d6" id="card-synthetic-3-step" data-id="synthetic-3-step" data-model="synthetic" data-color="#55ccf7" data-grad="linear-gradient(135deg,#55ccf7,#3ad8ed)" data-prices='{"$2.5K":19,"$5K":25,"$10K":39,"$20K":49,"$30K":69,"$50K":129,"$100K":199}' data-variants='{"$2.5K":1119799,"$5K":1119798,"$10K":1119797,"$20K":1119796,"$30K":1119795,"$50K":1119794,"$100K":1119793}' onClick={() => { window.BBSyn?.setSel('synthetic-3-step'); }} onMouseEnter={() => { if (isDesktopHover()) { window.BBSyn?.setSel('synthetic-3-step'); } }} style={{ borderColor: 'rgba(255,255,255,0.06)', boxShadow: 'none', opacity: '1', cursor: 'pointer' } as React.CSSProperties}>
                        <div className="bb-card__pulse-ring" style={{ borderColor: '#55ccf7' } as React.CSSProperties}></div>
                        <div className="bb-card__head">
                            <div className="bb-card__radio">
                                <div className="bb-card__radio-dot" style={{ background: '#55ccf7' } as React.CSSProperties}></div>
                            </div>
                        </div>
                        <h3 className="bb-card__name">Synthetic Starter</h3>
                        <div className="bb-card__price-area">
                            <span className="bb-card__price" style={{ background: 'linear-gradient(135deg,#55ccf7,#3ad8ed)', WebkitbackgroundClip: 'text', WebkittextFillColor: 'transparent', backgroundClip: 'text' } as React.CSSProperties}>$129</span>
                            <span className="bb-card__price-label">one-time fee</span>
                            <span className="bb-card__price-na" style={{ display: 'none' } as React.CSSProperties}>N/A for this size</span>
                        </div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Profit target</span><span className="bb-card__stat-val">Phase 1: 8% / Phase 2: 5% / Phase 3: 5%</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Max daily loss</span><span className="bb-card__stat-val">4%</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Max total loss</span><span className="bb-card__stat-val">8% (static)</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Minimum trading days</span><span className="bb-card__stat-val">3</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Consistency rule</span><span className="bb-card__stat-val">25% (funded stage only)</span></div>
                        <div className="bb-card__stat"><span className="bb-card__stat-label">Profit split</span><span className="bb-card__stat-val" style={{ color: '#55ccf7' } as React.CSSProperties}>80% / 20%</span></div>
                        <div className="bb-card__cta">
                            <button className="cta-select" onClick={(e) => { e.stopPropagation(); window.BBSyn?.setSel('synthetic-3-step'); }}>Select</button>
                            <a className="cta-buy" href="#" onClick={(e) => { e.stopPropagation(); }} style={{ display: 'none' } as React.CSSProperties}><span className="cta-lbl-select">Select</span><span className="cta-lbl-buy">Get Funded &rarr;</span></a>
                            <button className="cta-na" disabled style={{ display: 'none', opacity: '0.35', cursor: 'not-allowed' } as React.CSSProperties}>Not Available</button>
                        </div>
                    </div>

                </div>{/* /#cardGrid-synthetic */}

            </div>{/* /#cardsWrap */}

            {/* <div style="width:100%;max-width:900px;margin:32px auto;background-color:#0d1220;border:1px solid #1e2a40;border-radius:10px;padding:20px 24px;display:flex;align-items:flex-start;gap:16px;box-sizing:border-box;">
            <div style="flex-shrink:0;width:36px;height:36px;background-color:#1a2a4a;border-radius:50%;display:flex;align-items:center;justify-content:center;margin-top:2px;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#4a90d9" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
                </svg>
            </div>
            <div style="flex:1;">
                <p style="font-size:13px;font-weight:600;color:#c8d0e0;margin:0 0 8px 0;letter-spacing:0.01em;">Important Information</p>
                <p style="font-size:12px;line-height:1.65;color:#7a8499;margin:0 0 8px 0;">All Instant Accounts operate under continuous performance validation. Eligibility for payouts is contingent on demonstrating consistent trading behavior over multiple trading days.</p>
                <p style="font-size:12px;line-height:1.65;color:#7a8499;margin:0;">Fees are charged for access to a simulated trading environment and evaluation framework. No real capital is allocated and no investment services are provided.</p>
            </div>
        </div> */}

            {/* Comparison Toggle */}
            <div className="bb-comp-toggle-wrap">
                <button className="bb-comp-toggle ot-btn" id="compToggle" onClick={() => { window.BBFunding?.toggleComp(); }}>
                    <span id="compToggleShow">View Full Comparison &#8595;</span>
                    <span id="compToggleHide" style={{ display: 'none' } as React.CSSProperties}>Hide Comparison &#8593;</span>
                </button>
            </div>
      <HomePricingComparison />
        </div>{/* /.bb-pricing__inner */}
    </section>
    </>
  );
}
