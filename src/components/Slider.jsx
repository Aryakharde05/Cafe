import React from "react";
import "./Slider.css";

function Slider() {
  const slides = [
    {
      id: 1,
      img: "/imgs/cafe-bg.jpg",
      caption: "Welcome to Cafe Cloud 9",
      subCaption: "Experience the finest coffee, meals & desserts in Ratnagiri",
      isHero: true,
    },
    { id: 2, img: "/imgs/coffee.jpg", caption: "Freshly Brewed Coffee" },
    { id: 3, img: "/imgs/pizza.jpg", caption: "Delicious Burgers & Pizza" },
    { id: 4, img: "/imgs/dessert.jpg", caption: "Sweet Desserts to Delight" },
  ];

  return (
    <div className="slider-wrapper">
      {slides.map((slide) => (
        <div
          key={slide.id}
          className="slider"
          style={{ backgroundImage: `url(${slide.img})` }}
        >
          <div className="overlay"></div>

          {slide.isHero && (
            <div className="slider-hero-content text-center">
              <h1>{slide.caption}</h1>
              <p>{slide.subCaption}</p>
              <a href="/menu" className="btn-hero">
                Explore Menu
              </a>
            </div>
          )}

          {!slide.isHero && (
            <div className="slider-caption">
              <h2>{slide.caption}</h2>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default Slider;
