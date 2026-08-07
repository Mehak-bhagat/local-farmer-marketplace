import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-section">
          <h2>🌱 Local Farmer Marketplace</h2>
          <p>
            Fresh vegetables, fruits and dairy products directly from local
            farmers to your home.
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>

          <ul>
            <li>Home</li>
            <li>Products</li>
            <li>Cart</li>
            <li>Orders</li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact</h3>

          <p>📍 Punjab, India</p>
          <p>📞 +91 9876543210</p>
          <p>✉ support@localfarmer.com</p>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 Local Farmer Marketplace | All Rights Reserved
      </div>

    </footer>
  );
}

export default Footer;