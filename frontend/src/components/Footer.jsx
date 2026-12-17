
import { Link } from "react-router-dom";
import brandLogo from "../assets/brand.png";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer" id="contact">

      <div className="footer-main">

        <div className="footer-brand">
          <img src={brandLogo} alt="Draft & Folio" />
          <p>THINK · CONNECT · CREATE</p>
        </div>

        <div className="footer-column">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/#about">About Us</Link>
          <Link to="/#collections">Collections</Link>
          <Link to="/#contact">Contact</Link>
        </div>

        <div className="footer-column">
          <h3>Customer Care</h3>
          <a href="#contact">FAQs</a>
          <a href="#contact">Shipping Policy</a>
          <a href="#contact">Return Policy</a>
          <a href="#contact">Track Order</a>
        </div>

        <div className="footer-column">
          <h3>Follow Us</h3>
          <div className="social-links">
            <a href="#contact">f</a>
            <a href="#contact">◎</a>
            <a href="#contact">▶</a>
            <a href="#contact">p</a>
          </div>
        </div>

        <div className="footer-tagline">
          <p>More than stationery...</p>
          <p>A smarter way to create.</p>
          <span></span>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Draft & Folio. All rights reserved.</p>
        <p>
          Designed with <span>♥</span> for learners, creators and dreamers.
        </p>
      </div>

    </footer>
  );
}

export default Footer;
