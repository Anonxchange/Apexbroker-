import React, { useRef } from 'react';
import { usePageRuntime } from '../hooks/usePageRuntime';

const PAGE_TITLE = "About – Apexbridge Funded";
const PAGE_BODY_CLASS = "wp-singular page-template page-template-page-about page-template-page-about-php page page-id-8266 wp-theme-blueberry-excelprop-v3-13 theme-blueberry-excelprop-v3-13 woocommerce-js woocommerce-active elementor-default elementor-kit-339737 elementor-page elementor-page-8266";

export function AboutPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  usePageRuntime({
    title: PAGE_TITLE,
    bodyClass: PAGE_BODY_CLASS,
    containerRef,
  });

  return (
    <div ref={containerRef}>
      <div className="breadcumb-wrapper" data-bg-src="/images/img_91fb4006b0b7.webp">
        <div className="container z-index-common">
            <div className="breadcumb-inner">
                <div className="breadcumb-content inner-page text-center">
                    <h1 className="breadcumb-title text-white" data-cue="slideInUp" data-delay="10">A broker backed prop <br /> firm: your trading edge</h1>
                    <p className="breadcumb-text mx-auto" data-cue="slideInUp" data-delay="50">Broker backed - No time limit - Leading platforms - Up to $2,000,000 in Sim.</p>
                    <div className="breadcumb-btns" data-cue="slideInUp" data-delay="150">
                        <a href="/#pricing" className="ot-btn style2">Start challenge <svg className="icon-arrow-right ot-icon">
                                <use href="#icon-arrow-right"></use>
                            </svg></a>
                        <a target="_blank" href="https://discord.gg/blueberryfunded" className="ot-btn style4" rel="noopener noreferrer"><svg className="icon-discord ot-icon">
                                <use href="#icon-discord"></use>
                            </svg> Join Discord</a>
                    </div>
                    <div className="hero-feature-wrap" data-cue="slideInUp" data-delay="200">
                        <div className="hero-feature">
                            <div className="feature-item">
                                <div className="box-icon"><img src="/images/img_762da47f13f5.svg" alt="icon" width="30" height="30" /></div>
                                <div className="box-content">
                                    <h3 className="box-title">Lowest spreads</h3>
                                    <p className="box-text">Spreads from 0.0 - Scalp friendly</p>
                                </div>
                            </div>
                            <div className="feature-item">
                                <div className="box-icon"><img src="/images/img_52560e09caae.svg" alt="icon" width="30" height="30" /></div>
                                <div className="box-content">
                                    <h3 className="box-title">24/7 - Synthetic Indices</h3>
                                    <p className="box-text">Trade even when the market's closed</p>
                                </div>
                            </div>
                            <div className="feature-item">
                                <div className="box-icon"><img loading="lazy" src="/images/img_7995ff7644b5.svg" alt="icon" width="30" height="30" /></div>
                                <div className="box-content">
                                    <h3 className="box-title">On-Demand Rewards</h3>
                                    <p className="box-text">With peace of mind</p>
                                </div>
                            </div>
                            <div className="feature-item">
                                <div className="box-icon"><img src="/images/img_762da47f13f5.svg" alt="icon" width="30" height="30" /></div>
                                <div className="box-content">
                                    <h3 className="box-title">Lowest spreads</h3>
                                    <p className="box-text">Spreads from 0.0 - Scalp friendly</p>
                                </div>
                            </div>
                            <div className="feature-item">
                                <div className="box-icon"><img src="/images/img_52560e09caae.svg" alt="icon" width="30" height="30" /></div>
                                <div className="box-content">
                                    <h3 className="box-title">24/7 - Synthetic Indices</h3>
                                    <p className="box-text">Trade even when the market's closed</p>
                                </div>
                            </div>
                            <div className="feature-item">
                                <div className="box-icon"><img loading="lazy" src="/images/img_7995ff7644b5.svg" alt="icon" width="30" height="30" /></div>
                                <div className="box-content">
                                    <h3 className="box-title">On-Demand Rewards</h3>
                                    <p className="box-text">With peace of mind</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div className="about-slider">
        <div className="about-track">
            <div className="space">
                <div className="container">
                    <div className="about-block">
                        <div className="row">
                            <div className="col-lg-5">
                                <p className="block-label"><span className="dot"></span> About</p>
                            </div>
                            <div className="col-lg-7">
                                <div className="block-head">
                                    <p className="block-eyebrow">Built on Experience. <br /> <strong>Backed by Trust.</strong></p>
                                    <p className="block-count">01/<span>02</span></p>
                                </div>
                                <h2 className="h3 block-title"><span className="text-theme">Apexbridge Funded is a prop firm backed by</span> globally recognized broker Apexbridge Markets.</h2>
                                <p className="block-text">At Apexbridge Funded we aim to take on the prop trading space by providing sustainable trading challenges that empowers traders with top tier customer service, industry leading technology, and efficient payouts. We bring over 20 years of combined brokerage and prop firm experience between our team to ensure that we deliver the best experience and trading conditions to our clients and help create a long term environment for traders to participate in prop trading.</p>
                                <div className="block-divider"></div>
                            </div>
                        </div>
                        <div className="row align-items-center gy-3 block-foot">
                            <div className="col-lg-5">
                                <div className="users-meta">
                                    <img loading="lazy" src="/images/img_e1b222605be7.webp" alt="users" width="107" height="43" />
                                    <span className="text">2M+ Users</span>
                                </div>
                            </div>
                            <div className="col-lg-7">
                                <div className="">
                                    <a href="/#pricing" className="ot-btn style2">Start challenge <svg className="icon-arrow-right ot-icon">
                                            <use href="#icon-arrow-right"></use>
                                        </svg></a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="space">
                <div className="container">
                    <div className="about-block">
                        <div className="row">
                            <div className="col-lg-5">
                                <p className="block-label"><span className="dot"></span> Impact</p>
                            </div>
                            <div className="col-lg-7">
                                <div className="block-head">
                                    <p className="block-eyebrow">Built on Experience. <br /> <strong>Backed by Trust.</strong></p>
                                    <p className="block-count">02/<span>02</span></p>
                                </div>
                                <h2 className="h3 block-title pe-xl-4">Our wide global reach and strong impact touch many communities, <span className="text-theme">building ties and sparking good change.</span></h2>
                                <div className="impact-stats">
                                    <div className="stat-item">
                                        <div className="box-number">9+</div>
                                        <p className="box-text">Years of Brand History</p>
                                    </div>
                                    <div className="stat-item">
                                        <div className="box-number">3+</div>
                                        <p className="box-text">Global Office Locations</p>
                                    </div>
                                    <div className="stat-item">
                                        <div className="box-number">50K+</div>
                                        <p className="box-text">Global Traders</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="row align-items-center gy-3 block-foot">
                            <div className="col-lg-5">
                                <div className="users-meta">
                                    <img loading="lazy" src="/images/img_e1b222605be7.webp" alt="users" width="107" height="43" />
                                    <span className="text">2M+ Users</span>
                                </div>
                            </div>
                            <div className="col-lg-7">
                                <div className="">
                                    <a href="/#pricing" className="ot-btn style2">Start challenge <svg className="icon-arrow-right ot-icon">
                                            <use href="#icon-arrow-right"></use>
                                        </svg></a>
                                </div>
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
                <div className="col-xl-10">
                    <h2 className="sec-title text-center" data-cue="slideInUp" data-delay="10">The People behind <br /> <span className="text-gradient">what we Create</span></h2>
                    <div className="about-video" data-cue="slideInUp" data-delay="200">
                        <img loading="lazy" src="/images/img_13a733178a30.webp" alt="about video" width="1078" height="565" />
                        <div className="dots">
                            <span className="video-dot video-dot-left"></span>
                            <span className="video-dot video-dot-right"></span>
                            <span className="video-dot video-dot-left"></span>
                            <span className="video-dot video-dot-right"></span>
                        </div>
                        <a href="#" className="play-btn play-yt-vdo" data-id="#aboutVideo"><i className="play-icon"></i></a>
                        <iframe video-id="aboutVideo" src="https://www.youtube.com/embed/EwtudTZDR9U?si=FA9X1T4u2jHlLeBG&amp;controls=0&amp;rel=0&amp;iv_load_policy=3&amp;fs=0&amp;disablekb=1&amp;modestbranding=1&amp;playsinline=1" title="YouTube video player" frameBorder={0} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen>
                        </iframe>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div className="space-bottom">
        <div className="container">
            <div className="row justify-content-center">
                <div className="col-xl-10">
                    <div className="row gx-20 gy-20">
                        <div className="col-lg-7">
                            <div className="globe-card" data-cue="slideInUp">
                                <div className="title-area mb-30">
                                    <h2 className="sec-title">Global <br /> <span className="text-theme">Presence</span></h2>
                                    <p className="sec-text">Expanding Globally Across Continents and Cultures</p>
                                </div>
                                <a href="/#pricing" className="ot-btn style2">Start challenge <svg className="icon-arrow-right ot-icon">
                                        <use href="#icon-arrow-right"></use>
                                    </svg></a>
                                <div className="globe-visual">
                                    <img loading="lazy" src="/images/img_6e8e9528668a.webp" alt="globe" className="globe-img" width="650" height="650" />
                                    <div className="globe-pin pin-au">
                                        <span className="pin-label"><svg className="icon-flag ot-icon">
                                                <use href="#icon-flag"></use>
                                            </svg> Australia</span>
                                        <span className="pin-dot"></span>
                                    </div>
                                    <div className="globe-pin pin-it">
                                        <span className="pin-label"><svg className="icon-flag ot-icon">
                                                <use href="#icon-flag"></use>
                                            </svg> Italy</span>
                                        <span className="pin-dot"></span>
                                    </div>
                                    <div className="globe-pin pin-lk">
                                        <span className="pin-label"><svg className="icon-flag ot-icon">
                                                <use href="#icon-flag"></use>
                                            </svg> Sri Lanka</span>
                                        <span className="pin-dot"></span>
                                    </div>
                                    <div className="globe-pin pin-ph">
                                        <span className="pin-label"><svg className="icon-flag ot-icon">
                                                <use href="#icon-flag"></use>
                                            </svg> Philippines</span>
                                        <span className="pin-dot"></span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-5">
                            <div className="infra-card" data-cue="slideInUp" data-delay="100">
                                <div className="infra-shape">
                                    <svg width="400" height="400" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                        <path d="M192.915 343.225C195.258 343.338 197.62 343.396 200 343.396V400C196.708 400 193.435 399.918 190.183 399.76L192.915 343.225ZM209.815 399.76C206.563 399.918 203.291 400 200 400V343.396C202.38 343.396 204.742 343.338 207.085 343.225L209.815 399.76ZM165.1 339.133C169.607 340.258 174.204 341.172 178.88 341.86L174.76 369.857L174.762 369.859L170.642 397.855C164.116 396.895 157.693 395.621 151.387 394.047L165.1 339.133ZM248.611 394.047C242.305 395.621 235.882 396.895 229.356 397.855L225.238 369.859L221.12 341.86C225.796 341.172 230.393 340.258 234.9 339.133L248.611 394.047ZM138.705 329.688C142.921 331.685 147.248 333.482 151.673 335.066L142.136 361.71L142.138 361.711L132.601 388.355C126.41 386.14 120.362 383.627 114.472 380.835L138.705 329.688ZM285.527 380.835C279.636 383.626 273.588 386.14 267.398 388.355L257.862 361.711L248.327 335.066C252.752 333.482 257.079 331.685 261.295 329.688L285.527 380.835ZM114.61 315.214C118.376 318.012 122.281 320.628 126.312 323.049L111.737 347.31L111.739 347.312L97.1661 371.569C91.5437 368.192 86.101 364.547 80.8557 360.65L114.61 315.214ZM319.142 360.65C313.897 364.547 308.455 368.192 302.832 371.569L288.261 347.312L273.688 323.049C277.719 320.628 281.624 318.012 285.39 315.214L319.142 360.65ZM93.7371 296.287C96.8978 299.772 100.228 303.102 103.713 306.263L65.6876 348.191C60.8382 343.793 56.2055 339.16 51.8076 334.311L93.7371 296.287ZM348.191 334.311C343.793 339.16 339.16 343.793 334.311 348.191L315.299 327.228L296.287 306.263C299.772 303.102 303.102 299.772 306.263 296.287L348.191 334.311ZM76.9513 273.688C79.3724 277.719 81.9881 281.624 84.7859 285.39L62.0633 302.266L62.0652 302.268L39.3481 319.142C35.4516 313.897 31.8061 308.454 28.429 302.832L76.9513 273.688ZM347.31 288.261L371.569 302.832C368.192 308.455 364.547 313.897 360.65 319.142L337.935 302.268L315.214 285.39C318.012 281.624 320.628 277.719 323.049 273.688L347.31 288.261ZM64.934 248.327C66.5175 252.752 68.3149 257.079 70.3125 261.295L19.4539 285.39L19.1627 285.527C16.3717 279.636 13.8584 273.588 11.6432 267.398L64.934 248.327ZM361.71 257.862L388.355 267.398C386.14 273.588 383.626 279.636 380.835 285.527L380.546 285.39L329.688 261.295C331.685 257.079 333.482 252.752 335.066 248.327L361.71 257.862ZM58.1405 221.12C58.8283 225.796 59.7419 230.393 60.8675 234.9L5.9515 248.611C4.37708 242.306 3.10286 235.882 2.14291 229.356L58.1405 221.12ZM369.857 225.238L397.855 229.356C396.895 235.882 395.621 242.305 394.047 248.611L339.133 234.9C340.258 230.393 341.172 225.796 341.86 221.12L369.857 225.238ZM0 200C0 196.708 0.0804739 193.435 0.237692 190.183L28.5064 191.548L56.7751 192.915C56.6619 195.258 56.6038 197.62 56.6038 200C56.6038 202.38 56.6619 204.742 56.7751 207.085L0.237692 209.815C0.0805328 206.563 0 203.291 0 200ZM400 200C400 203.291 399.918 206.563 399.76 209.815L371.494 208.452L343.225 207.085C343.338 204.742 343.396 202.38 343.396 200C343.396 197.62 343.338 195.258 343.225 192.915L399.76 190.183C399.918 193.435 400 196.708 400 200ZM60.8675 165.1C59.7419 169.607 58.8283 174.204 58.1405 178.88L30.1408 174.76L2.14291 170.642C3.10292 164.116 4.37703 157.693 5.9515 151.387L60.8675 165.1ZM394.047 151.387C395.621 157.693 396.895 164.116 397.855 170.642L369.859 174.762L369.857 174.76L341.86 178.88C341.172 174.204 340.258 169.607 339.133 165.1L394.047 151.387ZM70.3125 138.705C68.3149 142.921 66.5175 147.248 64.934 151.673L38.2886 142.136L11.6432 132.601C13.8584 126.411 16.3717 120.362 19.1627 114.472L70.3125 138.705ZM380.835 114.472C383.627 120.362 386.14 126.41 388.355 132.601L361.711 142.138L361.71 142.136L335.066 151.673C333.482 147.248 331.685 142.921 329.688 138.705L380.835 114.472ZM84.7859 114.61C81.9881 118.376 79.3724 122.281 76.9513 126.312L28.429 97.1661C31.8062 91.5437 35.4516 86.101 39.3481 80.8557L84.7859 114.61ZM360.65 80.8557C364.547 86.101 368.192 91.5437 371.569 97.1661L323.049 126.312C320.628 122.281 318.012 118.376 315.214 114.61L360.65 80.8557ZM103.713 93.7371C100.228 96.8978 96.8978 100.228 93.7371 103.713L51.8076 65.6876C56.2055 60.8382 60.8382 56.2055 65.6876 51.8076L103.713 93.7371ZM334.311 51.8076C339.16 56.2055 343.793 60.8382 348.191 65.6876L327.228 84.7011L327.226 84.6993L306.263 103.713C303.102 100.228 299.772 96.8978 296.287 93.7371L334.311 51.8076ZM126.312 76.9513C122.281 79.3724 118.376 81.9881 114.61 84.7859L80.8557 39.3481C86.101 35.4516 91.5437 31.8062 97.1661 28.429L126.312 76.9513ZM302.832 28.429C308.454 31.8061 313.897 35.4516 319.142 39.3481L285.39 84.7859C281.624 81.9881 277.719 79.3724 273.688 76.9513L302.832 28.429ZM151.673 64.934C147.248 66.5175 142.921 68.3149 138.705 70.3125L114.472 19.1627C120.362 16.3717 126.411 13.8584 132.601 11.6432L151.673 64.934ZM267.398 11.6432C273.588 13.8584 279.636 16.3717 285.527 19.1627L261.295 70.3125C257.079 68.3149 252.752 66.5175 248.327 64.934L267.398 11.6432ZM178.88 58.1405C174.204 58.8283 169.607 59.7419 165.1 60.8675L151.387 5.9515C157.693 4.37703 164.116 3.10292 170.642 2.14291L178.88 58.1405ZM229.356 2.14291C235.882 3.10286 242.306 4.37708 248.611 5.9515L234.9 60.8675C230.393 59.7419 225.796 58.8283 221.12 58.1405L229.356 2.14291ZM200 0C203.291 0 206.563 0.0805328 209.815 0.237692L208.452 28.5064L208.45 28.5046L207.085 56.7751C204.742 56.6619 202.38 56.6038 200 56.6038C197.62 56.6038 195.258 56.6619 192.915 56.7751L190.183 0.237692C193.435 0.0804739 196.708 0 200 0Z" fill="url(#paint0_linear_121_1660)" fillOpacity="0.2" />
                                        <defs>
                                            <linearGradient id="paint0_linear_121_1660" x1="200" y1="0" x2="200" y2="399.999" gradientUnits="userSpaceOnUse">
                                                <stop stopColor="#e3f9ff" />
                                                <stop offset="1" stopColor="white" />
                                            </linearGradient>
                                        </defs>
                                    </svg>
                                </div>
                                <img loading="lazy" src="/images/img_f4b00f9f83c7.webp" alt="" className="infra-logo" width="187" height="143" />
                                <h2 className="h3 title">In house trading <br /> infrastructure</h2>
                                <p className="box-text">At Apexbridge Funded we aim to take on the prop trading space by providing sustainable trading challenges that empowers traders with top tier customer service, industry leading technology, and efficient payouts. We bring over 20 years of combined brokerage and prop firm experience between our team to ensure that we deliver the best experience and trading conditions to our clients and help create a long term environment for traders to participate in prop trading.</p>
                                <div className="platform-list">
                                    <div className="platform-item is-1">
                                        <img loading="lazy" src="/images/img_4ec17c74fb08.svg" alt="MetaTrader5" width="30" height="30" /> MetaTrader5
                                    </div>
                                    <div className="platform-item is-2">
                                        <img loading="lazy" src="/images/img_b7cb53feda96.svg" alt="Apexbridge Markets" width="30" height="30" /> Apexbridge Markets
                                    </div>
                                    <div className="platform-item is-3">
                                        <img loading="lazy" src="/images/img_995fc155b3d0.svg" alt="TradeLocker" width="30" height="30" /> TradeLocker
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div className="space-bottom">
        <div className="container">
            <div className="cta-banner banner-prime" data-bg-src="/images/img_554852d9714b.webp" data-cue="slideInUp">
                <div className="title-area mb-30">
                    <h2 className="sec-title text-white">Get Prime challenge for 30% less<br />
                        <span className="off"> Enjoy the freedom of trading</span></h2>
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
        </div>
    </div>
    </div>
  );
}
