import React from 'react'
import Header from '../Components/Header'

const Market = () => {
  return (
    <>
    <Header/>
    <h2 className='text-light text-center mt-5'><i className="fa-solid fa-chart-column text-success"></i> Market Overview</h2>
    <p className='px-md-5 px-3 news py-md-4 py-2 text-secondary' style={{textAlign:'justify'}}>Global markets closed the quarter on a noticeably firmer footing, supported by a combination of easing inflation pressures, improving corporate earnings, and steady liquidity inflows across major asset classes. The S&P 500 climbed 2.8%, driven largely by strong performance in large-cap tech and financials, while the NASDAQ advanced 3.4% as semiconductor and AI-related stocks continued to outperform expectations. European indices posted more modest, but still positive gains, averaging 1.9%, as the region benefited from stable energy prices and signs of gradual economic recovery in Germany and France. Asian markets were mixed; Japan’s Nikkei held near record highs, while Chinese markets experienced mild volatility due to uneven manufacturing data and continued regulatory uncertainties. <br />

Bond markets saw a meaningful shift in tone, with yields retreating by 14–22 basis points across major economies. This adjustment reflected broad confidence that inflation is steadily cooling, with global averages easing to around 2.5%, the lowest reading in nearly two years. Traders grew increasingly convinced that central banks are nearing the end of their tightening cycles, with the probability of a policy shift by late Q2 rising to almost 70% according to several rate futures models. This shift in expectations brought greater stability to fixed-income portfolios and reduced near-term volatility across sovereign curves. <br />

Commodity markets delivered a mixed narrative. Oil prices hovered between $82 and $86 per barrel, driven by short-term supply constraints from production cuts and rising seasonal demand. Gold surged to $2,145, marking a seven-month high as investors sought safety amid geopolitical tensions in Eastern Europe and the Middle East. Industrial metals such as copper and aluminum fluctuated throughout the quarter as global manufacturing activity struggled to find consistent momentum, though analysts note that supply-side constraints could provide medium-term support. <br />

Crypto markets registered moderate but notable strength. Bitcoin approached the $69,000 mark, fueled by sustained ETF inflows and a rise in institutional accumulation. Ethereum and mid-cap altcoins also posted gains, supported by increased developer activity and improving sentiment around long-term blockchain adoption. Market depth across major crypto exchanges improved by nearly 12%, suggesting stronger liquidity conditions compared to the previous quarter. <br />

Volatility across global markets remained relatively contained, with the VIX drifting near 13–14, signaling measured investor confidence despite ongoing global uncertainties. Sector rotation became increasingly visible, with capital moving out of defensive sectors such as utilities and into growth-oriented segments like AI, cloud computing, and advanced manufacturing. Corporate earnings guidance for the upcoming quarter also trended more positive, with nearly 62% of companies raising their outlooks, particularly in the tech and healthcare sectors. <br />

Overall, markets remain constructive but cautious. Investors are closely tracking central bank communications, key inflation releases, and revisions to corporate earnings forecasts to evaluate near-term momentum. While risks remain — including geopolitical tensions, supply chain fluctuations, and uneven global growth — the broader economic landscape shows signs of stabilization. If current disinflation patterns continue and earnings remain resilient, global markets may be positioned for a stronger, more sustained upward trend in the second half of the year.</p>
    <div className='d-flex justify-content-center mt-5'>
        
            <div style={{width:'50%',border:'solid 1px rgba(255, 250, 250, 0.15)',borderRadius:'30px'}} className='market'>
                <div className='d-flex justify-content-around align-items-center mt-5'>
                    <h6 className='text-light opacity-75 fw-normal'>S&P 500</h6>
                    <h6 className='text-light'>5,321.41</h6>
                    <h6 className='text-success fw-normal'><i className="fa-solid fa-arrow-trend-up"></i> +1.23%</h6>
                </div>
                <hr />
                <div className='d-flex justify-content-around align-items-center mt-4'>
                    <h6 className='text-light opacity-75 fw-normal'>NASDAQ</h6>
                    <h6 className='text-light'>16,742.39</h6>
                    <h6 className='text-success fw-normal'><i className="fa-solid fa-arrow-trend-up"></i> +1.87%</h6>
                </div>
                <hr />
                <div className='d-flex justify-content-around align-items-center mt-4'>
                    <h6 className='text-light opacity-75 fw-normal'>DOW</h6>
                    <h6 className='text-light'>39,512.84</h6>
                    <h6 className='text-danger fw-normal'><i className="fa-solid fa-arrow-trend-down"></i> -0.32%</h6>
                </div>
                <hr />
                <div className='d-flex justify-content-around align-items-center mt-4'>
                    <h6 className='text-light opacity-75 fw-normal'>BTC/USD</h6>
                    <h6 className='text-light'>67,842.50</h6>
                    <h6 className='text-success fw-normal'><i className="fa-solid fa-arrow-trend-up"></i> +3.41%</h6>
                </div>
                <hr />
                <div className='d-flex justify-content-around align-items-center mt-4'>
                    <h6 className='text-light opacity-75 fw-normal'>EUR/USD</h6>
                    <h6 className='text-light'>1.0847</h6>
                    <h6 className='text-danger fw-normal'><i className="fa-solid fa-arrow-trend-down"></i> - 0.15%</h6>
                </div>
                <hr />
                <div className='d-flex justify-content-around align-items-center mt-4'>
                    <h6 className='text-light opacity-75 fw-normal'>GOLD</h6>
                    <h6 className='text-light'>2,341.20</h6>
                    <h6 className='text-success fw-normal'><i className="fa-solid fa-arrow-trend-up"></i> +0.67%</h6>
                </div>
                <hr />
            </div>
        </div>
    </>
  )
}

export default Market