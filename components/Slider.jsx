import { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import hero1 from "../assets/images/hero1.jpg";
import hero2 from "../assets/images/hero2.jpg";
import hero3 from "../assets/images/oemHero.jpg";
import "./Slider.css";
import { LanguageContext } from "../context/LanguageContext";

const slides = [
  {
    titleEN: "ARCHITECTURAL GLASS",
    titleAR: "الزجاج المعماري",
    image: hero1,
    link: "/architectural-glass",
  },
  {
    titleEN: "AUTOMOTIVE GLASS",
    titleAR: "زجاج السيارات",
    image: hero2,
    link: "/automotive-glass",
  },
  {
    titleEN: "OEM GLASS",
    titleAR: "زجاج المصنع الأصلي",
    image: hero3,
    link: "/OEM",
  },
];

export default function Slider() {
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();
  const { lang } = useContext(LanguageContext);

  /* ✅ AUTO SLIDE */
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="slider"
      style={{
        backgroundImage: `
          linear-gradient(rgba(28,40,51,0.65), rgba(28,40,51,0.65)),
          url(${slides[index].image})
        `,
      }}
    >
      {/* CENTER BRAND */}
      <div className="brand-center">
        <h1 className="brand-title">TECHNOGLASS</h1>
        <p className="brand-quote">
          {lang === "EN"
            ? "Engineering Glass. Shaping Modern Architecture."
            : "هندسة الزجاج. تشكيل العمارة الحديثة."}
        </p>
      </div>

      {/* SLIDE CONTENT */}
      <div className="overlay">
        <h1
          key={lang === "EN" ? slides[index].titleEN : slides[index].titleAR}
          className="slide-text"
        >
          {lang === "EN"
            ? slides[index].titleEN
            : slides[index].titleAR}
        </h1>

        <button
          className="slide-btn"
          onClick={() => navigate(slides[index].link)}
        >
          {lang === "EN" ? "Explore This" : "استكشف"}
        </button>
      </div>

      {/* NAV ARROWS */}
      <button
        className="nav prev"
        onClick={() =>
          setIndex((index - 1 + slides.length) % slides.length)
        }
      >
        ❮
      </button>

      <button
        className="nav next"
        onClick={() =>
          setIndex((index + 1) % slides.length)
        }
      >
        ❯
      </button>

      {/* INDICATOR DOTS */}
      <div className="slider-indicators">
        {slides.map((_, i) => (
          <span
            key={i}
            className={`dot ${i === index ? "active" : ""}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}
