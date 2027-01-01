
import brandLogo from "./assets/brand.png";
import { useState } from "react";
import { Link, Routes, Route } from "react-router-dom";
import CollectionPage from "./pages/CollectionPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import Layout from "./components/Layout";
import RegisterPage from "./pages/RegisterPage";

const collections = [
  {
    title: "Reusable Books",
    slug: "reusable-books",
    image: "/images/reusable-books1.png",
  },
  {
    title: "Practice Systems",
    slug: "practice-systems",
    image: "/images/practice-systems.jpeg",
  },
  {
    title: "Smart OCR Books",
    slug: "smart-ocr-books",
    image: "/images/smart-ocr-books.jpeg",
  },
  {
    title: "Phygital Books",
    slug: "phygital-books",
    image: "/images/phygital-books.jpeg",
  },
  {
    title: "Multi-Paper Kits",
    slug: "multi-paper-kits",
    image: "/images/multi-paper-kits.jpeg",
  },
  {
    title: "3D Anaglyph Books",
    slug: "anaglyph-books",
    image: "/images/anaglyph-books.jpeg",
  },
];

const products = [
  {
    name: "Premium Reusable Notebook",
    price: "₹499",
    oldPrice: "₹699",
    image: "/images/premium-reusable-book.png",
  },
  {
    name: "Smart OCR Notebook",
    price: "₹699",
    oldPrice: "₹899",
    image: "/images/ocr-book.png",
  },
  {
    name: "Daily Practice Book",
    price: "₹399",
    oldPrice: "₹599",
    image: "/images/practice-book.png",
  },
  {
    name: "Creative Paper Kit",
    price: "₹299",
    oldPrice: "₹399",
    image: "/images/creative-paper-kit.png",
  },
];

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
    });

    setMenuOpen(false);
  };
  return (
    <>

      {/* HEADER + HERO BACKGROUND */}
      <div className="hero-shell">


        {/* HEADER */}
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

          {/* LOGO */}
          <a href="/" className="brand">
            <img src={brandLogo} alt="Draft & Folio" />
          </a>

          {/* NAVIGATION */}

          <nav className={`main-nav ${menuOpen ? "mobile-open" : ""}`}>
            <a
              className="active"
              href="/"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
                setMenuOpen(false);
              }}
            >
              Home
            </a>

            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("about");
              }}
            >
              About Us
            </a>

            <a
              href="#collections"
              className="collections-link"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("collections");
              }}
            >
              Collections
            </a>

            <a
              href="#blog"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("blog");
              }}
            >
              Blog
            </a>

            <a
              href="#contact"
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

            <button aria-label="Search">
              <svg viewBox="0 0 24 24">
                <circle cx="10.8" cy="10.8" r="6.5" />
                <path d="m16 16 5 5" />
              </svg>
            </button>

            <button aria-label="Account">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="7.5" r="4" />
                <path d="M4 21c0-4.2 3.5-7 8-7s8 2.8 8 7" />
              </svg>
            </button>

            <button className="cart-icon" aria-label="Shopping cart">
              <svg viewBox="0 0 24 24">
                <path d="M2 3h2l2.5 12h12l3-9H5" />
                <circle cx="9" cy="20" r="1.5" />
                <circle cx="18" cy="20" r="1.5" />
              </svg>
              <span>0</span>
            </button>

          </div>
        </header>


        {/* HERO */}
        <section className="hero">
          <div className="hero-content">

            {/* <p className="hero-subtitle">
              THINK · CONNECT · CREATE
            </p> */}

            <h1>
              Ideas Begin on Paper.
              <br />
              Possibilities Go Beyond.
            </h1>

            <p className="hero-description">
              Discover thoughtfully designed books, creative stationery
              <br className="desktop-break" />
              and smart connected experiences.
            </p>

            <button
              className="hero-button"
              onClick={() => scrollToSection("collections")}
            >
              Explore Collections <span>→</span>
            </button>

          </div>
        </section>

      </div>

      {/* COLLECTIONS */}
      <section className="collections section" id="collections">

        <div className="section-heading">
          <span></span>
          <h2>Our <strong>Collections</strong></h2>
          <span></span>
        </div>

        <div className="collection-grid">
          {collections.map((item) => (
            <Link
              to={`/collections/${item.slug}`}
              className="collection-card"
              key={item.title}
            >
              {/* COLLECTION IMAGE */}
              <div className="collection-image">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                ) : (
                  <div className="collection-placeholder">
                    <span>{item.icon}</span>
                  </div>

                )}
              </div>

              {/* COLLECTION NAME */}
              <div className="collection-info">
                <h3>{item.title}</h3>

                <p>
                  Shop Now <span>→</span>
                </p>
              </div>

            </Link>
          ))}
        </div>

      </section>

      {/* BENEFITS */}
      <section className="benefits">

        <div className="benefit">
          <span className="benefit-icon">♧</span>
          <div>
            <h3>Free Shipping</h3>
            <p>On Orders Above ₹999</p>
          </div>
        </div>

        <div className="benefit">
          <span className="benefit-icon">♢</span>
          <div>
            <h3>Secure Payments</h3>
            <p>100% Secure & Safe</p>
          </div>
        </div>

        <div className="benefit">
          <span className="benefit-icon">☏</span>
          <div>
            <h3>Dedicated Support</h3>
            <p>We're Here to Help</p>
          </div>
        </div>

        <div className="benefit">
          <span className="benefit-icon">☆</span>
          <div>
            <h3>Easy Returns</h3>
            <p>Hassle-Free Returns</p>
          </div>
        </div>

      </section>

      {/* FEATURED PRODUCTS */}
      <section className="featured section" id="products">

        <div className="section-heading">
          <span></span>
          <h2>Featured <strong>Products</strong></h2>
          <span></span>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.name}>

              <div className="product-image">
                <img
                  src={product.image}
                  alt={product.name}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />

                <button className="wishlist" aria-label="Add to wishlist">
                  ♡
                </button>
              </div>

              <div className="product-info">
                <h3>{product.name}</h3>

                <div className="product-price">
                  <strong>{product.price}</strong>
                  <del>{product.oldPrice}</del>
                </div>

                <button className="add-cart">
                  🛒 Add to Cart
                </button>
              </div>

            </article>
          ))}
        </div>

      </section>

      {/* NEWSLETTER */}
      <section className="newsletter" id="about">

        <div className="newsletter-text">
          <span className="newsletter-icon">✉</span>

          <div>
            <h2>Stay Inspired</h2>
            <p>Get the latest collections, offers and creative ideas.</p>
          </div>
        </div>

        <form
          className="newsletter-form"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="email"
            placeholder="Enter your email address"
            required
          />
          <button type="submit">Subscribe</button>
        </form>

      </section>

      {/* FOOTER
      <footer className="footer" id="contact">

        <div className="footer-main">

          <div className="footer-brand">
            <img src={brandLogo} alt="Draft & Folio" />
            <p>THINK · CONNECT · CREATE</p>
          </div>

          <div className="footer-column">
            <h3>Quick Links</h3>
            <a href="/">Home</a>
            <a href="#about">About Us</a>
            <a href="#collections">Collections</a>
            <a href="#contact">Contact</a>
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

      </footer> */}

    </>
  );
}


export default function App() {
  return (
    <Routes>

      <Route
        path="/"
        element={
          <Layout headerInsideContent={true}>
            <HomePage />
          </Layout>
        }
      />

      <Route
        path="/collections/:category"
        element={
          <Layout>
            <CollectionPage />
          </Layout>
        }
      />

      <Route
        path="/products/:productId"
        element={
          <Layout>
            <ProductDetailsPage />
          </Layout>
        }
      />

      <Route
        path="/register"
        element={
          <Layout>
            <RegisterPage />
          </Layout>
        }
      />

    </Routes>
  );
}

