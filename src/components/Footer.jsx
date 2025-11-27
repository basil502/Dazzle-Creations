import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h2>Dazzle Creations</h2>
          <p>Capturing love, joy & timeless memories.</p>
        </div>

        <div className="footer-links">
          <a href="/">Home</a>
          <a href="/gallery">Gallery</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
        </div>

        <div className="footer-copy">
          <p>
            © {new Date().getFullYear()} Dazzle Creations. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
