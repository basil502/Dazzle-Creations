import React from "react";
import "./About.css";
import aboutImage from "../assets/jeremy-wong-weddings-K8KiCHh4WU4-unsplash.jpg";

function About() {
  return (
    <div className="about-page">
      <div className="about-container">
        {/* Left: Image */}
        <div className="about-image">
          <img src={aboutImage} alt="About Dazzle Creations" />
        </div>

        {/* Right: Static Text */}
        <div className="about-text">
          <h2>About Dazzle Creations</h2>
          <p>
            At Dazzle Creations, we bring your dream weddings to life with
            elegance and style. Our team of professional photographers and
            videographers captures every beautiful moment, making memories that
            last a lifetime.
          </p>
          <p>
            With years of experience and a passion for creativity, we focus on
            delivering high-quality photography, unique storytelling, and
            personalized services tailored to your special day.
          </p>
          <p>
            Trust Dazzle Creations to turn your wedding moments into timeless
            treasures.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
