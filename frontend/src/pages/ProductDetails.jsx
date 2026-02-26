import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getSingleProduct } from "../services/productService";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { addToCart } = useCart();
  const { wishlistItems, addToWishlist, removeFromWishlist } = useWishlist();

  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      const data = await getSingleProduct(id);
      setProduct(data);
    };
    fetchProduct();
  }, [id]);

  const addToCartHandler = () => {
    addToCart(product);
    navigate("/cart");
  };

  const isInWishlist = wishlistItems.some(
    (item) => item._id === product?._id
  );

  const wishlistHandler = () => {
    if (isInWishlist) {
      removeFromWishlist(product._id);
    } else {
      addToWishlist(product);
    }
  };

  if (!product) return <h2>Loading...</h2>;

  return (
    <div className="details-container">
      <div className="details-left">
        <img src={product.image} alt={product.name} />
      </div>

      <div className="details-right">
        <h2>{product.name}</h2>

        <p className="brand">Brand: {product.brand}</p>
        <p className="category">Category: {product.category}</p>

        <p className="rating">
          ⭐ {product.rating} ({product.numReviews} reviews)
        </p>

        <h3 className="price">₹{product.price}</h3>

        <p className="description">{product.description}</p>

        {product.countInStock > 0 ? (
          <p className="stock in">In Stock ({product.countInStock})</p>
        ) : (
          <p className="stock out">Out of Stock</p>
        )}

        {/* CART BUTTON */}
        <button
          className="add-btn"
          disabled={product.countInStock === 0}
          onClick={addToCartHandler}
        >
          Add to Cart
        </button>

        {/* WISHLIST BUTTON */}
        <button
          className="wishlist-btn"
          onClick={wishlistHandler}
          style={{
            marginTop: "10px",
            background: isInWishlist ? "#ff4d6d" : "#f0f0f0",
            color: isInWishlist ? "white" : "#333"
          }}
        >
          {isInWishlist ? "❤️ Remove from Wishlist" : "🤍 Add to Wishlist"}
        </button>
      </div>
    </div>
  );
}

export default ProductDetails;