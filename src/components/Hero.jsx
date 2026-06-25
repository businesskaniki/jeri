import React, { useEffect, useState } from "react";
import "../css/hero.css";

import cam1 from "../images/cam6.png";
import cam2 from "../images/cam7.png";
import cam3 from "../images/cam8.png";

const Hero = () => {
  const cameras = [cam1];

  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) =>
        prev === cameras.length - 1 ? 0 : prev + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [cameras.length]);

  return (
    <section className="hero">
      {/* Background Text */}
      <div className="background-word bg-1">
        PHOTOGRAPHY
      </div>

      <div className="background-word bg-2">
        VIDEOGRAPHY
      </div>

      {/* Glow */}
      <div className="hero-glow"></div>

      <div className="hero-container">
        {/* LEFT SIDE */}
        <div className="hero-text">
          <span className="hero-tag">
            CREATIVE MEDIA AGENCY
          </span>

          <h1 className="left-word">
            CREATE
          </h1>

          <h1 className="right-word">
            VISUAL STORIES
          </h1>

          <p className="hero-description">
            We craft stunning photography,
            cinematic videography and engaging
            digital content that elevates brands,
            captures attention and drives
            measurable results.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">
              Explore Work
            </button>

            <button className="secondary-btn">
              Get A Quote
            </button>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="hero-image">
          <img
            src={cameras[currentImage]}
            alt="Professional Camera"
            className="camera-slider"
          />

          <div className="booking-card">
            <h3>Book A Session</h3>

            <form className="booking-form">
              <input
                type="text"
                placeholder="Your Name"
              />

              <input
                type="email"
                placeholder="Email Address"
              />

              <select>
                <option>
                  Photography
                </option>

                <option>
                  Videography
                </option>

                <option>
                  Content Creation
                </option>

                <option>
                  Product Shoot
                </option>

                <option>
                  Event Coverage
                </option>
              </select>

              <button
                type="submit"
                className="booking-btn"
              >
                Book Now
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;