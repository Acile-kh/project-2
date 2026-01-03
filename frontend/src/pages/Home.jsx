import React from "react";
import "../styles/main.css";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home-container">
      <section className="hero-section">
        <div className="hero-content">
          <h1>Welcome to <span className="brand-name">Tasty Bites</span></h1>
          <p>
            Discover delicious meals crafted with love and the finest ingredients.
            From juicy burgers to fresh salads — we bring flavor to your table.
          </p>
          <Link to="/menu">
            <button className="cta-button">Explore Our Menu 🍽️</button>
          </Link>
        </div>
        <div className="hero-image">
          <img src="/images/hero-food.jpeg" alt="Delicious food" />
        </div>
      </section>

      <section className="features-section">
        <h2>Why Choose Us?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <img src="/images/fresh.jpeg" alt="Fresh ingredients" />
            <h3>Fresh Ingredients</h3>
            <p>We use only the freshest produce and high-quality ingredients.</p>
          </div>
          <div className="feature-card">
            <img src="/images/chef.jpeg" alt="Chef" />
            <h3>Expert Chefs</h3>
            <p>Our chefs craft every meal with passion and creativity.</p>
          </div>
          <div className="feature-card">
           <img src="/images/delivery.jpeg" alt="Delivery" />
            <h3>Fast Delivery</h3>
            <p>Hot and tasty — delivered right to your doorstep.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
