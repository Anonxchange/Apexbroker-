import React from 'react';

export function HomePricingComparison() {
  return (
    <>
      {/* Comparison Table */}
            <div className="bb-comp-table" id="compTable">

                {/* EVAL comparison table (3 products → cols-3) */}
                <div id="compTable-eval">
                    <div className="bb-comp-row bb-comp-row--head cols-3">
                        <div>Feature</div>
                        <div style={{ textAlign: 'center' } as React.CSSProperties} data-comp-head="one-step">Flex 1 Step</div>
                        <div style={{ textAlign: 'center', color: '#f59e0b' } as React.CSSProperties} data-comp-head="prime">Prime 2-Step</div>
                        <div style={{ textAlign: 'center' } as React.CSSProperties} data-comp-head="1-step">1-Step</div>
                    </div>
                    {/* Row 0: Price */}
                    <div className="bb-comp-row cols-3 bb-comp-row--striped bb-comp-row--price">
                        <div className="bb-comp-label">Price</div>
                        <div className="bb-comp-cell" data-product="one-step" data-row="price"><span className="comp-price-val">$490</span></div>
                        <div className="bb-comp-cell active" data-product="prime" data-row="price" style={{ color: '#f59e0b', background: '#f59e0b08' } as React.CSSProperties}><span className="comp-price-val">$434</span></div>
                        <div className="bb-comp-cell" data-product="1-step" data-row="price"><span className="comp-price-val">$340</span></div>
                    </div>
                    {/* Row 1: Max Drawdown */}
                    <div className="bb-comp-row cols-3">
                        <div className="bb-comp-label">Max Drawdown</div>
                        <div className="bb-comp-cell" data-product="one-step" data-row="maxDrawdown">12%</div>
                        <div className="bb-comp-cell active" data-product="prime" data-row="maxDrawdown" style={{ background: '#f59e0b06' } as React.CSSProperties}>10%</div>
                        <div className="bb-comp-cell" data-product="1-step" data-row="maxDrawdown">6%</div>
                    </div>
                    {/* Row 2: Daily Drawdown */}
                    <div className="bb-comp-row cols-3 bb-comp-row--striped">
                        <div className="bb-comp-label">Daily Drawdown</div>
                        <div className="bb-comp-cell" data-product="one-step" data-row="dailyDrawdown">3%</div>
                        <div className="bb-comp-cell active" data-product="prime" data-row="dailyDrawdown" style={{ background: '#f59e0b06' } as React.CSSProperties}>4%</div>
                        <div className="bb-comp-cell" data-product="1-step" data-row="dailyDrawdown">4%</div>
                    </div>
                    {/* Row 3: Profit Target */}
                    <div className="bb-comp-row cols-3">
                        <div className="bb-comp-label">Profit Target</div>
                        <div className="bb-comp-cell" data-product="one-step" data-row="profitTarget">12%</div>
                        <div className="bb-comp-cell active" data-product="prime" data-row="profitTarget" style={{ background: '#f59e0b06' } as React.CSSProperties}>P1: 8% / P2: 6%</div>
                        <div className="bb-comp-cell" data-product="1-step" data-row="profitTarget">10%</div>
                    </div>
                    {/* Row 4: Consistency */}
                    <div className="bb-comp-row cols-3 bb-comp-row--striped">
                        <div className="bb-comp-label">Consistency</div>
                        <div className="bb-comp-cell" data-product="one-step" data-row="consistency">None</div>
                        <div className="bb-comp-cell active" data-product="prime" data-row="consistency" style={{ background: '#f59e0b06' } as React.CSSProperties}>None</div>
                        <div className="bb-comp-cell" data-product="1-step" data-row="consistency">None</div>
                    </div>
                    {/* Row 5: Max Risk / Trade */}
                    <div className="bb-comp-row cols-3">
                        <div className="bb-comp-label">Max Risk / Trade</div>
                        <div className="bb-comp-cell" data-product="one-step" data-row="maxRisk">1% (Eval &amp; Funded)
                        </div>
                        <div className="bb-comp-cell active" data-product="prime" data-row="maxRisk" style={{ background: '#f59e0b06' } as React.CSSProperties}>None</div>
                        <div className="bb-comp-cell" data-product="1-step" data-row="maxRisk">1.5% (Funded)<div style={{ fontSize: '12px', color: '#adadad', marginTop: '3px', fontFamily: 'var(--body-font)', fontWeight: '500' } as React.CSSProperties}>2% available with Add On</div>
                        </div>
                    </div>
                    {/* Row 6: Min Trading Days */}
                    <div className="bb-comp-row cols-3 bb-comp-row--striped">
                        <div className="bb-comp-label">Min Trading Days</div>
                        <div className="bb-comp-cell" data-product="one-step" data-row="minDays">None</div>
                        <div className="bb-comp-cell active" data-product="prime" data-row="minDays" style={{ background: '#f59e0b06' } as React.CSSProperties}>3 Days / Phase<div style={{ fontSize: '12px', color: '#adadad', marginTop: '3px', fontFamily: 'var(--body-font)', fontWeight: '500', lineHeight: '1.3' } as React.CSSProperties}>0.5% profit on equity must be achieved per day</div>
                        </div>
                        <div className="bb-comp-cell" data-product="1-step" data-row="minDays">3 days / phase<div style={{ fontSize: '12px', color: '#adadad', marginTop: '3px', fontFamily: 'var(--body-font)', fontWeight: '500', lineHeight: '1.3' } as React.CSSProperties}>0.5% profit on equity must be achieved per day</div>
                        </div>
                    </div>
                    {/* Row 7: Drawdown Type */}
                    <div className="bb-comp-row cols-3">
                        <div className="bb-comp-label">Drawdown Type</div>
                        <div className="bb-comp-cell" data-product="one-step" data-row="drawdownType">Static</div>
                        <div className="bb-comp-cell active" data-product="prime" data-row="drawdownType" style={{ background: '#f59e0b06' } as React.CSSProperties}>Static</div>
                        <div className="bb-comp-cell" data-product="1-step" data-row="drawdownType">Static</div>
                    </div>
                    {/* Row 8: Daily DD Calculation */}
                    <div className="bb-comp-row cols-3 bb-comp-row--striped">
                        <div className="bb-comp-label">Daily DD Calculation</div>
                        <div className="bb-comp-cell" data-product="one-step" data-row="dailyDDType">Higher of prev. day equity/balance</div>
                        <div className="bb-comp-cell active" data-product="prime" data-row="dailyDDType" style={{ background: '#f59e0b06' } as React.CSSProperties}>Higher of prev. day equity/balance</div>
                        <div className="bb-comp-cell" data-product="1-step" data-row="dailyDDType">Higher of prev. day equity/balance</div>
                    </div>
                    {/* Row 9: Profit Share */}
                    <div className="bb-comp-row cols-3">
                        <div className="bb-comp-label">Profit Share</div>
                        <div className="bb-comp-cell" data-product="one-step" data-row="profitShare">85%</div>
                        <div className="bb-comp-cell active" data-product="prime" data-row="profitShare" style={{ background: '#f59e0b06' } as React.CSSProperties}>80%</div>
                        <div className="bb-comp-cell" data-product="1-step" data-row="profitShare">80%</div>
                    </div>
                    {/* Row 10: Leverage */}
                    <div className="bb-comp-row cols-3 bb-comp-row--striped">
                        <div className="bb-comp-label">Leverage</div>
                        <div className="bb-comp-cell" data-product="one-step" data-row="leverage">1:30 (FX), 1:10 (Index/Metals), 1:2 (Crypto)</div>
                        <div className="bb-comp-cell active" data-product="prime" data-row="leverage" style={{ background: '#f59e0b06' } as React.CSSProperties}>1:30 (FX), 1:10 (Index/Metals), 1:2 (Crypto)</div>
                        <div className="bb-comp-cell" data-product="1-step" data-row="leverage">1:30 (FX), 1:10 (Index/Metals), 1:2 (Crypto)</div>
                    </div>
                    {/* Row 11: Time Limit */}
                    <div className="bb-comp-row cols-3">
                        <div className="bb-comp-label">Time Limit</div>
                        <div className="bb-comp-cell" data-product="one-step" data-row="timeLimit">Unlimited</div>
                        <div className="bb-comp-cell active" data-product="prime" data-row="timeLimit" style={{ background: '#f59e0b06' } as React.CSSProperties}>Unlimited</div>
                        <div className="bb-comp-cell" data-product="1-step" data-row="timeLimit">Unlimited</div>
                    </div>
                    {/* Row 12: News Trading */}
                    <div className="bb-comp-row cols-3 bb-comp-row--striped">
                        <div className="bb-comp-label">News Trading</div>
                        <div className="bb-comp-cell" data-product="one-step" data-row="newsTrading">Allowed (Subject to Policy)</div>
                        <div className="bb-comp-cell active" data-product="prime" data-row="newsTrading" style={{ background: '#f59e0b06' } as React.CSSProperties}>Allowed (Subject to Policy)</div>
                        <div className="bb-comp-cell" data-product="1-step" data-row="newsTrading">Allowed (Subject to Policy)</div>
                    </div>
                    {/* Row 13: Martingale */}
                    <div className="bb-comp-row cols-3">
                        <div className="bb-comp-label">Martingale</div>
                        <div className="bb-comp-cell" data-product="one-step" data-row="martingale">Allowed</div>
                        <div className="bb-comp-cell active" data-product="prime" data-row="martingale" style={{ background: '#f59e0b06' } as React.CSSProperties}>Allowed</div>
                        <div className="bb-comp-cell" data-product="1-step" data-row="martingale">Allowed</div>
                    </div>
                    {/* Row 14: Grid Trading */}
                    <div className="bb-comp-row cols-3 bb-comp-row--striped">
                        <div className="bb-comp-label">Grid Trading</div>
                        <div className="bb-comp-cell" data-product="one-step" data-row="gridTrading">Allowed</div>
                        <div className="bb-comp-cell active" data-product="prime" data-row="gridTrading" style={{ background: '#f59e0b06' } as React.CSSProperties}>Allowed</div>
                        <div className="bb-comp-cell" data-product="1-step" data-row="gridTrading">Allowed</div>
                    </div>
                    {/* Row 15: Payout Cycle */}
                    <div className="bb-comp-row cols-3">
                        <div className="bb-comp-label">Payout Cycle</div>
                        <div className="bb-comp-cell" data-product="one-step" data-row="payoutCycle">14 Days</div>
                        <div className="bb-comp-cell active" data-product="prime" data-row="payoutCycle" style={{ background: '#f59e0b06' } as React.CSSProperties}>14 Days (7-Day Available with Add-On)</div>
                        <div className="bb-comp-cell" data-product="1-step" data-row="payoutCycle">14 Days (7-Day Available with Add-On)</div>
                    </div>
                    {/* Row 16: Ext. Signal / Copy Trading */}
                    <div className="bb-comp-row cols-3 bb-comp-row--striped">
                        <div className="bb-comp-label">Ext. Signal / Copy Trading</div>
                        <div className="bb-comp-cell" data-product="one-step" data-row="copyTrading" style={{ color: '#adadad', fontWeight: '400' } as React.CSSProperties}>No</div>
                        <div className="bb-comp-cell active" data-product="prime" data-row="copyTrading" style={{ color: '#adadad', fontWeight: '400', background: '#f59e0b06' } as React.CSSProperties}>No</div>
                        <div className="bb-comp-cell" data-product="1-step" data-row="copyTrading" style={{ color: '#adadad', fontWeight: '400' } as React.CSSProperties}>No</div>
                    </div>
                </div>{/* /#compTable-eval */}

                {/* INSTANT comparison table (2 products → cols-6) */}
                <div id="compTable-instant" style={{ display: 'none' } as React.CSSProperties}>
                    <div className="bb-comp-row bb-comp-row--head cols-6">
                        <div>Feature</div>
                        <div style={{ textAlign: 'center', color: '#22c55e' } as React.CSSProperties} data-comp-head="instant-elite">Instant Elite</div>
                        <div style={{ textAlign: 'center' } as React.CSSProperties} data-comp-head="instant-lite">Instant Lite</div>
                    </div>
                    {/* Row 0: Price (striped + price) */}
                    <div className="bb-comp-row cols-6 bb-comp-row--striped bb-comp-row--price">
                        <div className="bb-comp-label">Price</div>
                        <div className="bb-comp-cell active" data-product="instant-elite" data-row="price" style={{ color: '#22c55e', background: '#22c55e08' } as React.CSSProperties}><span className="comp-price-val">$400</span></div>
                        <div className="bb-comp-cell" data-product="instant-lite" data-row="price"><span className="comp-price-val">$125</span></div>
                    </div>
                    {/* Row 1: Max Drawdown */}
                    <div className="bb-comp-row cols-6">
                        <div className="bb-comp-label">Max Drawdown</div>
                        <div className="bb-comp-cell active" data-product="instant-elite" data-row="maxDrawdown" style={{ background: '#22c55e06' } as React.CSSProperties}>10%</div>
                        <div className="bb-comp-cell" data-product="instant-lite" data-row="maxDrawdown">4%</div>
                    </div>
                    {/* Row 2: Daily Drawdown (striped) */}
                    <div className="bb-comp-row cols-6 bb-comp-row--striped">
                        <div className="bb-comp-label">Daily Drawdown</div>
                        <div className="bb-comp-cell active" data-product="instant-elite" data-row="dailyDrawdown" style={{ background: '#22c55e06' } as React.CSSProperties}>None</div>
                        <div className="bb-comp-cell" data-product="instant-lite" data-row="dailyDrawdown">2%</div>
                    </div>
                    {/* Row 3: Profit Target */}
                    <div className="bb-comp-row cols-6">
                        <div className="bb-comp-label">Profit Target</div>
                        <div className="bb-comp-cell active" data-product="instant-elite" data-row="profitTarget" style={{ background: '#22c55e06' } as React.CSSProperties}>None</div>
                        <div className="bb-comp-cell" data-product="instant-lite" data-row="profitTarget">None</div>
                    </div>
                    {/* Row 4: Consistency (striped) */}
                    <div className="bb-comp-row cols-6 bb-comp-row--striped">
                        <div className="bb-comp-label">Consistency</div>
                        <div className="bb-comp-cell active" data-product="instant-elite" data-row="consistency" style={{ background: '#22c55e06' } as React.CSSProperties}>None</div>
                        <div className="bb-comp-cell" data-product="instant-lite" data-row="consistency">15%</div>
                    </div>
                    {/* Row 5: Max Risk / Trade */}
                    <div className="bb-comp-row cols-6">
                        <div className="bb-comp-label">Max Risk / Trade</div>
                        <div className="bb-comp-cell active" data-product="instant-elite" data-row="maxRisk" style={{ background: '#22c55e06' } as React.CSSProperties}>1.5% (Funded)<div style={{ fontSize: '12px', color: '#adadad', marginTop: '3px', fontFamily: 'var(--body-font)', fontWeight: '500' } as React.CSSProperties}>2% available with Add On</div>
                        </div>
                        <div className="bb-comp-cell" data-product="instant-lite" data-row="maxRisk">1.5% (Funded)<div style={{ fontSize: '12px', color: '#adadad', marginTop: '3px', fontFamily: 'var(--body-font)', fontWeight: '500' } as React.CSSProperties}>2% available with Add On</div>
                        </div>
                    </div>
                    {/* Row 6: Min Trading Days (striped) */}
                    <div className="bb-comp-row cols-6 bb-comp-row--striped">
                        <div className="bb-comp-label">Min Trading Days</div>
                        <div className="bb-comp-cell active" data-product="instant-elite" data-row="minDays" style={{ background: '#22c55e06' } as React.CSSProperties}>5 days<div style={{ fontSize: '12px', color: '#adadad', marginTop: '3px', fontFamily: 'var(--body-font)', fontWeight: '500', lineHeight: '1.3' } as React.CSSProperties}>0.5% profit on equity must be achieved per day</div>
                        </div>
                        <div className="bb-comp-cell" data-product="instant-lite" data-row="minDays">None</div>
                    </div>
                    {/* Row 7: Drawdown Type */}
                    <div className="bb-comp-row cols-6">
                        <div className="bb-comp-label">Drawdown Type</div>
                        <div className="bb-comp-cell active" data-product="instant-elite" data-row="drawdownType" style={{ background: '#22c55e06' } as React.CSSProperties}>Trailing Lock</div>
                        <div className="bb-comp-cell" data-product="instant-lite" data-row="drawdownType">Trailing Lock</div>
                    </div>
                    {/* Row 8: Daily DD Calculation (striped) */}
                    <div className="bb-comp-row cols-6 bb-comp-row--striped">
                        <div className="bb-comp-label">Daily DD Calculation</div>
                        <div className="bb-comp-cell active" data-product="instant-elite" data-row="dailyDDType" style={{ background: '#22c55e06' } as React.CSSProperties}>N/A</div>
                        <div className="bb-comp-cell" data-product="instant-lite" data-row="dailyDDType">Higher of prev. day equity/balance</div>
                    </div>
                    {/* Row 9: Profit Share */}
                    <div className="bb-comp-row cols-6">
                        <div className="bb-comp-label">Profit Share</div>
                        <div className="bb-comp-cell active" data-product="instant-elite" data-row="profitShare" style={{ background: '#22c55e06' } as React.CSSProperties}>80%</div>
                        <div className="bb-comp-cell" data-product="instant-lite" data-row="profitShare">80%</div>
                    </div>
                    {/* Row 10: Leverage (striped) */}
                    <div className="bb-comp-row cols-6 bb-comp-row--striped">
                        <div className="bb-comp-label">Leverage</div>
                        <div className="bb-comp-cell active" data-product="instant-elite" data-row="leverage" style={{ background: '#22c55e06' } as React.CSSProperties}>1:30 (FX), 1:10 (Index/Metals), 1:2 (Crypto)</div>
                        <div className="bb-comp-cell" data-product="instant-lite" data-row="leverage">1:30 (FX), 1:10 (Index/Metals), 1:2 (Crypto)</div>
                    </div>
                    {/* Row 11: Time Limit */}
                    <div className="bb-comp-row cols-6">
                        <div className="bb-comp-label">Time Limit</div>
                        <div className="bb-comp-cell active" data-product="instant-elite" data-row="timeLimit" style={{ background: '#22c55e06' } as React.CSSProperties}>Unlimited</div>
                        <div className="bb-comp-cell" data-product="instant-lite" data-row="timeLimit">Unlimited</div>
                    </div>
                    {/* Row 12: News Trading (striped) */}
                    <div className="bb-comp-row cols-6 bb-comp-row--striped">
                        <div className="bb-comp-label">News Trading</div>
                        <div className="bb-comp-cell active" data-product="instant-elite" data-row="newsTrading" style={{ background: '#22c55e06' } as React.CSSProperties}>Allowed (Subject to Policy)</div>
                        <div className="bb-comp-cell" data-product="instant-lite" data-row="newsTrading">Allowed (Subject to Policy)</div>
                    </div>
                    {/* Row 13: Martingale */}
                    <div className="bb-comp-row cols-6">
                        <div className="bb-comp-label">Martingale</div>
                        <div className="bb-comp-cell active" data-product="instant-elite" data-row="martingale" style={{ background: '#22c55e06' } as React.CSSProperties}>Allowed</div>
                        <div className="bb-comp-cell" data-product="instant-lite" data-row="martingale">Allowed</div>
                    </div>
                    {/* Row 14: Grid Trading (striped) */}
                    <div className="bb-comp-row cols-6 bb-comp-row--striped">
                        <div className="bb-comp-label">Grid Trading</div>
                        <div className="bb-comp-cell active" data-product="instant-elite" data-row="gridTrading" style={{ background: '#22c55e06' } as React.CSSProperties}>Allowed</div>
                        <div className="bb-comp-cell" data-product="instant-lite" data-row="gridTrading">Allowed</div>
                    </div>
                    {/* Row 15: Payout Cycle */}
                    <div className="bb-comp-row cols-6">
                        <div className="bb-comp-label">Payout Cycle</div>
                        <div className="bb-comp-cell active" data-product="instant-elite" data-row="payoutCycle" style={{ background: '#22c55e06' } as React.CSSProperties}>14 Days (7 Day &amp; On Demand Available)</div>
                        <div className="bb-comp-cell" data-product="instant-lite" data-row="payoutCycle">14 Days (7 Day &amp; On Demand Available)</div>
                    </div>
                    {/* Row 16: Ext. Signal / Copy Trading (striped) */}
                    <div className="bb-comp-row cols-6 bb-comp-row--striped">
                        <div className="bb-comp-label">Ext. Signal / Copy Trading</div>
                        <div className="bb-comp-cell active" data-product="instant-elite" data-row="copyTrading" style={{ color: '#adadad', fontWeight: '400', background: '#22c55e06' } as React.CSSProperties}>No</div>
                        <div className="bb-comp-cell" data-product="instant-lite" data-row="copyTrading" style={{ color: '#adadad', fontWeight: '400' } as React.CSSProperties}>No</div>
                    </div>
                </div>{/* /#compTable-instant */}

                {/* SYNTHETIC comparison table (6 products, cols-syn) */}
                <div id="compTable-synthetic" style={{ display: 'none' } as React.CSSProperties}>
                    <div className="bb-comp-row bb-comp-row--head cols-syn">
                        <div>Feature</div>
                        <div style={{ textAlign: 'center' } as React.CSSProperties} data-comp-head="synthetic-demo">Synthetic Demo</div>
                        <div style={{ textAlign: 'center' } as React.CSSProperties} data-comp-head="synthetic-instant">Synthetic Instant</div>
                        <div style={{ textAlign: 'center' } as React.CSSProperties} data-comp-head="synthetic-instant-core">Synthetic Instant Core</div>
                        <div style={{ textAlign: 'center', color: '#55ccf7' } as React.CSSProperties} data-comp-head="synthetic-1-step">Synthetic 1-Step</div>
                        <div style={{ textAlign: 'center' } as React.CSSProperties} data-comp-head="synthetic-2-step">Synthetic 2-Step</div>
                        <div style={{ textAlign: 'center' } as React.CSSProperties} data-comp-head="synthetic-3-step">Synthetic Starter</div>
                    </div>
                    {/* Row 0: Price */}
                    <div className="bb-comp-row cols-syn bb-comp-row--striped bb-comp-row--price">
                        <div className="bb-comp-label">Price</div>
                        <div className="bb-comp-cell" data-product="synthetic-demo" data-row="price"><span className="comp-price-val">Free</span></div>
                        <div className="bb-comp-cell" data-product="synthetic-instant" data-row="price"><span className="comp-price-val">$640</span></div>
                        <div className="bb-comp-cell" data-product="synthetic-instant-core" data-row="price"><span className="comp-price-val">$414</span></div>
                        <div className="bb-comp-cell active" data-product="synthetic-1-step" data-row="price" style={{ color: '#55ccf7', background: '#a855f708' } as React.CSSProperties}><span className="comp-price-val">$520</span></div>
                        <div className="bb-comp-cell" data-product="synthetic-2-step" data-row="price"><span className="comp-price-val">$455</span></div>
                        <div className="bb-comp-cell" data-product="synthetic-3-step" data-row="price"><span className="comp-price-val">$129</span></div>
                    </div>
                    {/* Row 1: Max Drawdown */}
                    <div className="bb-comp-row cols-syn">
                        <div className="bb-comp-label">Max Drawdown</div>
                        <div className="bb-comp-cell" data-product="synthetic-demo" data-row="maxDrawdown">10%</div>
                        <div className="bb-comp-cell" data-product="synthetic-instant" data-row="maxDrawdown">10%</div>
                        <div className="bb-comp-cell" data-product="synthetic-instant-core" data-row="maxDrawdown">6%</div>
                        <div className="bb-comp-cell active" data-product="synthetic-1-step" data-row="maxDrawdown" style={{ background: '#a855f706' } as React.CSSProperties}>8%</div>
                        <div className="bb-comp-cell" data-product="synthetic-2-step" data-row="maxDrawdown">10%</div>
                        <div className="bb-comp-cell" data-product="synthetic-3-step" data-row="maxDrawdown">8%</div>
                    </div>
                    {/* Row 2: Daily Drawdown */}
                    <div className="bb-comp-row cols-syn bb-comp-row--striped">
                        <div className="bb-comp-label">Daily Drawdown</div>
                        <div className="bb-comp-cell" data-product="synthetic-demo" data-row="dailyDrawdown">4%</div>
                        <div className="bb-comp-cell" data-product="synthetic-instant" data-row="dailyDrawdown">3%</div>
                        <div className="bb-comp-cell" data-product="synthetic-instant-core" data-row="dailyDrawdown">3%</div>
                        <div className="bb-comp-cell active" data-product="synthetic-1-step" data-row="dailyDrawdown" style={{ background: '#a855f706' } as React.CSSProperties}>4%</div>
                        <div className="bb-comp-cell" data-product="synthetic-2-step" data-row="dailyDrawdown">4%</div>
                        <div className="bb-comp-cell" data-product="synthetic-3-step" data-row="dailyDrawdown">4%</div>
                    </div>
                    {/* Row 3: Profit Target */}
                    <div className="bb-comp-row cols-syn">
                        <div className="bb-comp-label">Profit Target</div>
                        <div className="bb-comp-cell" data-product="synthetic-demo" data-row="profitTarget">P1: 10% / P2: 5%</div>
                        <div className="bb-comp-cell" data-product="synthetic-instant" data-row="profitTarget">None</div>
                        <div className="bb-comp-cell" data-product="synthetic-instant-core" data-row="profitTarget">None</div>
                        <div className="bb-comp-cell active" data-product="synthetic-1-step" data-row="profitTarget" style={{ background: '#a855f706' } as React.CSSProperties}>8%</div>
                        <div className="bb-comp-cell" data-product="synthetic-2-step" data-row="profitTarget">P1: 10% / P2: 5%</div>
                        <div className="bb-comp-cell" data-product="synthetic-3-step" data-row="profitTarget">P1: 8% / P2: 5% / P3: 5%</div>
                    </div>
                    {/* Row 4: Consistency */}
                    <div className="bb-comp-row cols-syn bb-comp-row--striped">
                        <div className="bb-comp-label">Consistency</div>
                        <div className="bb-comp-cell" data-product="synthetic-demo" data-row="consistency">25% (Funded)</div>
                        <div className="bb-comp-cell" data-product="synthetic-instant" data-row="consistency">25%</div>
                        <div className="bb-comp-cell" data-product="synthetic-instant-core" data-row="consistency">15% <a className="bb-card__stat-link" href="https://blueberryfunded.com/faq/" target="_blank" rel="noopener noreferrer" onClick={(e) => { e.stopPropagation(); }}>(Read more)</a></div>
                        <div className="bb-comp-cell active" data-product="synthetic-1-step" data-row="consistency" style={{ background: '#a855f706' } as React.CSSProperties}>25% (Funded)</div>
                        <div className="bb-comp-cell" data-product="synthetic-2-step" data-row="consistency">25% (Funded)</div>
                        <div className="bb-comp-cell" data-product="synthetic-3-step" data-row="consistency">25% (Funded)</div>
                    </div>
                    {/* Row 5: Min Trading Days */}
                    <div className="bb-comp-row cols-syn">
                        <div className="bb-comp-label">Min Trading Days</div>
                        <div className="bb-comp-cell" data-product="synthetic-demo" data-row="minDays">3 days / phase<div style={{ fontSize: '12px', color: '#adadad', marginTop: '3px', fontFamily: 'var(--body-font)', fontWeight: '500', lineHeight: '1.3' } as React.CSSProperties}>0.5% profit on equity must be achieved per day</div></div>
                        <div className="bb-comp-cell" data-product="synthetic-instant" data-row="minDays">5 days<div style={{ fontSize: '12px', color: '#adadad', marginTop: '3px', fontFamily: 'var(--body-font)', fontWeight: '500', lineHeight: '1.3' } as React.CSSProperties}>0.5% profit on equity must be achieved per day</div></div>
                        <div className="bb-comp-cell" data-product="synthetic-instant-core" data-row="minDays">5 active days<div style={{ fontSize: '12px', color: '#adadad', marginTop: '3px', fontFamily: 'var(--body-font)', fontWeight: '500', lineHeight: '1.3' } as React.CSSProperties}>per payout cycle</div></div>
                        <div className="bb-comp-cell active" data-product="synthetic-1-step" data-row="minDays" style={{ background: '#a855f706' } as React.CSSProperties}>5 days<div style={{ fontSize: '12px', color: '#adadad', marginTop: '3px', fontFamily: 'var(--body-font)', fontWeight: '500', lineHeight: '1.3' } as React.CSSProperties}>0.5% profit on equity must be achieved per day</div></div>
                        <div className="bb-comp-cell" data-product="synthetic-2-step" data-row="minDays">3 days / phase<div style={{ fontSize: '12px', color: '#adadad', marginTop: '3px', fontFamily: 'var(--body-font)', fontWeight: '500', lineHeight: '1.3' } as React.CSSProperties}>0.5% profit on equity must be achieved per day</div></div>
                        <div className="bb-comp-cell" data-product="synthetic-3-step" data-row="minDays">3 days / phase</div>
                    </div>
                    {/* Row 6: Drawdown Type */}
                    <div className="bb-comp-row cols-syn bb-comp-row--striped">
                        <div className="bb-comp-label">Drawdown Type</div>
                        <div className="bb-comp-cell" data-product="synthetic-demo" data-row="drawdownType">Static</div>
                        <div className="bb-comp-cell" data-product="synthetic-instant" data-row="drawdownType">Static</div>
                        <div className="bb-comp-cell" data-product="synthetic-instant-core" data-row="drawdownType">Trailing (locks at starting balance)</div>
                        <div className="bb-comp-cell active" data-product="synthetic-1-step" data-row="drawdownType" style={{ background: '#a855f706' } as React.CSSProperties}>Static</div>
                        <div className="bb-comp-cell" data-product="synthetic-2-step" data-row="drawdownType">Static</div>
                        <div className="bb-comp-cell" data-product="synthetic-3-step" data-row="drawdownType">Static</div>
                    </div>
                    {/* Row 7: Daily DD Calculation */}
                    <div className="bb-comp-row cols-syn">
                        <div className="bb-comp-label">Daily DD Calculation</div>
                        <div className="bb-comp-cell" data-product="synthetic-demo" data-row="dailyDDType">Higher of prev. day equity/balance</div>
                        <div className="bb-comp-cell" data-product="synthetic-instant" data-row="dailyDDType">Higher of prev. day equity/balance</div>
                        <div className="bb-comp-cell" data-product="synthetic-instant-core" data-row="dailyDDType">Higher of prev. day equity/balance</div>
                        <div className="bb-comp-cell active" data-product="synthetic-1-step" data-row="dailyDDType" style={{ background: '#a855f706' } as React.CSSProperties}>Higher of prev. day equity/balance</div>
                        <div className="bb-comp-cell" data-product="synthetic-2-step" data-row="dailyDDType">Higher of prev. day equity/balance</div>
                        <div className="bb-comp-cell" data-product="synthetic-3-step" data-row="dailyDDType">Higher of prev. day equity/balance</div>
                    </div>
                    {/* Row 8: Profit Share */}
                    <div className="bb-comp-row cols-syn bb-comp-row--striped">
                        <div className="bb-comp-label">Profit Share</div>
                        <div className="bb-comp-cell" data-product="synthetic-demo" data-row="profitShare">N/A</div>
                        <div className="bb-comp-cell" data-product="synthetic-instant" data-row="profitShare">80%</div>
                        <div className="bb-comp-cell" data-product="synthetic-instant-core" data-row="profitShare">60%</div>
                        <div className="bb-comp-cell active" data-product="synthetic-1-step" data-row="profitShare" style={{ background: '#a855f706' } as React.CSSProperties}>80%</div>
                        <div className="bb-comp-cell" data-product="synthetic-2-step" data-row="profitShare">80%</div>
                        <div className="bb-comp-cell" data-product="synthetic-3-step" data-row="profitShare">80%</div>
                    </div>
                    {/* Row 9: Leverage */}
                    <div className="bb-comp-row cols-syn">
                        <div className="bb-comp-label">Leverage</div>
                        <div className="bb-comp-cell" data-product="synthetic-demo" data-row="leverage">1:30</div>
                        <div className="bb-comp-cell" data-product="synthetic-instant" data-row="leverage">1:30</div>
                        <div className="bb-comp-cell" data-product="synthetic-instant-core" data-row="leverage">1:30</div>
                        <div className="bb-comp-cell active" data-product="synthetic-1-step" data-row="leverage" style={{ background: '#a855f706' } as React.CSSProperties}>1:30</div>
                        <div className="bb-comp-cell" data-product="synthetic-2-step" data-row="leverage">1:30</div>
                        <div className="bb-comp-cell" data-product="synthetic-3-step" data-row="leverage">1:30</div>
                    </div>
                    {/* Row 10: Time Limit */}
                    <div className="bb-comp-row cols-syn bb-comp-row--striped">
                        <div className="bb-comp-label">Time Limit</div>
                        <div className="bb-comp-cell" data-product="synthetic-demo" data-row="timeLimit">Unlimited</div>
                        <div className="bb-comp-cell" data-product="synthetic-instant" data-row="timeLimit">Unlimited</div>
                        <div className="bb-comp-cell" data-product="synthetic-instant-core" data-row="timeLimit">Unlimited</div>
                        <div className="bb-comp-cell active" data-product="synthetic-1-step" data-row="timeLimit" style={{ background: '#a855f706' } as React.CSSProperties}>Unlimited</div>
                        <div className="bb-comp-cell" data-product="synthetic-2-step" data-row="timeLimit">Unlimited</div>
                        <div className="bb-comp-cell" data-product="synthetic-3-step" data-row="timeLimit">Unlimited</div>
                    </div>
                    {/* Row 11: Max Inactivity Days */}
                    <div className="bb-comp-row cols-syn">
                        <div className="bb-comp-label">Max Inactivity Days</div>
                        <div className="bb-comp-cell" data-product="synthetic-demo" data-row="inactivityDays">30</div>
                        <div className="bb-comp-cell" data-product="synthetic-instant" data-row="inactivityDays">30</div>
                        <div className="bb-comp-cell" data-product="synthetic-instant-core" data-row="inactivityDays">30</div>
                        <div className="bb-comp-cell active" data-product="synthetic-1-step" data-row="inactivityDays" style={{ background: '#a855f706' } as React.CSSProperties}>30</div>
                        <div className="bb-comp-cell" data-product="synthetic-2-step" data-row="inactivityDays">30</div>
                        <div className="bb-comp-cell" data-product="synthetic-3-step" data-row="inactivityDays">30</div>
                    </div>
                    {/* Row 12: EA Trading */}
                    <div className="bb-comp-row cols-syn bb-comp-row--striped">
                        <div className="bb-comp-label">EA Trading</div>
                        <div className="bb-comp-cell" data-product="synthetic-demo" data-row="eaTrading">Yes</div>
                        <div className="bb-comp-cell" data-product="synthetic-instant" data-row="eaTrading">Yes</div>
                        <div className="bb-comp-cell" data-product="synthetic-instant-core" data-row="eaTrading">Yes</div>
                        <div className="bb-comp-cell active" data-product="synthetic-1-step" data-row="eaTrading" style={{ background: '#a855f706' } as React.CSSProperties}>Yes</div>
                        <div className="bb-comp-cell" data-product="synthetic-2-step" data-row="eaTrading">Yes</div>
                        <div className="bb-comp-cell" data-product="synthetic-3-step" data-row="eaTrading">Yes</div>
                    </div>
                    {/* Row 13: Weekend Trading */}
                    <div className="bb-comp-row cols-syn">
                        <div className="bb-comp-label">Weekend Trading</div>
                        <div className="bb-comp-cell" data-product="synthetic-demo" data-row="weekendTrading">Yes</div>
                        <div className="bb-comp-cell" data-product="synthetic-instant" data-row="weekendTrading">Yes</div>
                        <div className="bb-comp-cell" data-product="synthetic-instant-core" data-row="weekendTrading">Yes</div>
                        <div className="bb-comp-cell active" data-product="synthetic-1-step" data-row="weekendTrading" style={{ background: '#a855f706' } as React.CSSProperties}>Yes</div>
                        <div className="bb-comp-cell" data-product="synthetic-2-step" data-row="weekendTrading">Yes</div>
                        <div className="bb-comp-cell" data-product="synthetic-3-step" data-row="weekendTrading">Yes</div>
                    </div>
                    {/* Row 14: Mandatory Stop Loss */}
                    <div className="bb-comp-row cols-syn bb-comp-row--striped">
                        <div className="bb-comp-label">Mandatory Stop Loss</div>
                        <div className="bb-comp-cell" data-product="synthetic-demo" data-row="stopLoss">No</div>
                        <div className="bb-comp-cell" data-product="synthetic-instant" data-row="stopLoss">No</div>
                        <div className="bb-comp-cell" data-product="synthetic-instant-core" data-row="stopLoss">No</div>
                        <div className="bb-comp-cell active" data-product="synthetic-1-step" data-row="stopLoss" style={{ background: '#a855f706' } as React.CSSProperties}>No</div>
                        <div className="bb-comp-cell" data-product="synthetic-2-step" data-row="stopLoss">No</div>
                        <div className="bb-comp-cell" data-product="synthetic-3-step" data-row="stopLoss">No</div>
                    </div>
                    {/* Row 15: Hedging */}
                    <div className="bb-comp-row cols-syn">
                        <div className="bb-comp-label">Hedging</div>
                        <div className="bb-comp-cell" data-product="synthetic-demo" data-row="hedging">No</div>
                        <div className="bb-comp-cell" data-product="synthetic-instant" data-row="hedging">No</div>
                        <div className="bb-comp-cell" data-product="synthetic-instant-core" data-row="hedging">No</div>
                        <div className="bb-comp-cell active" data-product="synthetic-1-step" data-row="hedging" style={{ background: '#a855f706' } as React.CSSProperties}>No</div>
                        <div className="bb-comp-cell" data-product="synthetic-2-step" data-row="hedging">No</div>
                        <div className="bb-comp-cell" data-product="synthetic-3-step" data-row="hedging">No</div>
                    </div>
                    {/* Row 16: Martingale */}
                    <div className="bb-comp-row cols-syn bb-comp-row--striped">
                        <div className="bb-comp-label">Martingale</div>
                        <div className="bb-comp-cell" data-product="synthetic-demo" data-row="martingale">Not Allowed</div>
                        <div className="bb-comp-cell" data-product="synthetic-instant" data-row="martingale">Not Allowed</div>
                        <div className="bb-comp-cell" data-product="synthetic-instant-core" data-row="martingale">Not Allowed</div>
                        <div className="bb-comp-cell active" data-product="synthetic-1-step" data-row="martingale" style={{ background: '#a855f706' } as React.CSSProperties}>Not Allowed</div>
                        <div className="bb-comp-cell" data-product="synthetic-2-step" data-row="martingale">Not Allowed</div>
                        <div className="bb-comp-cell" data-product="synthetic-3-step" data-row="martingale">Not Allowed</div>
                    </div>
                    {/* Row 17: Grid Trading */}
                    <div className="bb-comp-row cols-syn">
                        <div className="bb-comp-label">Grid Trading</div>
                        <div className="bb-comp-cell" data-product="synthetic-demo" data-row="gridTrading">Not Allowed</div>
                        <div className="bb-comp-cell" data-product="synthetic-instant" data-row="gridTrading">Not Allowed</div>
                        <div className="bb-comp-cell" data-product="synthetic-instant-core" data-row="gridTrading">Not Allowed</div>
                        <div className="bb-comp-cell active" data-product="synthetic-1-step" data-row="gridTrading" style={{ background: '#a855f706' } as React.CSSProperties}>Not Allowed</div>
                        <div className="bb-comp-cell" data-product="synthetic-2-step" data-row="gridTrading">Not Allowed</div>
                        <div className="bb-comp-cell" data-product="synthetic-3-step" data-row="gridTrading">Not Allowed</div>
                    </div>
                    {/* Row 18: Excessive Scalping */}
                    <div className="bb-comp-row cols-syn bb-comp-row--striped">
                        <div className="bb-comp-label">Excessive Scalping</div>
                        <div className="bb-comp-cell" data-product="synthetic-demo" data-row="scalping">HARD BREACH: Repeated Behavior</div>
                        <div className="bb-comp-cell" data-product="synthetic-instant" data-row="scalping">HARD BREACH: Repeated Behavior</div>
                        <div className="bb-comp-cell" data-product="synthetic-instant-core" data-row="scalping">HARD BREACH: Repeated Behavior</div>
                        <div className="bb-comp-cell active" data-product="synthetic-1-step" data-row="scalping" style={{ background: '#a855f706' } as React.CSSProperties}>HARD BREACH: Repeated Behavior</div>
                        <div className="bb-comp-cell" data-product="synthetic-2-step" data-row="scalping">HARD BREACH: Repeated Behavior</div>
                        <div className="bb-comp-cell" data-product="synthetic-3-step" data-row="scalping">HARD BREACH: Repeated Behavior</div>
                    </div>
                    {/* Row 19: Copy Trading Between Own Accounts */}
                    <div className="bb-comp-row cols-syn">
                        <div className="bb-comp-label">Copy Trading Between Own Accounts</div>
                        <div className="bb-comp-cell" data-product="synthetic-demo" data-row="ownCopyTrading">Yes</div>
                        <div className="bb-comp-cell" data-product="synthetic-instant" data-row="ownCopyTrading">Yes</div>
                        <div className="bb-comp-cell" data-product="synthetic-instant-core" data-row="ownCopyTrading">Yes</div>
                        <div className="bb-comp-cell active" data-product="synthetic-1-step" data-row="ownCopyTrading" style={{ background: '#a855f706' } as React.CSSProperties}>Yes</div>
                        <div className="bb-comp-cell" data-product="synthetic-2-step" data-row="ownCopyTrading">Yes</div>
                        <div className="bb-comp-cell" data-product="synthetic-3-step" data-row="ownCopyTrading">Yes</div>
                    </div>
                    {/* Row 20: Ext. Signal / Copy Trading */}
                    <div className="bb-comp-row cols-syn bb-comp-row--striped">
                        <div className="bb-comp-label">Ext. Signal / Copy Trading</div>
                        <div className="bb-comp-cell" data-product="synthetic-demo" data-row="copyTrading" style={{ color: '#adadad', fontWeight: '400' } as React.CSSProperties}>No</div>
                        <div className="bb-comp-cell" data-product="synthetic-instant" data-row="copyTrading" style={{ color: '#adadad', fontWeight: '400' } as React.CSSProperties}>No</div>
                        <div className="bb-comp-cell" data-product="synthetic-instant-core" data-row="copyTrading" style={{ color: '#adadad', fontWeight: '400' } as React.CSSProperties}>No</div>
                        <div className="bb-comp-cell active" data-product="synthetic-1-step" data-row="copyTrading" style={{ color: '#adadad', fontWeight: '400', background: '#a855f706' } as React.CSSProperties}>No</div>
                        <div className="bb-comp-cell" data-product="synthetic-2-step" data-row="copyTrading" style={{ color: '#adadad', fontWeight: '400' } as React.CSSProperties}>No</div>
                        <div className="bb-comp-cell" data-product="synthetic-3-step" data-row="copyTrading" style={{ color: '#adadad', fontWeight: '400' } as React.CSSProperties}>No</div>
                    </div>
                </div>{/* /#compTable-synthetic */}

            </div>{/* /#compTable */}
    </>
  );
}
