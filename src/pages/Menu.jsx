import React from "react";
import "./Menu.css"; 

function Menu() {
  const menuItems = [
    { id: 1, img: "/imgs/burger.jpg", name: "Classic Burger", price: "₹199", desc: "Juicy beef patty with cheese, lettuce & special sauce." },
    { id: 2, img: "/imgs/pizza.jpg", name: "Cheese Pizza", price: "₹299", desc: "Stone-baked with mozzarella & fresh basil." },
    { id: 3, img: "/imgs/coffee.jpg", name: "Cappuccino", price: "₹149", desc: "Freshly brewed coffee topped with creamy froth." },
    { id: 4, img: "/imgs/dessert.jpg", name: "Chocolate Lava Cake", price: "₹249", desc: "Rich chocolate cake with molten center." },
    { id: 5, img: "/imgs/pasta.jpg", name: "Creamy Alfredo Pasta", price: "₹349", desc: "Penne pasta tossed in creamy Alfredo sauce with herbs." },
    { id: 6, img: "/imgs/momo.jpg", name: "Steamed Momos", price: "₹179", desc: "Soft dumplings stuffed with vegetables and spices." },
  ];

  return (
    <div className="menu-page py-5">
      <div className="container">
        <h2 className="text-center mb-4">☕ Our Menu</h2>
        <p className="text-center text-muted mb-5">
          Explore our delicious offerings made with love and passion.
        </p>

        <div className="row">
          {menuItems.map((item) => (
            <div className="col-md-6 col-lg-4 mb-4" key={item.id}>
              <div className="card shadow menu-card">
                <img src={item.img} className="card-img-top menu-img" alt={item.name} />
                <div className="card-body text-center">
                  <h5 className="card-title">{item.name}</h5>
                  <p className="card-text text-muted">{item.desc}</p>
                  <p className="fw-bold">{item.price}</p>
                  <button className="btn btn-coffee">Order Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Menu;
