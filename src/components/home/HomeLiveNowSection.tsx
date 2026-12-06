import React from 'react';

export function HomeLiveNowSection() {
  return (
    <>
      <div className="dark-band space-bottom">
        <div className="container">
            <div className="restart-box-wrap">
                <div className="restart-box" data-bg-src="/images/img_de6b1f1d93e5.webp" data-cue="slideInUp">
                    <div className="spotlight">
                        <div className="lottie-box" style={{ '--lottie-w': '1300px', '--lottie-ratio': '2600/760' } as React.CSSProperties} data-lottie="lottie:b-spotlight.json" role="img" aria-label="Spotlight"></div>                    </div>
                    <div className="box-content">
                        <p className="box-tags"><span className="is-new">New Feature</span> <span>Acount Reset Option</span></p>
                        <h2 className="sec-title text-white">Restart from <br /> <span className="text-gradient2">where you left off</span></h2>
                        <div className="reset-list">
                            <span className="reset-item"><i></i> Reset Phase 1</span>
                            <span className="reset-item"><i></i> Reset Phase 2</span>
                            <span className="reset-item"><i></i> Reset Your Funded!</span>
                        </div>
                    </div>
                    <div className="box-side">
                        <div className="btn-group">
                            <a target="_blank" href="https://help.blueberryfunded.com/en/articles/15285827-account-resets" className="ot-btn style2" rel="noopener noreferrer">Reset Your Account <svg className="icon-arrow-right ot-icon">
                                    <use href="#icon-arrow-right"></use>
                                </svg></a>
                            <a target="_blank" href="https://help.blueberryfunded.com/en/articles/15285827-account-resets" className="ot-btn style4" rel="noopener noreferrer">FAQ <svg className="icon-arrow-right ot-icon">
                                    <use href="#icon-arrow-right"></use>
                                </svg></a>
                        </div>
                    </div>
                </div>
            </div>
            <div className="live-now" data-cue="slideInUp">
                <span className="live-label"><span className="ripple-ani"><i></i></span> Live Now</span>
                <div className="live-tabs">
                    {/* <button type="button" class="live-tab ot-btn style4" data-live-tab="banner-diwali">Cyber Monday</button>. */}
                    <button type="button" className="live-tab ot-btn style4 active" data-live-tab="banner-prime">PRIME</button>
                    <button type="button" className="live-tab ot-btn style4" data-live-tab="banner-instant">Synthetics</button>
                </div>
            </div>

            {/* <div class="cta-banner banner-diwali" data-bg-src="/images/img_cbe72059e53d.webp" data-cue="slideInUp">
                <div class="title-area mb-30">
                    <h2 class="sec-title text-white">25% off all Synthetic<br> indices challenges
<!-- <span class="off">For Black Friday</span> --</h2>
                    <p class="sec-text fs-md text-white">Join over 50,000 active traders in the world's first broker-backed prop firm. </p>
                </div>
                <a href="#" class="copy-code">
                    <span class="code">CYB25 <svg class="icon-copy ot-icon">
                            <use href="#icon-copy"></use>
                        </svg></span>
                </a>
            </div> */}

            <div className="cta-banner banner-prime" data-bg-src="/images/img_554852d9714b.webp" data-cue="slideInUp">
                <div className="title-area mb-30">
                    <h2 className="sec-title text-white">Get Prime challenge <br /> for 30% less Enjoy the <br />
                        <span className="off"> freedom of trading</span></h2>
                    <p className="sec-text fs-md text-white">Join over 50,000 active traders in the world's first broker-backed prop firm. </p>
                </div>
                <a href="#" className="copy-code">
                    <span className="code">PRIME30 <svg className="icon-copy ot-icon">
                            <use href="#icon-copy"></use>
                        </svg></span>
                    <span className="go"><svg className="icon-arrow-right ot-icon">
                            <use href="#icon-arrow-right"></use>
                        </svg></span>
                </a>
            </div>
            <div className="cta-banner banner-instant" data-bg-src="/images/img_6dca98026f7b.webp" data-cue="slideInUp">
                <div className="title-area mb-30">
                    <h2 className="sec-title text-white">Trade 24/7 without news interference<br /> Only with Synthetic Indices <br /> <span className="off">20% off instant core </span>
                    </h2>
                    <p className="sec-text fs-md text-white">Join over 50,000 active traders in the world's first broker-backed prop firm.</p>
                </div>
                <a href="#" className="copy-code">
                    <span className="code">NEW20 <svg className="icon-copy ot-icon">
                            <use href="#icon-copy"></use>
                        </svg></span>
                    <span className="go"><svg className="icon-arrow-right ot-icon">
                            <use href="#icon-arrow-right"></use>
                        </svg></span>
                </a>
            </div>
        </div>
    </div>
    </>
  );
}
