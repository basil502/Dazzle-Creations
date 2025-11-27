import React, { useRef, useState } from "react";
import "./HomePage.css";
import highlightVideo from "../assets/highlight-video.mp4";
import photo1 from "../assets/alvaro-cvg-mW8IZdX7n8E-unsplash.jpg";
import photo2 from "../assets/hisu-lee-FTW8ADj5igs-unsplash.jpg";
import photo3 from "../assets/ulyana-tim-AbnCRgL2DNs-unsplash.jpg";
import photo4 from "../assets/vadim-paripa-PuXtB1B4zL8-unsplash.jpg";

function HomePage() {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);

  const toggleMute = () => {
    const video = videoRef.current;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (video.paused) video.play();
    else video.pause();
  };

  const goFullScreen = () => {
    const video = videoRef.current;
    if (video.requestFullscreen) {
      video.requestFullscreen();
    }
  };

  return (
    <div className="home-page">

      {/* Hero Video Section */}
      <section className="hero-video-section">
        <video
          ref={videoRef}
          className="hero-video"
          src={highlightVideo}
          autoPlay
          loop
          muted={true}
          playsInline
        ></video>

        {/* VIDEO CONTROLS */}
        <div className="video-controls">
          <button onClick={toggleMute}>
            {isMuted ? "🔇 Unmute" : "🔊 Mute"}
          </button>

          <button onClick={togglePlay}>⏯ Play / Pause</button>

          <button onClick={goFullScreen}>⛶ Full Screen</button>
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
