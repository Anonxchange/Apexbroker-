import React from 'react';

export function HomeScalingSection() {
  return (
    <>
      <div className="space scaling-plan">
        <div className="container">
            <div className="row gy-40">
                <div className="col-lg-5">
                    <div className="title-area mb-30" data-cue="slideInUp">
                        <p className="sub-title">Overview</p>
                        <h2 className="sec-title">Scaling Plan <br /> <span className="text-theme">That Rewards</span></h2>
                        <p className="sec-text text-title">Scale every 3 months by achieving 10% net profit across three consecutive months and completing at least four payouts to qualify for increased capital.</p>
                    </div>
                    <div className="checklist" data-cue="slideInUp" data-delay="100">
                        <ul>
                            <li><i></i><span className="text">Upgraded Profit Split of up to 90%</span></li>
                            <li><i></i><span className="text">Balance Scale up of 25% every 3 months</span></li>
                            <li><i></i><span className="text">Ongoing Increases every 3 months if objectives are met</span></li>
                            <li><i></i><span className="text">Trading Objectives remain the same as your original plan on increased balance</span></li>
                            <li><i></i><span className="text">Maximum Allocation per trader of $2 million</span></li>
                        </ul>
                    </div>
                    <div className="mt-5" data-cue="slideInUp" data-delay="150">
                        <a href="#pricing" className="ot-btn style2">Start challenge <svg className="icon-arrow-right ot-icon">
                                <use href="#icon-arrow-right"></use>
                            </svg></a>
                    </div>
                </div>
                <div className="col-lg-7">
                    <div className="capital-card" data-cue="slideInUp" data-delay="100">
                        <h3 className="title">Capital Timeline</h3>
                        <p className="card-text">Hover a milestone to inspect</p>
                        <div className="milestones">
                            <div className="milestone">
                                <span className="ms-label"><i></i> 0 months</span>
                                <span className="ms-value">$200,000</span>
                                <span className="ms-bar"><b style={{ width: '33%' } as React.CSSProperties}></b></span>
                            </div>
                            <div className="milestone">
                                <span className="ms-label"><i></i> 3 months</span>
                                <span className="ms-value">$250,000</span>
                                <span className="ms-bar"><b style={{ width: '42%' } as React.CSSProperties}></b></span>
                                <div className="ms-detail">
                                    <div className="detail-inner">
                                        <span className="detail-from">+25% FROM PREVIOUS</span>
                                        <span className="detail-add">+$50,000 added</span>
                                    </div>
                                </div>
                            </div>
                            <div className="milestone">
                                <span className="ms-label"><i></i> 6 months</span>
                                <span className="ms-value">$300,000</span>
                                <span className="ms-bar"><b style={{ width: '50%' } as React.CSSProperties}></b></span>
                                <div className="ms-detail">
                                    <div className="detail-inner">
                                        <span className="detail-from">+20% FROM PREVIOUS</span>
                                        <span className="detail-add">+$50,000 added</span>
                                    </div>
                                </div>
                            </div>
                            <div className="milestone">
                                <span className="ms-label"><i></i> 9 months</span>
                                <span className="ms-value">$350,000</span>
                                <span className="ms-bar"><b style={{ width: '58%' } as React.CSSProperties}></b></span>
                                <div className="ms-detail">
                                    <div className="detail-inner">
                                        <span className="detail-from">+16.7% FROM PREVIOUS</span>
                                        <span className="detail-add">+$50,000 added</span>
                                    </div>
                                </div>
                            </div>
                            <div className="milestone">
                                <span className="ms-label"><i></i> 12 months</span>
                                <span className="ms-value">$400,000</span>
                                <span className="ms-bar"><b style={{ width: '67%' } as React.CSSProperties}></b></span>
                                <div className="ms-detail">
                                    <div className="detail-inner">
                                        <span className="detail-from">+14.3% FROM PREVIOUS</span>
                                        <span className="detail-add">+$50,000 added</span>
                                    </div>
                                </div>
                            </div>
                            <div className="milestone">
                                <span className="ms-label"><i></i> 15 months</span>
                                <span className="ms-value">$450,000</span>
                                <span className="ms-bar"><b style={{ width: '75%' } as React.CSSProperties}></b></span>
                                <div className="ms-detail">
                                    <div className="detail-inner">
                                        <span className="detail-from">+12.5% FROM PREVIOUS</span>
                                        <span className="detail-add">+$50,000 added</span>
                                    </div>
                                </div>
                            </div>
                            <div className="milestone">
                                <span className="ms-label"><i></i> 18 months</span>
                                <span className="ms-value">$500,000</span>
                                <span className="ms-bar"><b style={{ width: '83%' } as React.CSSProperties}></b></span>
                                <div className="ms-detail">
                                    <div className="detail-inner">
                                        <span className="detail-from">+11.1% FROM PREVIOUS</span>
                                        <span className="detail-add">+$50,000 added</span>
                                    </div>
                                </div>
                            </div>
                            <div className="milestone">
                                <span className="ms-label"><i></i> 21 months</span>
                                <span className="ms-value">$550,000</span>
                                <span className="ms-bar"><b style={{ width: '92%' } as React.CSSProperties}></b></span>
                                <div className="ms-detail">
                                    <div className="detail-inner">
                                        <span className="detail-from">+10% FROM PREVIOUS</span>
                                        <span className="detail-add">+$50,000 added</span>
                                    </div>
                                </div>
                            </div>
                            <div className="milestone">
                                <span className="ms-label"><i></i> 24 months</span>
                                <span className="ms-value">$600,000</span>
                                <span className="ms-bar"><b style={{ width: '100%' } as React.CSSProperties}></b></span>
                                <div className="ms-detail">
                                    <div className="detail-inner">
                                        <span className="detail-from">+9.1% FROM PREVIOUS</span>
                                        <span className="detail-add">+$50,000 added</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    </>
  );
}
