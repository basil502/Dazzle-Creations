import React from "react";
import "./Contact.css";
import contactImage from "../assets/pexels-fidel-2814808.jpg"

function Contact() {
  return (
    <div className="contact-page">
      <div className="contact-container">
        {/* Left Side: Image */}
        <div className="contact-image">
          <img src={contactImage} alt="Contact" />
        </div>

        {/* Right Side: Form */}
        <div className="contact-form">
          <h2>Contact Us</h2>
          <form>
            <label>Name</label>
            <input type="text" placeholder="Your Name" />

            <label>Email</label>
            <input type="email" placeholder="Your Email" />

            <label>Message</label>
            <textarea placeholder="Your Message"></textarea>

            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
