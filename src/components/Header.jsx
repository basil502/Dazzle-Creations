import React from "react";
import "./Header.css";
import logo from "../assets/logo.png"; // import the logo

function Header() {
  return (
    <header>
      <div className="header">
        <div className="logo-container">
          <img src={logo} alt="Dazzle Creations Logo" className="logo-img" />
          <h1 className="logo-text">Dazzle Creations</h1>
        </div>
        <nav>
          <ul className="nav-links">
            <li>
              <a href="/home">Home</a>
            </li>
            <li>
              <a href="/gallery">Gallery</a>
            </li>
            <li>
              <a href="/about">About</a>
            </li>
            <li>
              <a href="/contact">Contact</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
