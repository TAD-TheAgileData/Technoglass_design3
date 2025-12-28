import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./Strengths.css";

/* IMAGES */
import hero1 from "../../assets/Strengths/hero1.jpeg";
import hero2 from "../../assets/Strengths/hero2.jpeg";
import pvbVariants from "../../assets/Strengths/pvbVariants.jpeg";
import acousticAdvantage from "../../assets/Strengths/acousticAdvantage.jpeg";

import ValueProposition from "./ValueProposition";
import OurDiffer1 from "./OurDiffer1";

const heroImages = [hero1, hero2];

const strengthCards = [
  {
    title: "Automotive Glass Product Range",
    points: [
      "Windshield & Sunroof Glass",
      "Front & Rear Door Glass",
      "Rear Fixed & Back Door Glass",
    ],
  },
  {
    title: "Manufacturing Excellence",
    points: [
      "100% Made in KSA",
      "Technical Support from TAMGLASS – Finland",
      "0.4M Laminated & 0.3M Tempered Capacity",
      "Single Radius Tempered Capability",
    ],
  },
  {
    title: "Engineering & Testing",
    points: [
      "In-house Screen Development Facility",
      "Bending Tools & Mould Design",
      "Lab Testing for Global Regulations",
    ],
  },
  {
    title: "Experience & Partnerships",
    points: [
      "10+ Years in Coated Glass Handling",
      "1300+ Windshields Developed",
      "30+ Years of Operational Expertise",
      "Strong Strategic Vendor Network",
    ],
  },
];

export default function Strengths() {
  const [activeHero, setActiveHero] = useState(0);
  const [preview, setPreview] = useState(null);

  return (
    <div className="strengths-wrapper">

      {/* HERO */}
      <section className="hero-section">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeHero}
            src={heroImages[activeHero]}
            className="hero-image"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
          />
        </AnimatePresence>

        <div className="hero-overlay">
          <motion.div
            className="hero-glass"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1>Technology Strengths</h1>
            <p>Advanced Automotive & Acoustic Glass Solutions</p>
          </motion.div>
        </div>

        <div className="hero-dots">
          {heroImages.map((_, i) => (
            <button
              key={i}
              className={i === activeHero ? "dot active" : "dot"}
              onClick={() => setActiveHero(i)}
            />
          ))}
        </div>
      </section>

      {/* VALUE ADDED */}
      <section className="section">
        <h2>Value Added Products – Acoustic PVB Variants</h2>

        <motion.div
          className="value-card"
          whileHover={{ scale: 1.03 }}
          onClick={() => setPreview(pvbVariants)}
        >
          <img src={pvbVariants} alt="PVB Variants" />
          <p className="hint">Tap to zoom</p>

          <div className="value-grid">
            <div>
              <h3>Acoustic Shaded PVB</h3>
              <ul>
                <li>Clear</li>
                <li>Green</li>
                <li>Solar</li>
              </ul>
            </div>

            <div>
              <h3>Acoustic Shaded PVB (SR)</h3>
              <ul>
                <li>Clear – Solar Reduction</li>
                <li>Green – Solar Reduction</li>
                <li>Solar – Enhanced Heat Control</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </section>

      {/* STRENGTH CARDS */}
      <section className="section">
        <div className="strength-grid">
          {strengthCards.map((card, i) => (
            <motion.div key={i} className="strength-card" whileHover={{ scale: 1.05 }}>
              <h3>{card.title}</h3>
              <ul>
                {card.points.map((p, idx) => (
                  <li key={idx}>{p}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ACOUSTIC ADVANTAGES */}
      <section className="section">
        <h2>Advanced Acoustic PVB – Advantages</h2>

        <div className="acoustic-grid">
          <motion.div className="acoustic-image" onClick={() => setPreview(acousticAdvantage)}>
            <img src={acousticAdvantage} alt="Acoustic Advantage" />
          </motion.div>

          <div className="acoustic-content">
            <h3>Why Advanced Acoustic PVB?</h3>
            <ul>
              <li>Superior noise reduction</li>
              <li>Single damping layer</li>
              <li>Better clarity & safety</li>
              <li>Premium automotive glazing</li>
            </ul>
          </div>
        </div>

        <ValueProposition />
        <OurDiffer1 />
      </section>

      {/* IMAGE MODAL */}
      <AnimatePresence>
        {preview && (
          <motion.div className="image-modal" onClick={() => setPreview(null)}>
            <motion.img src={preview} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
