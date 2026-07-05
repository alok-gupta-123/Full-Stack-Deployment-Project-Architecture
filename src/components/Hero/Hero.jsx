import { Link } from "react-router-dom";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <span className="hero-tag">🔥 Summer Sale 2026</span>

          <h1>
            Shop Smarter,
            <br />
            Live Better.
          </h1>

          <p>
            Discover thousands of quality products with amazing deals,
            fast delivery, and secure shopping—all in one place.
          </p>

          <Link to="/products" className="hero-btn">
            Shop Now
          </Link>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800"
            alt="Shopping"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;