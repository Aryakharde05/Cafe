
import React from "react";

function Service() {
  return (
    <div className="container my-5">
      <div className="row align-items-center">
        <div className="col-md-6 mb-4 mb-md-0">
          <img
            src="imgs/service1.jpg"
            alt="Our Services"
            className="img-fluid rounded shadow"
          />
        </div>

        <div className="col-md-6">
          <h2 className="mb-3">Our Services</h2>
          <p className="text-muted">
            At <strong>Cafe Cloude</strong>, At Cafe Cloud 9, we specialize in serving premium coffee and beverages that are crafted to perfection, along with a carefully curated menu of snacks, desserts, and light meals. Our café offers a cozy dine-in experience where customers can relax, work, or connect with friends while enjoying the comforting ambiance of our space. For those on the go, we provide quick takeaway and reliable delivery services, ensuring the same Cloud 9 experience reaches you wherever you are.
          </p>
          <p className="text-muted">
            Beyond just food and drinks, we believe in creating lasting connections with our customers. Our loyalty and rewards program is designed to give regular guests exclusive benefits and discounts, while our café also doubles as a community space for small gatherings, meetings, and events. By combining quality, convenience, and hospitality, Cafe Cloud 9 delivers more than just coffee—it delivers moments of joy and togetherness.
          </p>
          <button className="btn btn-success mt-3">Explore More</button>
        </div>
      </div>

      <div className="row mt-5">
        <div className="col-md-4 text-center mb-4">
          <img
            src="/imgs/p1.jpg"
            alt="Premium Coffee & Beverages"
            className="img-fluid mb-3"
          />
          <h4>Premium Coffee & Beverages</h4>
          <p className="text-muted">
            Freshly brewed coffees, teas, smoothies, and signature drinks crafted to perfection.
          </p>
        </div>
        <div className="col-md-4 text-center mb-4">
          <img
            src="/imgs/p6.jpg"
            alt="Delightful Food Menu"
            className="img-fluid mb-3"
          />
          <h4>Delightful Food Menu</h4>
          <p className="text-muted">
            A variety of snacks, desserts, and light meals that perfectly complement every sip.
          </p>
        </div>
        <div className="col-md-4 text-center mb-4">
          <img
            src="/imgs/p5.jpg"
            alt="Dine-in Experience"
            className="img-fluid mb-3"
          />
          <h4>Dine-in Experience</h4>
          <p className="text-muted">
           A cozy, welcoming atmosphere designed for relaxation, conversations, and productivity.
          </p>
        </div>
      </div>

      <div className="row mt-4">
        <div className="col-md-4 text-center mb-4">
          <img
            src="/imgs/p4.jpg"
            alt="Loyalty & Rewards Program"
            className="img-fluid mb-3"
          />
          <h4>Loyalty & Rewards Program</h4>
          <p className="text-muted">
            Exclusive membership benefits, discounts, and rewards for our regular guests.
          </p>
        </div>
        <div className="col-md-4 text-center mb-4">
          <img
            src="/imgs/p3.jpg"
            alt="Event Hosting"
            className="img-fluid mb-3"
          />
          <h4>Event Hosting</h4>
          <p className="text-muted">
            A warm space for small gatherings, meetings, or celebrations with customized catering options.
          </p>
        </div>
        <div className="col-md-4 text-center mb-4">
          <img
            src="/imgs/p2.jpg"
            alt="Takeaway & Delivery"
            className="img-fluid mb-3"
          />
          <h4>Takeaway & Delivery</h4>
          <p className="text-muted">
           Quick and convenient service so you can enjoy Cloud 9 flavors anytime, anywhere.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Service;
