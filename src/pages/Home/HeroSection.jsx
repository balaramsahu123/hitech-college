import React, { useEffect, useState } from "react";
import "./HeroSection.css";

const images = [
  "/image/homeimage/hero.jpeg",
  "/image/homeimage/hero1.jpeg",
  "/image/homeimage/hero2.jpeg",
  "/image/homeimage/hero3.jpeg",
  "/image/homeimage/hero4.jpeg",
];

const HeroSection = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero">
      
      {/* LEFT SIDE */}
      <div className="hero-left">
        <h1>
          WELCOME TO <br />
          HI-TECH INSTITUTE OF <br />
          INFORMATION TECHNOLOGY
        </h1>

        <p>
          To emerge as a premier institute of excellence in Jeypore,
          dedicated to shaping future-ready professionals through innovation,
          knowledge, and strong ethical values.
        </p>
      </div>

      {/* RIGHT SIDE SLIDER */}
      <div className="hero-right">
        <div
          className="slider-horizontal"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {images.map((img, i) => (
            <img src={img} alt={`slide-${i}`} key={i} />
          ))}
        </div>
      </div>

    </section>
  );
};

export default HeroSection;