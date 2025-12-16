import React from "react";
import './AboutUs.css';

function AboutUs() {
  return (
    <div className="bol">
      <div className="content">
        <marquee className="marq" behavior="scroll" direction="left">
          Balancing Crypto Market – 24/7 Liquidity – 170+ Crypto Assets – 25+ Exchanges
        </marquee>

        <h1 className="title">Balancing</h1>
        <h1 className="title">Crypto Market</h1>

        <p className="text">Our fully automated proprietary quantitative trading software</p>
        <p className="text">provides 24/7 liquidity to 170+ crypto assets across 25+</p>
        <p className="text">centralized spot and derivative crypto exchanges</p>

        <button className="btn">GET IN TOUCH</button>
      </div>




      <div className="about-gravity-container">
      <header className="about-header">
        <h1>About Gravity Team</h1>
        <p>
          At Gravity Team, we are on the mission to balance the supply and demand across crypto markets worldwide. We are a crypto native market maker founded by traders, developers, and innovators who are strong believers and supporters of the future of decentralization and digital assets.
        </p>
      </header>

      <div className="stats-grid">
        <div className="stat-item">
          <h2>~$100 billion</h2>
          <p>cumulative trading volume to date</p>
        </div>
        <div className="stat-item highlight">
          <h2>0.8%</h2>
          <p>of the global crypto spot trading volume</p>
        </div>
        <div className="stat-item">
          <h2>~30</h2>
          <p>Gravity Teammates (& growing)</p>
        </div>
        <div className="stat-item">
          <h2>25+</h2>
          <p>leading global and local crypto exchanges</p>
        </div>
        <div className="stat-item">
          <h2>2017</h2>
          <p>start, crypto-natives</p>
        </div>
        <div className="stat-item">
          <h2>1,200+</h2>
          <p>crypto-asset pairs</p>
        </div>
        <div className="stat-item">
          <h2>24/7</h2>
          <p>liquidity</p>
        </div>
        <div className="stat-item">
          <h2>5 billion+</h2>
          <p>trades done to date</p>
        </div>
      </div>
    </div>
    </div>
  );
}

export default AboutUs;
