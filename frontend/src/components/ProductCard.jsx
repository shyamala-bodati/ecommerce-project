import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />

      <h3>{product.name}</h3>
      <p className="brand">{product.brand}</p>

      <p className="price">₹{product.price}</p>

      <p className="rating">
        ⭐ {product.rating} ({product.numReviews})
      </p>

      <Link to={`/product/${product._id}`}>
        <button>View Details</button>
      </Link>
    </div>
  );
}

export default ProductCard;