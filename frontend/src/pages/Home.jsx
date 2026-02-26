import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">

      {/* HERO SECTION */}
      <div className="hero">
        <div className="hero-content">
          <h1>Glow Naturally With GlowSkin</h1>
          <p>
            Discover premium skincare crafted for radiant, healthy skin.
          </p>
          <Link to="/products">
            <button className="hero-btn">Shop Now</button>
          </Link>
        </div>
      </div>

      {/* FEATURE SECTION */}
      <div className="features">
        <h2>Why Choose GlowSkin?</h2>

        <div className="feature-grid">
          <div className="feature-card">
            <h3>🌿 Natural Ingredients</h3>
            <p>Safe, dermatologically tested botanical formulas.</p>
          </div>

          <div className="feature-card">
            <h3>✨ Visible Results</h3>
            <p>Clinically proven to improve skin texture and glow.</p>
          </div>

          <div className="feature-card">
            <h3>🚚 Fast Delivery</h3>
            <p>Quick and secure shipping across India.</p>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Home;