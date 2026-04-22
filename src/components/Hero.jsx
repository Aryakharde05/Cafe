import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <div className="hero-section">
      <div className="hero-overlay"></div>
      <div className="hero-content text-center">
        <h1>Welcome to Cafe Cloud 9</h1>
        <p>Experience the finest coffee, delicious meals, and desserts in Ratnagiri.</p>
        <a href="/menu" className="btn-hero">Explore Menu</a>
      </div>
    </div>
  );
}

export default Hero;
