import React from "react";
import { Link } from "react-router-dom";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>🌱 Fresh From Farm To Your Home</h1>

        <p>
          Buy fresh vegetables, fruits, dairy products, and organic products
          directly from local farmers.
        </p>

        <div className="hero-buttons">
          <Link to="/products">
            <button className="shop-btn">Shop Now</button>
          </Link>

          <Link to="/admin">
            <button className="farmer-btn">Farmer Dashboard</button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;