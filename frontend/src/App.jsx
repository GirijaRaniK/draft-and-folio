import { Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Dashboard from "./pages/dashboard/Dashboard";
import { Link, Routes, Route } from "react-router-dom";

import CollectionPage from "./pages/CollectionPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import Layout from "./components/Layout";

// COLLECTIONS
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

// FEATURED PRODUCTS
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


function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <p>Loading...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

// =========================================
// HOME PAGE
// =========================================

function HomePage() {

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <>

      {/* HERO SECTION */}
      <div className="hero-shell">

        <section className="hero">

          <div className="hero-content">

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
          <h2>
            Our <strong>Collections</strong>
          </h2>
          <span></span>
        </div>

        <div className="collection-grid">

          {collections.map((item) => (
            <Link
              to={`/collections/${item.slug}`}
              className="collection-card"
              key={item.title}
            >

              <div className="collection-image">
                <img
                  src={item.image}
                  alt={item.title}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </div>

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
          <h2>
            Featured <strong>Products</strong>
          </h2>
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

                <button
                  className="wishlist"
                  aria-label="Add to wishlist"
                >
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
            <p>
              Get the latest collections, offers and creative ideas.
            </p>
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

          <button type="submit">
            Subscribe
          </button>

        </form>

      </section>

    </>
  );
}

// =========================================
// MAIN APP ROUTES
// =========================================

export default function App() {

  return (

    <Routes>

      {/* HOME */}
      <Route
        path="/"
        element={
          <Layout>
            <HomePage />
          </Layout>
        }
      />

      {/* COLLECTIONS */}
      <Route
        path="/collections/:category"
        element={
          <Layout>
            <CollectionPage />
          </Layout>
        }
      />

      {/* PRODUCT DETAILS */}
      <Route
        path="/products/:productId"
        element={
          <Layout>
            <ProductDetailsPage />
          </Layout>
        }
      />

      {/* REGISTER */}
      <Route
        path="/register"
        element={
          <Layout>
            <RegisterPage />
          </Layout>
        }
      />

      {/* LOGIN */}
      <Route
        path="/login"
        element={
          <Layout>
            <LoginPage />
          </Layout>
        }
      />

      {/* DASHBOARD - LOGIN REQUIRED */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Layout>
              <Dashboard />
            </Layout>
          </ProtectedRoute>
        }
      />

    </Routes>

  );
}
