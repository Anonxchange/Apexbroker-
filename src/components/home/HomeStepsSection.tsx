import React from 'react';

export function HomeStepsSection() {
  return (
    <>
      <div className="steps-sec space">
        <div className="container">
            <div className="title-area text-center">
                <h2 className="sec-title" data-cue="slideInUp" data-delay="10">Trade Smarter <br /> <span className="fw-semibold text-gradient">In Three Steps</span></h2>
                <p className="sec-text" data-cue="slideInUp" data-delay="100">Choose your challenge, review every requirement carefully.</p>
                <div className="sec-btn pt-10 mb-0" data-cue="slideInUp" data-delay="200">
                    <a href="#pricing" className="ot-btn style2">Start challenge <svg className="icon-arrow-right ot-icon">
                            <use href="#icon-arrow-right"></use>
                        </svg></a>
                </div>
            </div>
            <div className="steps-stage">
                <div className="step-card is-1">
                    <div className="top">
                        <span className="step-badge">STEP 1</span>
                        <h3 className="title">Apply</h3>
                    </div>
                    <div className="step-icon"><img loading="lazy" src="/images/img_612a0ab7eb8a.webp" alt="" width="306" height="204" /></div>
                    <div className="step-body">
                        <p className="step-text">Select the volatility you feel comfortable with, and start your trading!</p>
                        <span className="step-dots"><i></i><i></i><i></i></span>
                    </div>
                </div>
                <div className="step-card is-2">
                    <div className="top">
                        <span className="step-badge">STEP 2</span>
                        <h3 className="title">Verify</h3>
                    </div>
                    <div className="step-icon"><img loading="lazy" src="/images/img_4465a4d23cad.webp" alt="" width="248" height="199" /></div>
                    <div className="step-body">
                        <p className="step-text">Successfully complete the evaluation by showcasing consistency and effective risk management.</p>
                        <span className="step-dots"><i></i><i></i><i></i></span>
                    </div>
                </div>
                <div className="step-card is-3">
                    <div className="top">
                        <span className="step-badge">STEP 3</span>
                        <h3 className="title">Trade</h3>
                    </div>
                    <div className="step-icon"><img loading="lazy" src="/images/img_77051fa2f608.webp" alt="" width="145" height="192" /></div>
                    <div className="step-body">
                        <p className="step-text">Sign your trader contract and complete the KYC process to become a Apexbridge Funded trader to start trading towards your performance fee!</p>
                        <span className="step-dots"><i></i><i></i><i></i></span>
                    </div>
                </div>
                <div className="steps-intro">
                    <span className="intro-badge">BLUEBERRY</span>
                    <h3 className="intro-title">#3 <br /> Steps</h3>
                    <span className="intro-dot"></span>
                </div>
            </div>
        </div>
    </div>
    </>
  );
}
