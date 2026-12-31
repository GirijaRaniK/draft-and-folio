
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import "./ProductDetailsPage.css";
import { Truck, ShieldCheck, RefreshCw } from "lucide-react";

// const product = {
//   name: "Premium Reusable Notebook",
//   price: 499,
//   oldPrice: 699,
//   image: "/images/reusable-books.jpeg",
//   description:
//     "A thoughtfully designed reusable notebook for writing, planning and capturing your ideas. Write, wipe and reuse again.",
//   features: [
//     "Reusable wipe-clean pages",
//     "Premium writing experience",
//     "Ideal for everyday notes and planning",
//     "Designed for creative minds",
//   ],
// };

const product = {
  name: "Premium Reusable Notebook",
  price: 499,
  oldPrice: 699,

  images: [
    "/images/reusable-books.jpeg",
    "/images/reusable-books-2.jpeg",
    "/images/reusable-books-3.jpeg",
    "/images/reusable-books-4.jpeg",
  ],

  description:
    "A thoughtfully designed reusable notebook for writing, planning and capturing your ideas. Write, wipe and reuse again.",

  features: [
    "Reusable wipe-clean pages",
    "Premium writing experience",
    "Ideal for everyday notes and planning",
    "Designed for creative minds",
  ],
};

function ProductDetailsPage() {
  const { productId } = useParams();
  const [quantity, setQuantity] = useState(1);
  const [isImagePreviewOpen, setIsImagePreviewOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(
    product.images[0]
  );

  return (
    <main className="product-details-page">
      <div className="product-breadcrumb">
        <Link to="/">Home</Link>
        <span> / </span>
        <Link to="/collections/reusable-books">Reusable Books</Link>
        <span> / </span>
        <span>{product.name}</span>
      </div>

      <div className="product-details-container">
        <div className="product-gallery">

          <div className="product-thumbnails">
            {product.images.map((image, index) => (
              <button
                key={image}
                className={`thumbnail ${selectedImage === image ? "active" : ""
                  }`}
                onClick={() => setSelectedImage(image)}
                aria-label={`View product image ${index + 1}`}
              >
                <img src={image} alt={`${product.name} ${index + 1}`} />
              </button>
            ))}
          </div>

          {/* <div className="product-details-image">
            <img src={selectedImage} alt={product.name} />
          </div> */}

          <div className="product-details-image">
            <img
              src={selectedImage}
              alt={product.name}
              onClick={() => setIsImagePreviewOpen(true)}
            />
          </div>

        </div>

        <div className="product-details-info">
          <span className="product-category">DRAFT & FOLIO COLLECTION</span>

          <h1>{product.name}</h1>

          <div className="product-details-price">
            <strong>₹{product.price}</strong>
            <del>₹{product.oldPrice}</del>
          </div>

          <p className="product-description">
            {product.description}
          </p>

          <h3>Product Features</h3>

          <ul>
            {product.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>

          <div className="quantity-selector">
            <span>Quantity</span>

            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
            >
              −
            </button>

            <span>{quantity}</span>

            <button onClick={() => setQuantity(quantity + 1)}>
              +
            </button>
          </div>

          <button className="add-cart">
            Add to Cart – ₹{product.price * quantity}
          </button>

          <div className="product-trust-section">

            <div className="trust-item">
              <Truck className="trust-icon" />
              <span>Fast Delivery</span>
            </div>

            <div className="trust-item">
              <ShieldCheck className="trust-icon" />
              <span>Secure Payments</span>
            </div>

            <div className="trust-item">
              <RefreshCw className="trust-icon" />
              <span>Easy Returns</span>
            </div>

          </div>

          <p className="product-note">
            Think on paper. Connect with tech. Create beyond the page.
          </p>
        </div>
      </div>
      {isImagePreviewOpen && (
        <div
          className="image-preview-overlay"
          onClick={() => setIsImagePreviewOpen(false)}
        >
          <button
            className="image-preview-close"
            onClick={() => setIsImagePreviewOpen(false)}
            aria-label="Close image preview"
          >
            ×
          </button>

          <img
            src={selectedImage}
            alt={product.name}
            className="image-preview-large"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
      
    </main>
  );
}

export default ProductDetailsPage;
