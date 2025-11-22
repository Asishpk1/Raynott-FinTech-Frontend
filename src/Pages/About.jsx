import React from 'react'
import Header from '../Components/Header'

const About = () => {
    return (
        <>
            <Header />
            <div className='p-md-5 p-3'>
                <h1 className='text-center fw-bold text-light opacity-75'>About Us</h1>
                <p className='text-light opacity-50 mt-md-5 mt-3 news' style={{ textAlign: 'justify' }}>MarketPulse was founded in 2020 with a simple but ambitious idea: make financial intelligence accessible, fast, and genuinely useful for everyday investors. What began as a small experimental dashboard built by three friends during the lockdowns quickly evolved into a full-scale analytics platform trusted by thousands of users across India and beyond. We started by tracking just five market indices using a single backend script running on a rented VPS. Within a year, our user base passed 12,000 monthly active traders, forcing us to scale aggressively and rethink everything from architecture to product focus. <br />

                    Today, MarketPulse operates as a real-time market analysis hub powered by advanced data pipelines, custom-built algorithms, and a globally distributed infrastructure. Our system processes over 3.8 million price updates per day, pulling data from equities, commodities, crypto markets, and macroeconomic feeds. We host our backend on a hybrid setup combining AWS Mumbai, Cloudflare’s global edge network, and a private dedicated server cluster in Hyderabad optimized specifically for low-latency financial streaming. With an average response time of under 38ms, users get the speed they need to act before the market moves. <br />

                    Our mission is straightforward: cut through market noise and deliver clarity. Most financial platforms drown users in jargon, outdated charts, and recycled news. We designed MarketPulse to give traders something they rarely get clean insights, real-time alerts, and data presented in a way that makes sense instantly. Whether you’re a beginner trying to understand market direction or an active trader looking for rapid signals, our platform is built to support smart, confident decision-making. <br />

                    We also believe in transparency and independence. Unlike many competitors, MarketPulse is not backed by large brokerages or media houses that influence reporting. Our primary sponsors include BlueEdge Analytics, NovaQuant Research Labs, and Finorion Capital, all of whom support us without compromising editorial or analytical integrity. Their funding enables us to run high-availability servers, expand our data partnerships, and enhance our machine-learning models—while keeping the platform free for everyday users.</p>

                <p className='text-light opacity-50 news'>Behind the project is a small but deeply committed team operating across Kochi, Bengaluru, and Pune.

                    <ul>
                        <li>Aditya Raman, Lead Quant Engineer — architect of the pricing engine and risk models.</li>
                        <li>Meera Chacko, Head of Data Systems — manages our ingestion pipelines and real-time feeds.</li>
                        <li>Shaan Fernandes, Product & UI — ensures every feature is intuitive and clarity-focused.</li>
                        <li>Rahul Varghese, Infra & DevOps Lead — responsible for uptime, failover, and security.</li>
                        <li>Aaradhya Menon, Research & Macro Insights — curates market reports and economic analysis.</li>
                    </ul>
                </p>

                <p className='text-light opacity-50 news' style={{textAlign:'justify'}}>Looking ahead, we are preparing to launch Predictive Trendlines v2, an AI-driven module trained on eight years of cleaned historical data and 42 market indicators. Our roadmap for 2025–26 includes portfolio heatmaps, personalized risk scoring, and a global macro dashboard designed for users who want a deeper, more strategic view of the markets. We’re also expanding our infrastructure to include a fault-tolerant failover system in Singapore to further reduce latency for international users. <br />

                    MarketPulse exists because ordinary investors deserve tools that are fast, reliable, and intelligently designed. We are committed to building a financial platform that evolves with you—one that helps you understand the market, not get lost in it.</p>
            </div>
        </>
    )
}

export default About