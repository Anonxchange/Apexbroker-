import React, { useRef } from 'react';
import { usePageRuntime } from '../hooks/usePageRuntime';

const PAGE_TITLE = "Affiliate – Apexbridge Funded";
const PAGE_BODY_CLASS = "wp-singular page-template page-template-page-affiliate page-template-page-affiliate-php page page-id-8278 wp-theme-blueberry-excelprop-v3-13 theme-blueberry-excelprop-v3-13 woocommerce-js woocommerce-active elementor-default elementor-kit-339737 elementor-page elementor-page-8278";

export function AffiliatePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  usePageRuntime({
    title: PAGE_TITLE,
    bodyClass: PAGE_BODY_CLASS,
    containerRef,
  });

  return (
    <div ref={containerRef}>
      <div className="breadcumb-wrapper overflow-hidden" data-bg-src="/images/img_91fb4006b0b7.webp">
        <div className="container z-index-common">
            <div className="breadcumb-inner">
                <div className="breadcumb-content inner-page text-center">
                    <h1 className="breadcumb-title text-white" data-cue="slideInUp" data-delay="10">Turn your marketing <br /> skills into wealth</h1>
                    <p className="breadcumb-text mx-auto" data-cue="slideInUp" data-delay="50">Earn up to 20% commissions while unlocking exclusive perks like funded challenges, discount codes, and giveaways to elevate your trading journey!</p>
                    <div className="breadcumb-btns" data-cue="slideInUp" data-delay="150">
                        <a target="_blank" href="https://affiliates.blueberryfunded.com/new-signup" className="ot-btn style2" rel="noopener noreferrer">Join Affiliate <svg className="icon-arrow-right ot-icon">
                                <use href="#icon-arrow-right"></use>
                            </svg></a>
                        <a target="_blank" href="https://affiliates.blueberryfunded.com/new-login" className="ot-btn style4" rel="noopener noreferrer">Affiliate Login</a>
                    </div>
                </div>
            </div>
        </div>
        <div className="aff-text-slider" data-cue="slideInUp" data-delay="200">
            <div className="aff-text-track ticker-ani" id="aff-text-track">
                <div className="aff-text">
                    <img src="/images/img_68dc27c19f0d.svg" alt="icon" width="30" height="30" />
                    <span className="text">Over 5000 affiliate giveaway accounts issued</span>
                </div>
                <div className="aff-text">
                    <img src="/images/img_e480704dc734.svg" alt="icon" width="30" height="30" />
                    <span className="text">Partnered Trading Contests</span>
                </div>
                <div className="aff-text">
                    <img loading="lazy" src="/images/img_e7fd80cac316.svg" alt="icon" width="30" height="30" />
                    <span className="text">Over $1million commissions paid out</span>
                </div>
                <div className="aff-text">
                    <img loading="lazy" src="/images/img_19b7d5d3ebd8.svg" alt="icon" width="30" height="30" />
                    <span className="text">Personalized Discount Codes</span>
                </div>
                <div className="aff-text">
                    <img loading="lazy" src="/images/img_88733c578c2e.svg" alt="icon" width="30" height="30" />
                    <span className="text">Content Partnerships</span>
                </div>
                <div className="aff-text">
                    <img src="/images/img_68dc27c19f0d.svg" alt="icon" width="30" height="30" />
                    <span className="text">Over 5000 affiliate giveaway accounts issued</span>
                </div>
                <div className="aff-text">
                    <img src="/images/img_e480704dc734.svg" alt="icon" width="30" height="30" />
                    <span className="text">Partnered Trading Contests</span>
                </div>
                <div className="aff-text">
                    <img loading="lazy" src="/images/img_e7fd80cac316.svg" alt="icon" width="30" height="30" />
                    <span className="text">Over $1million commissions paid out</span>
                </div>
                <div className="aff-text">
                    <img loading="lazy" src="/images/img_19b7d5d3ebd8.svg" alt="icon" width="30" height="30" />
                    <span className="text">Personalized Discount Codes</span>
                </div>
                <div className="aff-text">
                    <img loading="lazy" src="/images/img_88733c578c2e.svg" alt="icon" width="30" height="30" />
                    <span className="text">Content Partnerships</span>
                </div>
            </div>
        </div>
    </div>

    <div className="space-top">
        <div className="container">
            <h2 className="h1 sec-title" data-cue="slideInUp" data-delay="10">Apexbridge Funded <br /> <span className="text-gradient">Affiliate Tiers</span></h2>
            <div className="row gy-3 gx-3 row-cols-1 row-cols-sm-2 row-cols-lg-3 row-cols-xl-5 justify-content-center" data-cues="slideInUp" data-group="tier-box">
                <div className="col">
                    <div className="tier-box">
                        <div className="box-header">
                            <div className="box-icon">
                                <img loading="lazy" src="/images/img_1397c1d9777a.svg" alt="icon" width="32" height="32" />
                            </div>
                            <h3 className="box-title">Speed</h3>
                        </div>
                        <div className="box-number">
                            <span className="text">0-25 Referrals</span>
                            <svg className="icon-chevron-down ot-icon" aria-hidden="true">
                                <use href="#icon-chevron-down"></use>
                            </svg>
                        </div>
                        <div className="box-body">
                            <div className="checklist">
                                <ul>
                                    <li><i></i><span className="text"><span className="label">Commission</span> <span className="value">12.5%</span></span></li>
                                    <li><i></i><span className="text"><span className="label">Recurring Commissions</span> <span className="value">10%</span></span></li>
                                    <li><i></i><span className="text"><span className="label">Rewards</span> <span className="value">Need to Scale Up!</span></span></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col">
                    <div className="tier-box">
                        <div className="box-header">
                            <div className="box-icon">
                                <img loading="lazy" src="/images/img_2bb533c4d7dc.svg" alt="icon" width="32" height="32" />
                            </div>
                            <h3 className="box-title">Accelerator</h3>
                        </div>
                        <div className="box-number">
                            <span className="text">26-75 Referrals</span>
                            <svg className="icon-chevron-down ot-icon" aria-hidden="true">
                                <use href="#icon-chevron-down"></use>
                            </svg>
                        </div>
                        <div className="box-body">
                            <div className="checklist">
                                <ul>
                                    <li><i></i><span className="text"><span className="label">Commission</span> <span className="value">15%</span></span></li>
                                    <li><i></i><span className="text"><span className="label">Recurring Commissions</span> <span className="value">10%</span></span></li>
                                    <li><i></i><span className="text"><span className="label">Rewards</span></span></li>
                                </ul>
                            </div>
                            <div className="dot-list">
                                <ul>
                                    <li>1× 10k 2-Step <br /> Challenge Account</li>
                                    <li>3× 5k Giveaway for the <br /> partner’s community</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col">
                    <div className="tier-box">
                        <div className="box-header">
                            <div className="box-icon">
                                <img loading="lazy" src="/images/img_46badf24a218.svg" alt="icon" width="32" height="32" />
                            </div>
                            <h3 className="box-title">Titan</h3>
                        </div>
                        <div className="box-number">
                            <span className="text">76-150 Referrals</span>
                            <svg className="icon-chevron-down ot-icon" aria-hidden="true">
                                <use href="#icon-chevron-down"></use>
                            </svg>
                        </div>
                        <div className="box-body">
                            <div className="checklist">
                                <ul>
                                    <li><i></i><span className="text"><span className="label">Commission</span> <span className="value">17.5%</span></span></li>
                                    <li><i></i><span className="text"><span className="label">Recurring Commissions</span> <span className="value">10%</span></span></li>
                                    <li><i></i><span className="text"><span className="label">Rewards</span></span></li>
                                </ul>
                            </div>
                            <div className="dot-list">
                                <ul>
                                    <li>1× 25k 2-Step <br /> Challenge Account</li>
                                    <li>Dedicated 15% <br /> Discount Code</li>
                                    <li>5× 5k Giveaway for the <br /> partner’s community</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                {/* <div class="col">
                    <div class="tier-box">
                        <div class="box-header">
                            <div class="box-icon">
                                <img loading="lazy" src="/images/img_4461b5523867.svg" alt="icon" width="32" height="32">
                            </div>
                            <h3 class="box-title">Legend</h3>
                        </div>
                        <div class="box-number">
                            <span class="text">151-225 Referrals</span>
                            <svg class="icon-chevron-down ot-icon" aria-hidden="true">
                                <use href="#icon-chevron-down"></use>
                            </svg>
                        </div>
                        <div class="box-body">
                            <div class="checklist">
                                <ul>
                                    <li><i></i><span class="text"><span class="label">Commission</span> <span class="value">20%</span></span></li>
                                    <li><i></i><span class="text"><span class="label">Recurring Commissions</span> <span class="value">10%</span></span></li>
                                    <li><i></i><span class="text"><span class="label">Rewards</span></span></li>
                                </ul>
                            </div>
                            <div class="dot-list">
                                <ul>
                                    <li>Dedicated 15% <br> Discount Code</li>
                                    <li>1× 50k 2-Step <br> Challenge Account</li>
                                    <li>3× 10k Giveaway for the <br> partner’s community</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div> 
                <div class="col">
                    <div class="tier-box">
                        <div class="box-header">
                            <div class="box-icon">
                                <img loading="lazy" src="/images/img_f746cf003b2e.svg" alt="icon" width="32" height="32">
                            </div>
                            <h3 class="box-title">Icon</h3>
                        </div>
                        <div class="box-number">
                            <span class="text">226+ Referrals</span>
                            <svg class="icon-chevron-down ot-icon" aria-hidden="true">
                                <use href="#icon-chevron-down"></use>
                            </svg>
                        </div>
                        <div class="box-body">
                            <div class="checklist">
                                <ul>
                                    <li><i></i><span class="text"><span class="label">Commission</span> <span class="value">20%</span></span></li>
                                    <li><i></i><span class="text"><span class="label">Recurring Commissions</span> <span class="value">10%</span></span></li>
                                    <li><i></i><span class="text"><span class="label">Rewards</span></span></li>
                                </ul>
                            </div>
                            <div class="dot-list">
                                <ul>
                                    <li>Dedicated 15% <br> Discount Code</li>
                                    <li>1× 100k 2-Step <br> Challenge Account</li>
                                    <li>5× 10k Giveaway for <br> the partner’s community</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div> */}
            </div>
        </div>
    </div>

    <div className="space step-box-sec">
        <div className="container">
            <div className="step-area">
                <div className="title-area text-center">
                    <h2 className="sec-title" data-cue="slideInUp" data-delay="10">How to <br /> <span className="text-gradient">Become part of us</span></h2>
                    <p className="sec-text" data-cue="slideInUp" data-delay="100">A simple process designed to get you started.</p>
                    <div className="sec-btn pt-10 mb-0" data-cue="slideInUp" data-delay="200">
                        <a href="https://affiliates.blueberryfunded.com/new-signup" target="_blank" className="ot-btn style2" rel="noopener noreferrer">Join Affiliate <svg className="icon-arrow-right ot-icon">
                                <use href="#icon-arrow-right"></use>
                            </svg></a>
                    </div>
                </div>
                <div className="step-box-wrap">
                    <div className="step-box">
                        <div className="box-content">
                            <h3 className="box-title">Create Account</h3>
                            <p className="box-text">Join over 50,000 active traders in the world’s first broker-backed prop firm.</p>
                        </div>
                        <div className="box-icon">
                            <img loading="lazy" src="/images/img_a6cd03de2c83.svg" alt="icon" width="30" height="30" />
                        </div>
                    </div>
                    <div className="step-box style-bottom">
                        <div className="box-content">
                            <h3 className="box-title">Create your <br /> Affiliate Account</h3>
                            <p className="box-text">Join over 50,000 active traders in the world’s first broker-backed prop firm.</p>
                        </div>
                        <div className="box-icon">
                            <img loading="lazy" src="/images/img_e4bb91f7c8c8.svg" alt="icon" width="30" height="30" />
                        </div>
                    </div>
                    <div className="step-box">
                        <div className="box-content">
                            <h3 className="box-title">Use the referral link <br /> and start referring</h3>
                            <p className="box-text">Join over 50,000 active traders in the world’s first broker-backed prop firm.</p>
                        </div>
                        <div className="box-icon">
                            <img loading="lazy" src="/images/img_17f0345ef386.svg" alt="icon" width="30" height="30" />
                        </div>
                    </div>
                    <img loading="lazy" src="/images/img_b39373c2c7a4.webp" alt="" className="step-line" width="1300" height="190" />
                </div>
            </div>
        </div>
    </div>

    <div className="benefits-area">
        <div className="container">
            <h2 className="text-center sec-title text-white" data-cue="slideInUp" data-delay="10">Apexbridge Funded <br /> <span className="text-gradient2">Affiliate Benefits</span></h2>
            <div className="benefits-wrap">
                <div className="row gx-3 gy-3">
                    <div className="col-md-6" data-cues="slideInUp" data-group="benefits-box">
                        <div className="benefits-box box-img-full">
                            <h3 className="title"><span className="text-theme">Earn top commissions</span> <br /> and grow your sales.</h3>
                            <div className="box-img">
                                <img className="media-video" src="/images/img_a31fc3a22e01.webp" width="532" height="480" alt="Earn top commissions and grow your sales" style={{ maxWidth: '100%', height: 'auto', objectFit: 'cover' } as React.CSSProperties} />                            </div>
                        </div>
                        <div className="benefits-box box-img-md">
                            <h3 className="title"><span className="text-theme">Receive up to 100k</span> <br /> challenge accounts.</h3>
                            <div className="box-img">
                                <div className="lottie-box" style={{ '--lottie-w': '532px', '--lottie-ratio': '1064/604' } as React.CSSProperties} data-lottie="lottie:aff_benefit_2.json"><img loading="lazy" src="/images/img_0a602e2b63a6.webp" alt="Receive up to 100k challenge accounts" width="532" height="302" /></div>                            </div>
                        </div>
                        <div className="benefits-box box-img-md">
                            <h3 className="title">Get 365 days of <br /> <span className="text-theme">tracking cookies.</span></h3>
                            <div className="box-img">
                                <div className="lottie-box" style={{ '--lottie-w': '532px', '--lottie-ratio': '1064/604' } as React.CSSProperties} data-lottie="lottie:aff_benefit_3.json"><img loading="lazy" src="/images/img_0d5e2b8f46e4.webp" alt="Get 365 days of tracking cookies" width="532" height="302" /></div>                            </div>
                        </div>
                    </div>
                    <div className="col-md-6" data-cues="slideInUp" data-group="benefits-box">
                        <div className="benefits-box box-img-sm">
                            <h3 className="title">Earn commissions <span className="text-theme"><br /> on repeat purchases.</span></h3>
                            <div className="box-img">
                                <img className="media-video" src="/images/img_1920c178fb8a.webp" width="531" height="302" alt="Earn commissions on repeat purchases" style={{ maxWidth: '100%', height: 'auto', objectFit: 'cover' } as React.CSSProperties} />                            </div>
                        </div>
                        <div className="benefits-box box-img-full">
                            <h3 className="title">Receive up to 50k <br /> giveaway <span className="text-theme"> accounts <br /> monthly.</span></h3>
                            <div className="box-img">
                                <img className="media-video" src="/images/img_727e7dd50967.webp" width="531" height="332" alt="Receive up to 50k giveaway accounts monthly" style={{ maxWidth: '100%', height: 'auto', objectFit: 'cover' } as React.CSSProperties} />                            </div>
                        </div>
                        <div className="benefits-box box-img-lg">
                            <h3 className="title">Access insights <br /> through <span className="text-theme">our affiliate <br /> dashboard.</span></h3>
                            <div className="box-img">
                                <div className="lottie-box" style={{ '--lottie-w': '531px', '--lottie-ratio': '1062/900' } as React.CSSProperties} data-lottie="lottie:aff_benefit_6.json"><img loading="lazy" src="/images/img_07689ebd8c1b.webp" alt="Access insights through our affiliate dashboard" width="532" height="450" /></div>                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    </div>
  );
}
