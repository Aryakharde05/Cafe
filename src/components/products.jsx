import React from "react";
import { Link } from "react-router-dom";

function Products({ imgSrc, title, text }) {
  return (
    <div className="card shadow product-card">
      <img src={imgSrc} className="card-img-top product-img" alt={title} />
      <div className="card-body text-center">
        <h5 className="card-title">{title}</h5>
        <p className="card-text text-muted">{text}</p>
        <Link to="/menu" className="btn btn-coffee">
          Explore Menu
        </Link>
      </div>
    </div>
  );
}

export default Products;
