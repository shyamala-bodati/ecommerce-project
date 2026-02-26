import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Wishlist() {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  return (
    <div className="page-wrapper">
      <h2 className="page-title">Your Wishlist</h2>

      {wishlistItems.length === 0 ? (
        <div className="empty-box">
          <h3>Your Wishlist is Empty ❤️</h3>
          <p>Save items you love for later</p>
          <button
            className="primary-btn"
            onClick={() => navigate("/products")}
          >
            Explore Products
          </button>
        </div>
      ) : (
        <div className="wishlist-grid">
          {wishlistItems.map((item) => (
            <div key={item._id} className="wishlist-card">

              <img src={item.image} alt={item.name} />

              <h3>{item.name}</h3>
              <p className="wishlist-price">₹{item.price}</p>

              <div className="wishlist-actions">
                <button
                  className="move-btn"
                  onClick={() => addToCart(item)}
                >
                  Move to Cart
                </button>

                <button
                  className="remove-btn"
                  onClick={() => removeFromWishlist(item._id)}
                >
                  Remove
                </button>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Wishlist;