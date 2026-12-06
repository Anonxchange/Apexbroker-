import { FuturesPrimaryButton } from './FuturesButtons';

const CHECK_ICON_ACTIVE = '/images/futures/img_8be3d437f43c.svg';
const CHECK_ICON_FINAL = '/images/futures/img_106f8a8f6a40.svg';
const STEP_BADGE_IMG = '/images/futures/img_2bdd12e331ae.svg';
const STEP_ARROW_IMG = '/images/futures/img_b3163da41ed5.svg';

const PROCESS_STEPS = [
  {
    numClass: '_1',
    icon: CHECK_ICON_ACTIVE,
    title: 'Choose your challenge',
    text: 'Select the account size and trading style that matches your goals and expertise.',
    showArrow: true,
  },
  {
    numClass: '_2',
    icon: CHECK_ICON_ACTIVE,
    title: 'Trade your account to pass',
    text: 'Meet the trading objectives while following our simple trading rules.',
    showArrow: true,
  },
  {
    numClass: '_3',
    icon: CHECK_ICON_ACTIVE,
    title: 'Get targets & receive payout',
    text: "Once you meet the targets, you're eligible for payouts from your funded account.",
    showArrow: true,
  },
  {
    numClass: '_4',
    icon: CHECK_ICON_FINAL,
    title: 'Get your funding',
    text: 'Start trading with our capital and keep up to 90% of the profits you generate.',
    showArrow: false,
  },
];

export function FuturesProcessSection() {
  return (
    <section className="section process">
      <div className="sticky">
        <div className="w-layout-blockcontainer container w-container">
          <div className="section-title-wrap">
            <div>
              <div className="flex-wrap">
                <div>
                  <div className="overflow-hidden">
                    <h2 className="section-title _1">&nbsp;How our Funding </h2>
                  </div>
                  <div className="overflow-hidden flex">
                    <h2 className="section-title _2 secondaery">Process Works</h2>
                  </div>
                </div>
                <p className="section-sub-title">
                  Follow these simple steps to get funded and start trading with our capital.
                </p>
              </div>
            </div>
          </div>

          <div className="funding-process-works-wrapper">
            {PROCESS_STEPS.map((step) => (
              <div key={step.numClass} className={`single-punding-process ${step.numClass}`}>
                <div className="thik-wrapper">
                  <img src={step.icon} loading="lazy" alt="" />
                </div>
                <div className="process-wrap">
                  <div>
                    <img src={STEP_BADGE_IMG} loading="lazy" alt="" className="image" />
                    <div className="process-text-wrap">
                      <h3>{step.title}</h3>
                      <p>{step.text}</p>
                    </div>
                  </div>
                  {step.showArrow && (
                    <img
                      src={STEP_ARROW_IMG}
                      loading="lazy"
                      alt=""
                      className="hide-arrow-phone"
                    />
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="get-btn-wrap">
            <FuturesPrimaryButton
              label="Start Your Challenge"
              href="https://portal.blueberryfutures.com/"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
