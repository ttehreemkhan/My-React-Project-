import React from "react";
import Solana from "../images/solana.png";
import Solana1 from "../images/solana1.png";
import Token from "../images/token4.png";
import Work1 from "../images/work1.png";
import Work2 from "../images/work2.png";
import Work3 from "../images/work3.png";
import Work4 from "../images/work4.png";
import bitkub from "../images/bitkub.png";

import "./WorkWithUs.css";

function WorkwithUs() {
  return (
    <div className="work-section">

      {/* TOP FLOATING ICONS + GLOW */}
      <div className="top-glow">
  <div className="icon-wrapper">
    <img src={Solana} className="float-icon icon1" />
    <img src={Solana1} className="float-icon icon2" />
    <img src={Token} className="float-icon icon3" />
  </div>
</div>


      {/* LEFT TITLE + PARTNER LOGOS */}
      <div className="partners-row">
        
        <h1 className="partners-title">Our Partners<br />& Friends</h1>

        <div className="partners-grid">
          <img src={Work1} />
          <img src={Work2} />
          <img src={Work3} />
          <img src={Work4} />
        </div>
      </div>

      {/* TESTIMONIAL SECTION */}
      <div className="testimonial">
        <h2>We are in a good company</h2>
        <p className="sub-text">
          Our partnerships have delivered great value to our projects and we’re happy
          to share some of their feedback below
        </p>

        <p className="review-text">
          Since 2019, Gravity team has been an astounding market maker for Bitkub.
          They have proven themselves to be one of the most consistent, committed and
          driven market makers on our exchange. Gravity Team has contributed high-quality
          volume and has proven to be very reliable and trustworthy partner. We strongly
          advocate Gravity Team as they have been an indispensable part of our
          market-making team.
        </p>

        <p className="ceo">
          Co-founder & CEO of Bitkub <img src={bitkub} width="90" />
        </p>
      </div>

    </div>
  );
}

export default WorkwithUs;
