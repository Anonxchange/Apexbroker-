import React from 'react';

export function HomeSkillsSection() {
  return (
    <>
      <div className="skills-sec space-bottom">
        <div className="container">
            <div className="row gy-40 align-items-center">
                <div className="col-lg-6">
                    <div className="title-area mb-30" data-cue="slideInUp">
                        <h2 className="sec-title">Your skills <br /> <span className="text-gradient">Your terms</span></h2>
                        <p className="sec-text">Trade on an industry-leading broker-backed prop firm</p>
                    </div>
                    <div className="skills-panel" data-cue="slideInUp" data-delay="100">
                        <p className="panel-label">Conditions</p>
                        <div className="panel-row is-icons">
                            <span className="panel-item"><img loading="lazy" src="/images/img_762da47f13f5.svg" alt="" width="24" height="24" /> Spreads from 0.0 pips</span>
                            <span className="panel-item"><img loading="lazy" src="/images/img_52560e09caae.svg" alt="" width="24" height="24" /> Broker conditions</span>
                        </div>
                        <p className="panel-label">Conditions</p>
                        <div className="panel-row">
                            <span className="panel-pill active">Trade 24/7</span>
                            <span className="panel-pill">Payout on demand</span>
                            <span className="panel-pill active">Bi-Weekly</span>
                            <span className="panel-pill">7-day cycle</span>
                        </div>
                        <p className="panel-label">Assets</p>
                        <div className="panel-row">
                            <span className="panel-pill">FX</span>
                            <span className="panel-pill">Metals</span>
                            <span className="panel-pill">Indices</span>
                            <span className="panel-pill">Crypto</span>
                            <span className="panel-pill">Energies</span>
                            <span className="panel-pill">Synthetic Indices</span>
                        </div>
                    </div>
                    <div className="sec-btn pt-30 mb-0" data-cue="slideInUp" data-delay="150">
                        <a href="#pricing" className="ot-btn style2">Start challenge <svg className="icon-arrow-right ot-icon">
                                <use href="#icon-arrow-right"></use>
                            </svg></a>
                    </div>
                </div>
                <div className="col-lg-6">
                    <div className="skills-visual-wrap" data-cue="zoomIn" data-delay="100">
                        <img className="media-video skills-visual" src="/images/img_8a51e62012a5.webp" width="739" height="793" alt="Trade on Apexbridge, MetaTrader 5 or TradeLocker" style={{ maxWidth: '100%', height: 'auto', objectFit: 'cover' } as React.CSSProperties} />                    </div>
                </div>
            </div>
        </div>
    </div>
    </>
  );
}
