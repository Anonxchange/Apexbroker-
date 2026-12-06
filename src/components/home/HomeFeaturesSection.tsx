import React from 'react';

export function HomeFeaturesSection() {
  return (
    <>
      <div className="space-top home-features">
        <div className="container">
            <div className="benefits-wrap">
                <div className="row gx-3 gy-3">
                    <div className="col-md-6" data-cues="slideInUp" data-group="h-benefits-box">
                        <div className="h-benefits-box box-img-xl first-box">
                            <h3 className="title"><span className="text-theme3">Dedicated Trading</span> <br /> Support 24/7</h3>
                            <div className="box-img">
                                <img className="media-video" src="/images/img_3f72a35518b9.webp" width="229" height="229" alt="Dedicated Trading Support" style={{ maxWidth: '100%', height: 'auto', objectFit: 'cover' } as React.CSSProperties} />                            </div>
                        </div>
                        <div className="h-benefits-box paid-media">
                            <h3 className="title">Over $9M <br /> <span className="text-theme3">Paid Out</span></h3>
                            <div className="box-img">
                                <img className="media-video" src="/images/img_f66df01b949c.webp" width="482" height="302" alt="Recent trader payouts" style={{ maxWidth: '100%', height: 'auto', objectFit: 'cover' } as React.CSSProperties} />                            </div>
                        </div>
                    </div>
                    <div className="col-md-6" data-cues="slideInUp" data-group="benefits-box">
                        <div className="h-benefits-box box-img-md">
                            <h3 className="title">Join 50,000+ <br /> <span className="text-theme3">Active Traders</span></h3>
                            <div className="box-img">
                                <img className="media-video" src="/images/img_18c7445ab76f.webp" width="280" height="146" alt="Join 50,000+ active traders" style={{ maxWidth: '100%', height: 'auto', objectFit: 'cover' } as React.CSSProperties} />                            </div>
                        </div>
                        <div className="h-benefits-box box-img-full">
                            <h3 className="title"><span className="text-theme3">Global Presence</span> <br /> 210+ Countries</h3>
                            <div className="box-img">
                                <img className="media-video" src="/images/img_920e0f2d5dd5.webp" width="482" height="276" alt="Global presence in 210+ countries" style={{ maxWidth: '100%', height: 'auto', objectFit: 'cover' } as React.CSSProperties} />                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    </>
  );
}
