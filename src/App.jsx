import React from "react";
import Header from "./components/Header";
import Slider from "./components/Slider";
import Footer from "./components/Footer";
import Products from "./components/Products";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import About from "./pages/About";
import Services from "./pages/Service";
import Contact from "./pages/Contact";
import PageNotFound from "./components/PageNotFound";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Menu from "./pages/Menu";

function App() {
  return (
    <>
      <Router>
        <div className="container-fluid">
          {/* Header */}
          <div className="row mb-1">
            <div className="col-12">
              <Header />
            </div>
          </div>

          <Routes>
            <Route
              path="/"
              element={
                <>
                  {/* Slider Section */}
                  <div className="row mb-4">
                    <div className="col-12">
                      <Slider />
                    </div>
                  </div>

                  {/* Featured Products */}
                  <div className="container my-5">
                    <h2 className="text-center mb-4">Our Favorites</h2>
                    <div className="row g-4">
                      <div className="col-sm-6 col-md-4 col-lg-3">
                        <Products
                          imgSrc="/imgs/burger.jpg"
                          title="Burger"
                          text="Delicious Burger"
                          btnText="Explore"
                        />
                      </div>
                      <div className="col-sm-6 col-md-4 col-lg-3">
                        <Products
                          imgSrc="/imgs/pizza.jpg"
                          title="Pizza"
                          text="Delicious Pizza"
                          btnText="Explore"
                        />
                      </div>
                      <div className="col-sm-6 col-md-4 col-lg-3">
                        <Products
                          imgSrc="/imgs/coffee.jpg"
                          title="Coffee"
                          text="Fresh Coffee"
                          btnText="Explore"
                        />
                      </div>
                      <div className="col-sm-6 col-md-4 col-lg-3">
                        <Products
                          imgSrc="/imgs/dessert.jpg"
                          title="Dessert"
                          text="Tasty Dessert"
                          btnText="Explore"
                        />
                      </div>
                    </div>
                  </div>
                </>
              }
            />

            {/* Other Pages */}
            <Route path="/about" element={<About />} />
            <Route path="/service" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/menu" element={<Menu />} />

            {/* Page Not Found */}
            <Route path="*" element={<PageNotFound />} />
          </Routes>

          {/* Footer */}
          <div className="row">
            <div className="col-12">
              <Footer />
            </div>
          </div>
        </div>
      </Router>
    </>
  );
}

export default App;
