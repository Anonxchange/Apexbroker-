import React, { useRef } from 'react';
import { usePageRuntime } from '../hooks/usePageRuntime';

const PAGE_TITLE = "Synthetic – Apexbridge Funded";
const PAGE_BODY_CLASS = "wp-singular page-template page-template-page-synthetic page-template-page-synthetic-php page page-id-1098274 wp-theme-blueberry-excelprop-v3-13 theme-blueberry-excelprop-v3-13 woocommerce-js woocommerce-active elementor-default elementor-kit-339737";

export function SyntheticPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  usePageRuntime({
    title: PAGE_TITLE,
    bodyClass: PAGE_BODY_CLASS,
    containerRef,
  });

  return (
    <div ref={containerRef}>
      <div className="breadcumb-wrapper ot-hero-wrapper synthetic-banner" data-bg-src="/images/img_91fb4006b0b7.webp">
        <div className="container z-index-common">
            <div className="breadcumb-inner">
                <div className="row align-items-center">
                    <div className="col-lg-7">
                        <div className="breadcumb-content">
                            <p className="hero-badge" data-cue="slideInUp" data-delay="10"><span className="bar"><span className="line1"></span><span className="line2"></span></span> Broker-backed by <img src="/images/img_8e7e9bc2d544.svg" alt="Apexbridge" width="65" height="12" /></p>
                            <h1 className="breadcumb-title big-title text-white" data-cue="slideInUp" data-delay="50">Markets that <br /> <span className="text-gradient2">Never Sleep</span></h1>
                            <p className="breadcumb-text" data-cue="slideInUp" data-delay="100">Synthetic indices are <strong>simulated markets that move around the clock</strong>, unaffected by real-world news, holidays, or session close. No gaps. <strong>No slippage from economic releases. Just consistent</strong>, algorithm-driven price action available 24/7.</p>
                            <div className="breadcumb-btns" data-cue="slideInUp" data-delay="150">
                                <a href="/#pricing" className="ot-btn style2">Start Synthetics Indices <svg className="icon-arrow-right ot-icon">
                                        <use href="#icon-arrow-right"></use>
                                    </svg></a>
                                <a target="_blank" href="https://discord.gg/blueberryfunded" className="ot-btn style4" rel="noopener noreferrer"><svg className="icon-discord text-theme2 ot-icon me-1 ms-0">
                                        <use href="#icon-discord"></use>
                                    </svg> Join Discord</a>
                            </div>
                            <div className="hero-feature-wrap" data-cue="slideInUp" data-delay="200">
                                <div className="hero-feature">
                                    <div className="feature-item">
                                        <div className="box-icon"><img src="/images/img_7a40148db792.svg" alt="icon" width="30" height="30" /></div>
                                        <div className="box-content">
                                            <h3 className="box-title">24hrs Trading</h3>
                                            <p className="box-text">No Market Close</p>
                                        </div>
                                    </div>
                                    <div className="feature-item">
                                        <div className="box-icon"><img src="/images/img_7a40148db792.svg" alt="icon" width="30" height="30" /></div>
                                        <div className="box-content">
                                            <h3 className="box-title">No News Impact</h3>
                                            <p className="box-text">Trade without disruption</p>
                                        </div>
                                    </div>
                                    <div className="feature-item">
                                        <div className="box-icon"><img src="/images/img_7a40148db792.svg" alt="icon" width="30" height="30" /></div>
                                        <div className="box-content">
                                            <h3 className="box-title">Consistent Conditions</h3>
                                            <p className="box-text">Algorithm-driven</p>
                                        </div>
                                    </div>
                                    <div className="feature-item">
                                        <div className="box-icon"><img src="/images/img_7a40148db792.svg" alt="icon" width="30" height="30" /></div>
                                        <div className="box-content">
                                            <h3 className="box-title">24hrs Trading</h3>
                                            <p className="box-text">No Market Close</p>
                                        </div>
                                    </div>
                                    <div className="feature-item">
                                        <div className="box-icon"><img src="/images/img_7a40148db792.svg" alt="icon" width="30" height="30" /></div>
                                        <div className="box-content">
                                            <h3 className="box-title">No News Impact</h3>
                                            <p className="box-text">Trade without disruption</p>
                                        </div>
                                    </div>
                                    <div className="feature-item">
                                        <div className="box-icon"><img src="/images/img_7a40148db792.svg" alt="icon" width="30" height="30" /></div>
                                        <div className="box-content">
                                            <h3 className="box-title">Consistent Conditions</h3>
                                            <p className="box-text">Algorithm-driven</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-5">
                        <div className="hero-img" data-cue="zoomIn" data-delay="100">
                            <img loading="lazy" src="/images/img_87e580a0f34e.webp" alt="Synthetic indices" width="620" height="620" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div className="space">
        <div className="container">
            <div className="row gy-40 gx-40 align-items-center">
                <div className="col-lg-6">
                    <div className="syn-panel is-media" data-cue="slideInUp">
                        <div className="lottie-box" style={{ '--lottie-w': '642px', '--lottie-ratio': '1284/1060' } as React.CSSProperties} data-lottie="lottie:candle-img.json"><img loading="lazy" src="/images/img_c47baf6ca8a2.webp" alt="24/7 open: synthetic price action with no news, no gaps, just price action" width="525" height="270" /></div>                    </div>
                </div>
                <div className="col-lg-6">
                    <div className="title-area mb-30" data-cue="slideInUp" data-delay="100">
                        <h2 className="sec-title">Markets that <br /> <span className="text-gradient">Never Sleep</span></h2>
                        <p className="sec-text fs-16 text-title mb-2">Synthetic indices aren't derived from any real stock, currency, or commodity. Instead, they're generated by a random number algorithm designed to mimic real market volatility and behaviour. Because they don't track an actual underlying asset, they're immune to the events that move traditional markets &mdash; no central bank announcements, no earnings reports, no geopolitical shocks.</p>
                        <p className="sec-text fs-16 text-title">That means the price action you see reflects statistical properties set in advance, not sentiment or news flow. For traders, that translates into predictable trading conditions day and night, every day of the week.</p>
                    </div>
                    <div className="mb-0">
                        <a href="/#pricing" className="ot-btn style2">Start challenge <svg className="icon-arrow-right ot-icon">
                                <use href="#icon-arrow-right"></use>
                            </svg></a>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div className="space-bottom">
        <div className="container">
            <div className="row gx-40 gy-40 align-items-center flex-row-reverse">
                <div className="col-lg-6">
                    <div className="syn-panel is-media" data-cue="slideInUp" data-delay="100">
                        <img className="media-video" src="/images/img_d81c045e47c1.webp" width="642" height="530" alt="How synthetic indices work" style={{ maxWidth: '100%', height: 'auto', objectFit: 'cover' } as React.CSSProperties} />                    </div>
                </div>
                <div className="col-lg-6">
                    <div className="title-area mb-30" data-cue="slideInUp" data-delay="100">
                        <h2 className="sec-title">How they <br /> <span className="text-gradient">work together</span></h2>
                        <p className="sec-text fs-16 text-title">Every synthetic index on BBF runs on fixed, published parameters — average volatility, spike frequency, or step size — so the behaviour of each instrument is knowable in advance rather than discovered through trial and error. Some move in continuous small increments. Others carry periodic sharp reversals against a steady trend. Understanding which family fits your strategy is the first step to trading them well.</p>
                    </div>
                    <div className="mb-0">
                        <a href="/#pricing" className="ot-btn style2">Start challenge <svg className="icon-arrow-right ot-icon">
                                <use href="#icon-arrow-right"></use>
                            </svg></a>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div className="space instrument-sec">
        <img loading="lazy" src="/images/img_91429e3acb96.svg" alt="icon" className="instrument-watermark" width="1280" height="240" />
        <div className="container">
            <div className="title-area text-center">
                <h2 className="sec-title text-white" data-cue="slideInUp" data-delay="10">The Instrument <br /> <span className="text-gradient2">Families</span></h2>
                <p className="sec-text fs-md text-white" data-cue="slideInUp" data-delay="100">Each synthetic index family has its own behaviour, giving you flexibility to <br /> choose the market conditions that match your strategy.</p>
            </div>
            <div className="instrument-grid" data-cues="slideInUp" data-group="">
                <div className="instrument-box is-01">
                    <div className="box-icon"><img loading="lazy" src="/images/img_fd66f1912d18.svg" alt="icon" width="32" height="32" /></div>
                    <h3 className="title">Boom Indices</h3>
                    <p className="box-text">A steady downward drift interrupted by sharp, infrequent upward spikes. Each version (Boom 400, 600, 800, 1000, 1200) differs by how often that spike tends to occur.</p>
                    <div className="box-foot">
                        <span className="box-num">01</span>
                        <img loading="lazy" src="/images/img_172221da8f27.svg" alt="icon" width="20" height="20" />
                    </div>
                </div>
                <div className="instrument-box is-02">
                    <div className="box-icon"><img loading="lazy" src="/images/img_b8204190ab51.svg" alt="icon" width="32" height="32" /></div>
                    <h3 className="title">Crash Indices</h3>
                    <p className="box-text">The mirror image of Boom-a steady upward drift punctuated by sharp downward crashes. Same numbering logic. lower numbers mean more frequent crash events.</p>
                    <div className="box-foot">
                        <span className="box-num">02</span>
                        <img loading="lazy" src="/images/img_172221da8f27.svg" alt="icon" width="20" height="20" />
                    </div>
                </div>
                <div className="instrument-box is-03">
                    <div className="box-icon"><img loading="lazy" src="/images/img_713896c39ff0.svg" alt="icon" width="32" height="32" /></div>
                    <h3 className="title">Flip Indices</h3>
                    <p className="box-text">Fixed-size, tick-by-tick moves in either direction at even odds, with no spikes. This gives Flip instruments a contained, range-bound character.</p>
                    <div className="box-foot">
                        <span className="box-num">03</span>
                        <img loading="lazy" src="/images/img_172221da8f27.svg" alt="icon" width="20" height="20" />
                    </div>
                </div>
                <div className="instrument-box is-04">
                    <div className="box-icon"><img loading="lazy" src="/images/img_78cb3a2a00cb.svg" alt="icon" width="32" height="32" /></div>
                    <h3 className="title">FX Vol Indices</h3>
                    <p className="box-text">Continuous, small random price movement calibrated to a target annual volatility (20% through 99%). No fixed step size, no spikes-just tunable volatility.</p>
                    <div className="box-foot">
                        <span className="box-num">04</span>
                        <img loading="lazy" src="/images/img_172221da8f27.svg" alt="icon" width="20" height="20" />
                    </div>
                </div>
                <div className="instrument-box is-05">
                    <div className="box-icon"><img loading="lazy" src="/images/img_9afba2b2c13f.svg" alt="icon" width="32" height="32" /></div>
                    <h3 className="title">Step Indices</h3>
                    <p className="box-text">Similar to Flip, but with smaller, fixed tick sizes for tighter, more granular price movement-suited to traders who want fine-grained, range-bound conditions.</p>
                    <div className="box-foot">
                        <span className="box-num">05</span>
                        <img loading="lazy" src="/images/img_172221da8f27.svg" alt="icon" width="20" height="20" />
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div className="space">
        <div className="container">
            <div className="row gx-40 gy-40 align-items-center">
                <div className="col-lg-6">
                    <div className="syn-panel is-condition" data-cue="slideInUp">
                        <img loading="lazy" src="/images/img_50c4fc04d50d.webp" alt="Trading schedule" width="642" height="530" />
                    </div>
                </div>
                <div className="col-lg-6">
                    <div className="title-area mb-0" data-cue="slideInUp" data-delay="100">
                        <h2 className="sec-title">Trading <br /> <span className="text-gradient">Condition</span></h2>
                        <div className="condition-list">
                            <div className="condition-item">
                                <span className="item-icon"><img loading="lazy" src="/images/img_13f5824d21b8.svg" alt="icon" width="28" height="28" /></span>
                                <p className="item-text">Available 24 hours a day, 7 days a week, with occasional schedule closures</p>
                            </div>
                            <div className="condition-item">
                                <span className="item-icon"><img loading="lazy" src="/images/img_6b5105105a31.svg" alt="icon" width="28" height="28" /></span>
                                <p className="item-text">1:50 leverage (2% margin per position)</p>
                            </div>
                            <div className="condition-item">
                                <span className="item-icon"><img loading="lazy" src="/images/img_789ffc9712f4.svg" alt="icon" width="28" height="28" /></span>
                                <p className="item-text">No commissions</p>
                            </div>
                            <div className="condition-item">
                                <span className="item-icon"><img loading="lazy" src="/images/img_31860e55500f.svg" alt="icon" width="28" height="28" /></span>
                                <p className="item-text">Fixed contract size of 1 across all instruments</p>
                            </div>
                        </div>
                        <div className="mb-0">
                            <a href="/#pricing" className="ot-btn style2">Start challenge <svg className="icon-arrow-right ot-icon">
                                    <use href="#icon-arrow-right"></use>
                                </svg></a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div className="space-bottom">
        <div className="container">
            <div className="row justify-content-center">
                <div className="col-xl-10">
                    <div className="title-area text-center">
                        <h2 className="sec-title" data-cue="slideInUp" data-delay="10">Why Trade Synthetics <br /> <span className="text-gradient">on Apexbridge Funded</span></h2>
                        <p className="sec-text fs-md bigger-content text-title" data-cue="slideInUp" data-delay="50">Real markets close. Synthetic indices don't. That makes them a fit for traders who want to trade outside standard sessions, backtest and execute strategies without news-driven noise, or simply want a consistent, always-available complement to FX and index trading.</p>
                    </div>
                </div>
            </div>
            <div className="row justify-content-center">
                <div className="col-xl-10">
                    <div className="row gx-20 gy-20" data-cues="slideInUp" data-group="syn-card">
                        <div className="col-lg-4 col-md-6">
                            <div className="syn-card">
                                <div className="box-icon"><img loading="lazy" src="/images/img_005fdc0484f6.svg" alt="icon" width="64" height="64" /></div>
                                <h3 className="box-title">Trade Anytime</h3>
                                <p className="box-text">Fit your trading around your schedule</p>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                            <div className="syn-card">
                                <div className="box-icon"><img loading="lazy" src="/images/img_08323c9d7bec.svg" alt="icon" width="64" height="64" /></div>
                                <h3 className="box-title">No news Noise</h3>
                                <p className="box-text">Just focus on your own strategy not the market news</p>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                            <div className="syn-card">
                                <div className="box-icon"><img loading="lazy" src="/images/img_a61bf714d738.svg" alt="icon" width="64" height="64" /></div>
                                <h3 className="box-title">A Consistent Edge</h3>
                                <p className="box-text">Same market condition any time is perfect for tread.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    </div>

    <div className="space-bottom">
        <div className="container">
            <div className="row justify-content-center">
                <div className="col-xl-9">
                    <div className="title-area text-center">
                        <h2 className="sec-title" data-cue="slideInUp" data-delay="10">Challenge Type</h2>
                        <p className="sec-text fs-md text-title" data-cue="slideInUp" data-delay="100">BBF offers six ways to trade synthetic indices, from a free demo to instant funding and 1, 2 or 3-step challenges, so you can pick the route that matches how you want to get funded. Available on MT5 and TradeLocker.</p>
                    </div>
                </div>
            </div>
            <div className="row gx-20 gy-20" data-cues="slideInUp" data-group="syn-card">
                <div className="col-lg-4 col-md-6">
                    <div className="syn-card style2">
                        <div className="box-top">
                            <div className="box-icon"><img loading="lazy" src="/images/img_823aea767fbe.svg" alt="icon" width="64" height="64" /></div>
                            <span className="box-badge">Free</span>
                        </div>
                        <h3 className="box-title">Synthetic Demo</h3>
                        <p className="box-sub">Try it free, no fee</p>
                        <p className="box-text">A free $10K account that runs on the same rules as the Synthetic 2-Step: 10% profit target in Phase 1, 5% in Phase 2, a 4% max daily loss and 10% max total loss. Learn how synthetic indices move before you commit to a paid challenge.</p>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6">
                    <div className="syn-card style2">
                        <div className="box-top">
                            <div className="box-icon"><img loading="lazy" src="/images/img_37ce056dd162.svg" alt="icon" width="64" height="64" /></div>
                            <span className="box-badge">Popular</span>
                        </div>
                        <h3 className="box-title">Instant Funding</h3>
                        <p className="box-sub">Trade live, no evaluation</p>
                        <p className="box-text">Skip the evaluation entirely. Instant Funding gets you into a live funded account immediately, with no profit target and no phased structure to clear first. You’re trading real capital from day one, subject to a 3% max daily loss, 10% max total loss.</p>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6">
                    <div className="syn-card style2">
                        <div className="box-top">
                            <div className="box-icon"><img loading="lazy" src="/images/img_37ce056dd162.svg" alt="icon" width="64" height="64" /></div>
                            <span className="box-badge">New</span>
                        </div>
                        <h3 className="box-title">Instant Core</h3>
                        <p className="box-sub">Instant funding, lower entry</p>
                        <p className="box-text">No evaluation and no profit target, at a lower fee. A 3% max daily loss and a 6% trailing max loss that locks at your starting balance, 1% max risk per trade idea, a 15% consistency rule, a minimum of 5 active days per payout cycle and a 60% profit split.</p>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6">
                    <div className="syn-card style2">
                        <div className="box-top">
                            <div className="box-icon"><img loading="lazy" src="/images/img_9e28493bb47e.svg" alt="icon" width="64" height="64" /></div>
                        </div>
                        <h3 className="box-title">1-Step Challenge</h3>
                        <p className="box-sub">One phase, one pass</p>
                        <p className="box-text">A single evaluation phase: hit an 8% profit target while staying within a 4% max daily loss and 8% max total loss, across a minimum of 5 active trading days. One phase, one pass, funded.</p>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6">
                    <div className="syn-card style2">
                        <div className="box-top">
                            <div className="box-icon"><img loading="lazy" src="/images/img_823aea767fbe.svg" alt="icon" width="64" height="64" /></div>
                        </div>
                        <h3 className="box-title">2-Step Challenge</h3>
                        <p className="box-sub">Prove consistency</p>
                        <p className="box-text">A two-phase evaluation - 10% profit target in Phase 1, 5% in Phase 2 - with the same 4% max daily loss and a slightly wider 10% max total loss. Suited to traders who prefer to demonstrate consistency over two stages rather than one.</p>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6">
                    <div className="syn-card style2">
                        <div className="box-top">
                            <div className="box-icon"><img loading="lazy" src="/images/img_823aea767fbe.svg" alt="icon" width="64" height="64" /></div>
                            <span className="box-badge">New</span>
                        </div>
                        <h3 className="box-title">3-Step Challenge</h3>
                        <p className="box-sub">Lowest entry fee</p>
                        <p className="box-text">Three phases with an 8% profit target in Phase 1 and 5% in Phases 2 and 3, a 4% max daily loss and an 8% static max total loss, across a minimum of 3 trading days. The most affordable way into a funded synthetic account, with an 80% profit split.</p>
                    </div>
                </div>
            </div>
            <div className="sec-btn text-center pt-40 mb-0" data-cue="slideInUp">
                <a href="/#pricing" className="ot-btn style2">View Challenges <svg className="icon-arrow-right ot-icon">
                        <use href="#icon-arrow-right"></use>
                    </svg></a>
            </div>
        </div>
    </div>

    <div className="space-bottom">
        <div className="container">
            <div className="cta-banner" data-bg-src="/images/img_b00e43905c4e.webp" data-cue="slideInUp">
                <div className="title-area mb-30">
                    <h2 className="sec-title text-white">Ready to Trade <br /> Without Limits?</h2>
                    <p className="sec-text fs-md text-white">Consistent markets, Real opportunities 24/7.</p>
                </div>
                <div className="sec-btn mb-0">
                    <a href="/#pricing" className="ot-btn style2">Start Synthetics Indices <svg className="icon-arrow-right ot-icon">
                            <use href="#icon-arrow-right"></use>
                        </svg></a>
                </div>
            </div>
        </div>
    </div>
    </div>
  );
}
