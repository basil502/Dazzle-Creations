import React from "react";
import "./HomePage.css";
import heroImage from "../assets/hero.jpeg";
import photo1 from "../assets/alvaro-cvg-mW8IZdX7n8E-unsplash.jpg";
import photo2 from "../assets/hisu-lee-FTW8ADj5igs-unsplash.jpg";
import photo3 from "../assets/ulyana-tim-AbnCRgL2DNs-unsplash.jpg";
import photo4 from "../assets/vadim-paripa-PuXtB1B4zL8-unsplash.jpg";

function HomePage() {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <img src={heroImage} alt="Hero" className="hero-img" />
        <div className="hero-overlay">
          <h1>Dazzle Creations</h1>
          <p>Capturing Moments, Creating Memories</p>
        </div>
      </section>

      {/* Intro Text */}
      <section className="intro-text">
        <p>
          At Dazzle Creations, we turn your wedding moments into timeless
          memories. With our professional photography and videography, every
          special moment is captured beautifully.
        </p>
      </section>

      {/* Portfolio Grid */}
      <section className="portfolio-preview">
        <h2>Our Work</h2>
        <div className="photo-grid">
          <img src={photo1} alt="Wedding 1" />
          <img src={photo2} alt="Wedding 2" />
          <img src={photo3} alt="Wedding 3" />
          <img src={photo4} alt="Wedding 4" />
        </div>
      </section>
    </div>
  );
}

export default HomePage;
