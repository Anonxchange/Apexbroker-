import { FuturesPrimaryButton, FuturesSecondaryButton } from './FuturesButtons';

const POWERED_BY_LOGO_SRC = '/images/futures/img_241fc21aad9b.svg';

export function FuturesHeroSection() {
  return (
    <>
      <section className="section banner-section">
        <div className="background-video w-background-video w-background-video-atom" />
        <div className="div-block-38">
          <div className="w-layout-blockcontainer container w-container">
            <div>
              <div className="affiliate-title-wrap-copy">
                <div>
                  <div className="overflow-hidden">
                    <h1 className="section-title _1 left">Trade Futures with </h1>
                  </div>
                  <div className="overflow-hidden flex w-variant-8532a00d-a221-4699-025b-3f6e043b73e9 left">
                    <h1 className="section-title _2 left">Confidence. Trade with </h1>
                  </div>
                  <div className="overflow-hidden flex w-variant-8532a00d-a221-4699-025b-3f6e043b73e9">
                    <h1 className="section-title _3">Apexbridge Futures</h1>
                  </div>
                </div>

                <p className="section-sub-title left">
                  Showcase your expertise through our streamlined evaluation process and access up
                  to $150,000 in simulated capital. Fully supported by broker-backed
                  infrastructure.
                </p>

                <div className="button-wrap">
                  <FuturesPrimaryButton
                    label="Get Funded"
                    href="https://portal.blueberryfutures.com/auth/signup"
                  />
                  <FuturesSecondaryButton
                    label="Join discord"
                    href="https://discord.com/invite/blueberryfutures"
                  />
                </div>

                <div className="powered-by-wrap home">
                  <p className="powered-by-text">Powered by</p>
                  <img src={POWERED_BY_LOGO_SRC} loading="lazy" alt="Apexbridge Markets" />
                </div>

                <div className="powered-by-wrap home">
                  <div className="w-embed">
                    <div id="widget-o0jqudb41hixsjhsyvs8h7cd" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="w-layout-blockcontainer container w-container">
          <div className="our-platform-wrapper grid-three">
            <div className="border-line">
              <div className="our-platform-wrap-copy center left">
                <h2 className="heading">
                  One Brand -
                  <br />
                  One Ecosystem
                </h2>
              </div>
              <div className="div-block-36" />
            </div>

            <div className="border-line">
              <div className="our-platform-wrap-copy center">
                <h4 className="heading">15K+</h4>
                <p>Active Traders</p>
              </div>
              <div className="div-block-36" />
            </div>

            <div className="border-line">
              <div className="our-platform-wrap-copy center">
                <h4 className="heading">$8M+</h4>
                <p>Total Payouts across Brand</p>
              </div>
              <div className="border-bg" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
