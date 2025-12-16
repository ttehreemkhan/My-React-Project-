import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Logo from "../images/logo.png";
import "./Header.css";

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="header">
      <nav className="nav-bar">

        <img src={Logo} alt="logo" className="logo" />

        {/* Hamburger Icon */}
        <div className="hamburger" onClick={() => setOpen(!open)}>
          <span></span>
          <span></span>
          <span></span>
        </div>

        <ul className={`nav-links ${open ? "show" : ""}`}>
          <li className={location.pathname === "/about" ? "active" : ""}>
            <Link to="/about">About Us</Link>
          </li>

          <li className={location.pathname === "/services" ? "active" : ""}>
            <Link to="/services">Our Services</Link>
          </li>

          <li className={location.pathname === "/work" ? "active" : ""}>
            <Link to="/work">Work With Us</Link>
          </li>

          <li className={location.pathname === "/blog" ? "active" : ""}>
            <Link to="/blog">Blog</Link>
          </li>

          {/* ⭐ BUTTON inside menu (mobile) */}
          <li className="mobile-btn">
            <button className="contact-btn">
              <span className="dot"></span>
              GET IN TOUCH
            </button>
          </li>
        </ul>

        {/* ⭐ Desktop button (remains outside menu) */}
        <button className="contact-btn desktop-btn">
          <span className="dot"></span>
          GET IN TOUCH
        </button>

      </nav>
    </div>
  );
}

export default Header;
