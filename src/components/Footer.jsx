import React from "react";

function Footer() {
  return (
    <footer className="footer">
      <div className="container py-5">
        <div className="row text-center text-md-start">
          {/* Brand Info */}
          <div className="col-md-4 mb-4">
            <h3 className="footer-logo">☕ Cafe Cloud 9</h3>
            <p className="footer-text">
              Your cozy retreat for handcrafted coffee, delicious bites, and
              warm conversations. Every sip takes you closer to happiness.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-4">
            <h5 className="footer-title">Quick Links</h5>
            <ul className="list-unstyled">
              <li>
                <a href="/" className="footer-link">Home</a>
              </li>
              <li>
                <a href="/about" className="footer-link">About Us</a>
              </li>
              <li>
                <a href="/service" className="footer-link">Services</a>
              </li>
              <li>
                <a href="/contact" className="footer-link">Contact</a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-md-4 mb-4">
            <h5 className="footer-title">Get in Touch</h5>
            <p className="footer-text">📍 Ratnagiri, India</p>
            <p className="footer-text">📞 +91 98765 43210</p>
            <p className="footer-text">✉️ cafecloud9@345.com</p>
          </div>
        </div>

        {/* Bottom */}
        <div className="text-center mt-4 footer-bottom">
          <p className="mb-0">
            © {new Date().getFullYear()} <strong>Cafe Cloud 9</strong> | All
            Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
