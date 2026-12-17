
import { useParams, Link } from "react-router-dom";
import "./CollectionPage.css";

const products = [
  {
    id: 1,
    name: "Premium Reusable Notebook",
    price: "₹499",
    oldPrice: "₹699",
    image: "/images/reusable-books.jpeg",
  },
  {
    id: 2,
    name: "Reusable Daily Planner",
    price: "₹399",
    oldPrice: "₹599",
    image: "/images/practice-systems.jpeg",
  },
];

function CollectionPage() {
  const { category } = useParams();

  const collectionName = category
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return (
    <main className="collection-page">
      <div className="collection-page-heading">
        <Link to="/">Home</Link>
        <span> / </span>
        <span>{collectionName}</span>

        <h1>{collectionName}</h1>
        <p>
          Explore thoughtfully designed products from our collection.
        </p>
      </div>

      <div className="collection-products">
        {products.map((product) => (
          <article className="product-card" key={product.id}>
            <div className="product-image">
              <img src={product.image} alt={product.name} />
            </div>

            <div className="product-info">
              <h3>{product.name}</h3>

              <div className="product-price">
                <strong>{product.price}</strong>
                <del>{product.oldPrice}</del>
              </div>

              <Link
                to={`/products/${product.id}`}
                className="add-cart"
                >
                View Product →
                </Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}

export default CollectionPage;
