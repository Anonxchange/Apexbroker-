import { FuturesPrimaryButton } from './FuturesButtons';

const BENEFIT_ICON_SRC = '/images/futures/img_2eef68a0279c.svg';
const BLACKARROW_BADGE_SRC = '/images/futures/img_da68cc28a84a.svg';
const TRADING_IMAGE_MAIN = '/images/futures/img_b5ad92b5fa8d.webp';

const OFFER_CARDS = [
  {
    icon: '/images/futures/img_44b2293eed05.svg',
    titleLine1: '100+',
    titleLine2: 'Indicators',
    text: 'Access a comprehensive suite of technical analysis tools to enhance your trading decisions.',
  },
  {
    icon: '/images/futures/img_b7b97998a875.svg',
    titleLine1: 'Top-of-Book',
    titleLine2: 'Data - FREE',
    text: 'Get FREE top-of-bookmarket data for Blackarrow users on Stocks, Futures and more.',
  },
  {
    icon: '/images/futures/img_fd363b6edb2c.svg',
    titleLine1: 'Trade Volume',
    titleLine2: 'Analysis',
    text: 'Advanced volumeanalysis tools to identify key market movements and opportunities.',
  },
  {
    icon: '/images/futures/img_ce238212fd26.svg',
    titleLine1: 'Globally Trusted',
    titleLine2: 'Platform',
    text: 'One of the most popular global futures trading platforms with more than 2 million users in 160+ countries.',
  },
];

export function FuturesBenefitsSection() {
  return (
    <>
      <section className="section np-top">
        <div className="benefits-wrapper">
          <div className="w-layout-blockcontainer container w-container">
            <div className="section-title-wrap relative">
              <div>
                <div className="overflow-hidden">
                  <h2 className="section-title _1">Top Benefits of</h2>
                </div>
                <div className="overflow-hidden flex">
                  <h2 className="section-title _2 secondaery">Apexbridge Futures</h2>
                </div>
              </div>
              <p className="section-sub-title">
                Follow these simple steps to get funded and start trading with our capital.
              </p>
              <div className="btn-wrap">
                <FuturesPrimaryButton
                  label="Get Funded Now"
                  href="https://portal.blueberryfutures.com/"
                />
              </div>
            </div>

            <div className="benefits-wrap">
              <div className="our-platform-wrap lb">
                <img src={BENEFIT_ICON_SRC} loading="lazy" alt="" className="our-platform-icon" />
                <h4 className="payout v1">Pathway to a live funded account</h4>
                <p>
                  After successful evaluation, receive instant access to capital with our
                  streamlined account scaling process.
                </p>
              </div>

              <div className="our-platform-wrap nb">
                <img src={BENEFIT_ICON_SRC} loading="lazy" alt="" className="our-platform-icon" />
                <h4 className="payout">
                  Up to $450K
                  <br />
                  Max Allocation
                </h4>
                <p>
                  Qualified traders can leverage accounts with allocation up to $450K from
                  Apexbridge Funds.
                </p>
              </div>

              <div className="our-platform-wrap rb">
                <img src={BENEFIT_ICON_SRC} loading="lazy" alt="" className="our-platform-icon" />
                <h4 className="payout">24/7 quality trading Support</h4>
                <p>
                  Get access to support around the clock with Apexbridge support, 7 days a week.
                </p>
              </div>

              <div className="our-platform-wrap lb">
                <img src={BENEFIT_ICON_SRC} loading="lazy" alt="" className="our-platform-icon" />
                <h4 className="payout">Broker backed, industry leading</h4>
                <p>
                  As part of the Apexbridge brand, we combine the strength of a regulated broker
                  with innovative prop firm solutions. Traders can rely on transparent rules,
                  secure payouts, and world-class infrastructure.
                </p>
              </div>

              <div className="our-platform-wrap rb v1">
                <img src={BENEFIT_ICON_SRC} loading="lazy" alt="" className="our-platform-icon" />
                <h4 className="payout">Broker backed payouts</h4>
                <p>
                  Apexbridge Futures delivers what matters most – fast, reliable payouts powered by
                  our regulated broker infrastructure.
                </p>
              </div>
            </div>
          </div>
          <div className="box-blur" />
        </div>
      </section>

      <section className="section trading">
        <div className="w-layout-blockcontainer container w-container">
          <div className="title-wrap">
            <div>
              <div className="overflow-hidden">
                <h2 className="section-title _1 w-variant-6c087d52-53b2-1f2b-fdbd-1f665c61c075">
                  Next Level Futures
                </h2>
              </div>
              <div className="overflow-hidden flex">
                <h2 className="section-title _2 secondaery">Trading Technology</h2>
              </div>
            </div>
            <img src={BLACKARROW_BADGE_SRC} loading="lazy" alt="Blackarrow" />
          </div>

          <div className="trade-image-wrap">
            <div className="overflow-hidden">
              <img
                src={TRADING_IMAGE_MAIN}
                loading="lazy"
                sizes="(max-width: 767px) 100vw, (max-width: 991px) 728px, 940px"
                srcSet="/images/futures/img_ddf1de742781.png 500w, /images/futures/img_90f91e21cb39.png 800w, /images/futures/img_92be4f704d5a.png 1080w, /images/futures/img_2360a91b08cc.png 1600w, /images/futures/img_0771cb2cf2ee.webp 2000w, /images/futures/img_b5ad92b5fa8d.webp 2480w"
                alt="Blackarrow trading terminal"
                className="trading-image"
              />
            </div>
            <div className="trade-animation-box" />
          </div>

          <div className="bottom-title-wrap">
            <div className="div-block">
              <h5>Powered by Blackarrow</h5>
              <p>
                At Apexbridge Futures, we&apos;ve partnered with Blackarrow, one of the most
                advanced proprietary trading platforms built specifically for futures prop firms.
              </p>
            </div>
            <div>
              <FuturesPrimaryButton
                label="Get Funded Now"
                href="https://portal.blueberryfutures.com/"
              />
            </div>
          </div>
        </div>
        <div className="trading-blur" />
      </section>

      <section className="section">
        <div className="w-layout-blockcontainer container w-container">
          <div className="section-title-wrap">
            <div>
              <div className="overflow-hidden">
                <h2 className="section-title _1">
                  Our platform <br />
                </h2>
              </div>
              <div className="overflow-hidden flex">
                <h2 className="section-title _2 secondaery">has to Offer</h2>
              </div>
            </div>
            <p className="section-sub-title">
              Experience the power of Blackarrow&apos;s advanced trading technology
            </p>
          </div>

          <div className="our-platform-wrapper">
            {OFFER_CARDS.map((card) => (
              <div key={card.titleLine1} className="our-platform-wrap-copy">
                <img src={card.icon} loading="lazy" alt="" className="our-platform-icon" />
                <h4>
                  {card.titleLine1}
                  <br />
                  {card.titleLine2}
                </h4>
                <p>{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
