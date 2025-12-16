import React, { useEffect, useState } from "react";
import Header from "../Component/Header";
import Footer from "../Component/Footer";

import bg from "../assets/Images/1.jpg";
import bg1 from "../assets/Images/2.jpg";
import bg2 from "../assets/Images/uber1.png";
import bg3 from "../assets/Images/uber3.jpg";

const images = [bg, bg1, bg2,bg3];

const Homepage = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ height: "100vh", width: "100vw", overflow: "hidden" }}>
      <Header />

      {/* Slider Section */}
      <div
        style={{
          position: "relative",
          height: "85vh",
          width: "100%",
          overflow: "hidden",
        }}
      >
        {/* Sliding Image Wrapper */}
        <div
          style={{
            display: "flex",
            height: "100%",
            width: `${images.length * 100}%`,
            transform: `translateX(-${current * 100}vw)`,
            transition: "transform 1s ease-in-out",
          }}
        >
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt="Slide"
              style={{
                width: "100vw",
                height: "100%",
                objectFit: "cover",
              }}
            />
          ))}
        </div>

        {/* Dark Overlay */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            height: "100%",
            width: "100%",
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.6), rgba(0,0,0,0.8))",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "white",
            flexDirection: "column",
            padding: "20px",
          }}
        >
          <h1
            style={{
              fontSize: "50px",
              fontWeight: "bold",
              textAlign: "center",
              marginBottom: "20px",
              textShadow: "2px 2px 12px black",
            }}
          >
            Welcome to Your Premium Ride Service
          </h1>

          <p
            style={{
              fontSize: "20px",
              maxWidth: "600px",
              textAlign: "center",
              marginBottom: "30px",
              opacity: 0.9,
            }}
          >
            Fast, safe, and reliable rides. Anytime. Anywhere.
          </p>

          {/* Buttons */}
          <div style={{ display: "flex", gap: "20px" }}>

          </div>
        </div>

        {/* Slider Dots */}
        <div
          style={{
            position: "absolute",
            bottom: "20px",
            width: "100%",
            display: "flex",
            justifyContent: "center",
            gap: "10px",
          }}
        >
          {images.map((_, index) => (
            <div
              key={index}
              style={{
                height: "12px",
                width: "12px",
                borderRadius: "50%",
                background: current === index ? "white" : "gray",
                transition: "0.3s",
              }}
            ></div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Homepage;
