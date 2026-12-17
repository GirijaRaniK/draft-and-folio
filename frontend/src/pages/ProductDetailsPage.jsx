
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import "./ProductDetailsPage.css";

const product = {
  name: "Premium Reusable Notebook",
  price: 499,
  oldPrice: 699,
  image: "/images/reusable-books.jpeg",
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
        <div className="product-details-image">
          <img src={product.image} alt={product.name} />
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

          <p className="product-note">
            Think on paper. Connect with tech. Create beyond the page.
          </p>
        </div>
      </div>
    </main>
  );
}

export default ProductDetailsPage;
