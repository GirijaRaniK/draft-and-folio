
import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import brandLogo from "../assets/brand.png";
import "./Header.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, loading } = useAuth();

  const scrollToSection = (sectionId) => {
    if (window.location.pathname !== "/") {
      window.location.href = `/#${sectionId}`;
      return;
    }

    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
    });

    setMenuOpen(false);
  };

  return (
    <header className="site-header">

      {/* MOBILE MENU BUTTON */}
      <button
        className="menu-toggle"
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* BRAND LOGO */}
      <Link to="/" className="brand" onClick={() => setMenuOpen(false)}>
        <img src={brandLogo} alt="Draft & Folio" />
      </Link>

      {/* NAVIGATION */}
      <nav className={`main-nav ${menuOpen ? "mobile-open" : ""}`}>

        <Link
          className="active"
          to="/"
          onClick={() => setMenuOpen(false)}
        >
          Home
        </Link>

        <a
          href="/#about"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("about");
          }}
        >
          About Us
        </a>

        <a
          href="/#collections"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("collections");
          }}
        >
          Collections
        </a>

        <a
          href="/#blog"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("blog");
          }}
        >
          Blog
        </a>

        <a
          href="/#contact"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("contact");
          }}
        >
          Contact
        </a>

      </nav>

      {/* HEADER ICONS */}
      <div className="header-icons">

        {/* SEARCH */}
        <button aria-label="Search" title="Search">
          <svg viewBox="0 0 24 24">
            <circle cx="10.8" cy="10.8" r="6.5" />
            <path d="m16 16 5 5" />
          </svg>
        </button>

        {/* CUSTOMER / LOGIN */}
        {!loading && (
          <Link
            to={user ? "/dashboard" : "/login"}
            aria-label={user ? "My Account" : "Login"}
            title={user ? "My Account" : "Login"}
          >
            <svg viewBox="0 0 24 24">
              <circle cx="12" cy="7.5" r="4" />
              <path d="M4 21c0-4.2 3.5-7 8-7s8 2.8 8 7" />
            </svg>
          </Link>
        )}

        {/* SHOPPING CART - ONLY AFTER LOGIN */}
        {!loading && user && (
          <Link
            to="/cart"
            className="cart-icon"
            aria-label="Shopping cart"
            title="Shopping cart"
          >
            <svg viewBox="0 0 24 24">
              <path d="M2 3h2l2.5 12h12l3-9H5" />
              <circle cx="9" cy="20" r="1.5" />
              <circle cx="18" cy="20" r="1.5" />
            </svg>
            <span>0</span>
          </Link>
        )}

      </div>

    </header>
  );
}

export default Header;
