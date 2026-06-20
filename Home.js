import React from "react";
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";

import roomImg from "../Photos/חדר רחצה.jpg";
import suiteImg from "../Photos/סוויטה 2.webp";
import gardenImg from "../Photos/חצר.jpg";
import tinokia from "../Photos/תינוקיה 1.jpg";
import logoImg from "../Photos/logo.png";
import newborn from "../Photos/ניובורן 1.jpg";
import newborn1 from "../Photos/ניובורן 6.jpg";
import baby1 from "../Photos/תינוקי 2.jpg";
import tinokia2 from "../Photos/תינוקיה 4.jpg";
function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">

      <header
        className="hero-section"
        style={{
          backgroundImage: `
            linear-gradient(
              rgba(255,250,245,0.82),
              rgba(255,250,245,0.88)
            ),
            url(${logoImg})
          `
        }}
      >
        <h1>אחלמה</h1>

        <p>
          מקום של רוגע, טיפול וליווי אישי לאימהות ותינוקות
        </p>

        <div className="hero-buttons">

          <Button
            onClick={() => navigate("/login")}
            className="btn primary"
          >
            כניסה
          </Button>

          <Button
            onClick={() => navigate("/register")}
            className="btn secondary"
          >
            הרשמה
          </Button>

        </div>
      </header>

      <section className="about-section">
        <h2>אודותינו</h2>

        <p>
          בית ההחלמה מעניק סביבה תומכת,
          חדרים נוחים, צוות מקצועי וליווי אישי.
        </p>
      </section>

      <section className="gallery-section">
        <h2>גלריה</h2>

        <div className="gallery-grid">
          <img src={suiteImg} alt="סוויטה" />
          <img src={gardenImg} alt="חצר" />
          <img src={tinokia} alt="תינוקיה" /> 
          <img src={tinokia2} alt="תינוקיה" />
          <img src={roomImg} alt="חדר" />
          <img src={newborn} alt="ניובורן" />
          <img src={newborn1} alt="ניובורן" />
          <img src={baby1} alt="תינוק" />
        </div>
      </section>

    </div>
  );
}

export default Home;