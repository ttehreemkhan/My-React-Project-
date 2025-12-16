import React from 'react';
import './OurServices.css';
import Token1 from '../images/token1.png';
import Token2 from '../images/token2..png';
import Token3 from '../images/token3.png';
import Token4 from '../images/token4.png';
import Mobile from '../images/mobile.png';

export default function OurServices() {
  return (
    <div className="our-services">

      {/* Section 1: Crypto Projects */}
      <div className="section crypto-projects">
        <div className="text-column">
          <h1>Market Making for Crypto Projects</h1>
          <p className="subtitle">Accelerate your token’s journey by boosting its liquidity</p>
          <p className="description">
            We invest in building long-term, sustainable relationships and support our projects
            in their growth journey with our services, industry expertise and network.
          </p>
          <button className="learn-btn">
            Learn more <span>→</span>
          </button>
        </div>

        <div className="graphic-column">
          <div className="graphic-placeholder">
            {/* Four boxes */}
            <div className="box">
              <img src={Token1} alt="Token 1" />
            </div>
            <div className="box">
              <img src={Token2} alt="Token 2" />
            </div>
            <div className="box">
              <img src={Token3} alt="Token 3" />
            </div>
            <div className="box">
              <img src={Token4} alt="Token 4" />
            </div>
          </div>
        </div>
      </div>

      <hr />

      {/* Section 2: Crypto Exchanges */}
      <div className="section crypto-exchanges">
        <div className="graphic-column">
          <img src={Mobile} alt="Mobile App" className="mobile-img" />
        </div>

        <div className="text-column">
          <h1>Market Making for Crypto Exchanges</h1>
          <p className="subtitle">Attract more traders and projects with deep order books & liquidity</p>
          <p className="description">
            Our world-class market making services are proven to help local and emerging exchanges
            win traders and gain market-leading positions of up to 90% market dominance.
          </p>
          <button className="learn-btn">
            Learn more <span>→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
