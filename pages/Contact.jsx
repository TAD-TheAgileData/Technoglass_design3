import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MdLocationOn,
  MdPhone,
  MdEmail,
  MdWarning,
} from "react-icons/md";

/* ---------------- COLORS ---------------- */
const COLORS = {
  white: "#FFFFFF",
  frost: "#D9D9D9",
  ice: "#A7D8F0",
  cyan: "#00BFFF",
  steel: "#4682B4",
  navy: "#1C2833",
  glassGreen: "#7FFFD4",
};

/* ---------------- Animation ---------------- */
const fade = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

/* ---------------- Component ---------------- */
export default function ContactPage() {
  const [tab, setTab] = useState("write");
  const fileRef = useRef(null);

  return (
    <div style={pageBg()}>
      <div style={container()}>

        {/* ---------------- Heading ---------------- */}
        <h1 style={heading()}>CONTACT US</h1>
        <p style={tagline()}>
          We're here to help – get in touch for inquiries, quotes, or partnerships
        </p>

        {/* ---------------- Tabs ---------------- */}
        <div style={tabs()}>
          {[
            ["write", "Write to Us"],
            ["touch", "Get in Touch"],
            ["visit", "Visit"],
            ["map", "Map"],
          ].map(([id, label]) => (
            <span
              key={id}
              onClick={() => setTab(id)}
              style={tabBtn(tab === id)}
            >
              {label}
              {tab === id && <div style={underline()} />}
            </span>
          ))}
        </div>

        {/* ---------------- Content ---------------- */}
        <AnimatePresence mode="wait">
          {tab === "touch" && (
            <motion.div key="touch" variants={fade} initial="hidden" animate="show">
              <div style={glassCard()}>
                <Info
                  icon={<MdLocationOn />}
                  title="ADDRESS"
                  text={
                    <>
                      Industrial Area Phase 5, Street 74<br />
                      Jeddah, Saudi Arabia<br />
                      P.O. Box: 32013, Jeddah 21428
                    </>
                  }
                />
                <Info
                  icon={<MdPhone />}
                  title="PHONE"
                  text={
                    <>
                      <a href="tel:+966126379909">+966 12 637 9909</a><br />
                      Fax: +966 12 637 2041
                    </>
                  }
                />
                <Info
                  icon={<MdEmail />}
                  title="EMAIL"
                  text={
                    <a href="mailto:info@technoglass.com.sa">
                      info@technoglass.com.sa
                    </a>
                  }
                />
              </div>
            </motion.div>
          )}

          {tab === "write" && (
            <motion.form
              key="write"
              variants={fade}
              initial="hidden"
              animate="show"
              style={glassCard()}
            >
              <label style={label()}>UPLOAD DRAWINGS</label>
              <div style={upload()} onClick={() => fileRef.current.click()}>
                Click to upload file
              </div>
              <input ref={fileRef} type="file" hidden />

              <label style={label()}>MESSAGE</label>
              <textarea rows="4" style={input()} />

              <div style={grid()}>
                <input placeholder="Name" style={input()} />
                <input placeholder="Email" style={input()} />
                <input placeholder="Phone" style={input()} />
              </div>

              <p style={note()}>We'll respond within 24–48 hours.</p>

              <button style={btn()}>SEND MESSAGE</button>
            </motion.form>
          )}

          {tab === "visit" && (
            <motion.div
              key="visit"
              variants={fade}
              initial="hidden"
              animate="show"
              style={glassCard()}
            >
              <h3 style={sectionTitle()}>
                <MdWarning /> VISIT OUR FACILITY
              </h3>
              <ul style={list()}>
                <li>Observe all safety signs</li>
                <li>No photography inside plant</li>
                <li>Safety shoes mandatory</li>
              </ul>
            </motion.div>
          )}

          {tab === "map" && (
            <motion.div key="map" variants={fade} initial="hidden" animate="show">
              <iframe
                title="Technoglass Factory Location Map in Jeddah"
                src="https://www.google.com/maps?q=Industrial+Area+Phase+5,+Jeddah&output=embed"
                style={map()}
                loading="lazy"
              />
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}

/* ---------------- UI Helpers ---------------- */
const Info = ({ icon, title, text }) => (
  <div style={{ display: "flex", gap: 14, marginBottom: 20 }}>
    <div style={iconBox()}>{icon}</div>
    <div>
      <strong style={{ color: COLORS.white, fontWeight: 500, letterSpacing: "0.08em" }}>
        {title}
      </strong>
      <div style={{ color: COLORS.frost, fontWeight: 300 }}>{text}</div>
    </div>
  </div>
);

/* ---------------- Styles ---------------- */
const pageBg = () => ({
  minHeight: "100vh",
  background: `linear-gradient(180deg,${COLORS.navy},#0E1620)`,
});

const container = () => ({
  maxWidth: 1200,
  margin: "auto",
  padding: "80px 16px",
  fontFamily:
    '"Helvetica Neue","Montserrat","Futura","Roboto","Avenir",sans-serif',
});

const heading = () => ({
  textAlign: "center",
  color: COLORS.white,
  fontSize: "clamp(2.2rem,5vw,3rem)",
  fontWeight: 300,
  letterSpacing: "0.14em",
  textTransform: "uppercase",
});

const tagline = () => ({
  textAlign: "center",
  color: COLORS.ice,
  marginBottom: 40,
  fontWeight: 300,
  letterSpacing: "0.04em",
});

const tabs = () => ({
  display: "flex",
  justifyContent: "center",
  gap: 30,
  marginBottom: 40,
});

const tabBtn = (active) => ({
  cursor: "pointer",
  fontWeight: active ? 500 : 300,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: active ? COLORS.cyan : COLORS.frost,
});

const underline = () => ({
  height: 3,
  background: COLORS.cyan,
  marginTop: 6,
  borderRadius: 4,
});

const glassCard = () => ({
  background: "rgba(255,255,255,0.18)",
  backdropFilter: "blur(16px)",
  borderRadius: 20,
  padding: 26,
  border: `1px solid ${COLORS.steel}`,
  boxShadow: "0 25px 50px rgba(0,0,0,0.4)",
});

const label = () => ({
  color: COLORS.ice,
  fontWeight: 400,
  letterSpacing: "0.06em",
  textTransform: "uppercase",
  marginBottom: 6,
  display: "block",
});

const input = () => ({
  width: "100%",
  padding: 14,
  borderRadius: 12,
  border: `1px solid ${COLORS.steel}`,
  fontFamily:
    '"Helvetica Neue","Montserrat","Roboto","Avenir",sans-serif',
  fontWeight: 300,
});

const upload = () => ({
  padding: 30,
  border: `2px dashed ${COLORS.cyan}`,
  borderRadius: 14,
  textAlign: "center",
  cursor: "pointer",
  color: COLORS.white,
  fontWeight: 300,
});

const grid = () => ({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
  gap: 14,
  marginTop: 14,
});

const note = () => ({
  fontSize: 13,
  color: COLORS.frost,
  marginTop: 10,
  fontWeight: 300,
});

const btn = () => ({
  marginTop: 20,
  padding: "14px 28px",
  borderRadius: 14,
  border: "none",
  background: `linear-gradient(90deg,${COLORS.cyan},${COLORS.steel})`,
  color: COLORS.white,
  fontWeight: 500,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
});

const iconBox = () => ({
  width: 42,
  height: 42,
  borderRadius: 10,
  background: COLORS.cyan,
  color: COLORS.glassGreen,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
});

const sectionTitle = () => ({
  color: COLORS.white,
  display: "flex",
  gap: 8,
  marginBottom: 12,
  fontWeight: 400,
  letterSpacing: "0.1em",
  textTransform: "uppercase",
});

const list = () => ({
  color: COLORS.frost,
  lineHeight: 1.8,
  fontWeight: 300,
});

const map = () => ({
  width: "100%",
  height: 360,
  border: 0,
  borderRadius: 20,
});
