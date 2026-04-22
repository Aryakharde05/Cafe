
import React from "react";

function About() {
  return (
    <div className="container my-5">
      <div className="row align-items-center">
        <div className="col-md-6 mb-4 mb-md-0">
          <img
            src="imgs/about1.jpg"
            alt="About Us"
            className="img-fluid rounded shadow"
          />
        </div>

        <div className="col-md-6">
          <h2 className="mb-3">About Us</h2>
          <p className="text-muted">
            Welcome to <strong>Cafe Cloud </strong>,Welcome to Cafe Cloud , a cozy retreat where every sip takes you closer to happiness. We believe that coffee is more than just a drink – it’s an experience, a moment of comfort, and a spark of inspiration. At our café, we blend rich flavors, warm ambiance, and heartfelt service to create a space where conversations flow as smoothly as our brews.
          </p>
          <p className="text-muted">
            From handcrafted coffees and refreshing beverages to delightful bites, every item on our menu is designed to bring joy and relaxation. Whether you’re here to work, unwind, or connect with friends, Cafe Cloud 9 is your perfect escape to a little piece of heaven on earth..

          </p>

          <button className="btn btn-primary mt-3">Learn More</button>
        </div>
      </div>

      <div className="row mt-5">
        <div className="col-md-4 text-center">
          <h4>Our Mission</h4>
          <p className="text-muted">
            To serve premium-quality coffee and delightful treats in a warm, welcoming environment where every guest feels at home. We aim to create moments of joy, comfort, and connection with every cup.
          </p>
        </div>
        <div className="col-md-4 text-center">
          <h4>Our Vision</h4>
          <p className="text-muted">
            To be the go-to café that inspires happiness and relaxation, becoming a symbol of comfort and community where people can escape the rush of daily life and find their “Cloud 9.”
          </p>
        </div>
        <div className="col-md-4 text-center">
          <h4>Our Values</h4>
          <p className="text-muted">
            Quality First – We prioritize freshness, taste, and excellence in every brew and bite.

            Customer Delight – Every guest is treated with care, respect, and genuine hospitality.

          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
