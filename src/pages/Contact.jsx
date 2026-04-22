import React, { useState } from "react";


function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Contact form submitted:", formData);
    alert("☕ Thanks for reaching out! We'll get back to you soon.");
    setFormData({ name: "", email: "", message: "" }); // reset form
  };

  return (
    <div className="contact-page">
      <div className="container py-5">
        <h2 className="text-center mb-4">Get in Touch</h2>
        <p className="text-center text-muted mb-5">
          Have a question, feedback, or just want to say hello?  
          Drop us a message — we’d love to hear from you!
        </p>

        <div className="row">
          {/* Contact Info */}
          <div className="col-md-5 mb-4">
            <div className="contact-info p-4 shadow rounded">
              <h4 className="mb-3">Cafe Cloud 9</h4>
              <p>📍 Ratnagiri, India</p>
              <p>📞 +91 98765 43210</p>
              <p>✉️ cafecloud9@345.com</p>
              <p>🕒 Mon - Sun: 9:00 AM - 11:00 PM</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="col-md-7">
            <div className="contact-form p-4 shadow rounded">
              <form onSubmit={handleSubmit}>
                {/* Name */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Name</label>
                  <input
                    autoComplete="off"
                    type="text"
                    name="name"
                    className="form-control"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Email */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Email</label>
                  <input
                    autoComplete="off"
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Message */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Message</label>
                  <textarea
                    name="message"
                    className="form-control"
                    rows="4"
                    placeholder="Write your message..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                {/* Submit */}
                <div className="d-grid">
                  <button type="submit" className="btn btn-coffee">
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
