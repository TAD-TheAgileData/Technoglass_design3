import { motion } from "framer-motion";
import "./OurDifferentiators.css";

/* ICONS (replace with your own images if needed) */
import collab from "../../assets/icon/collaboration.png";
import investment from "../../assets/icon/investment.png";
import warehouse from "../../assets/icon/warehouse.png";
import cost from "../../assets/icon/cost.png";
import development from "../../assets/icon/development.png";
import support from "../../assets/icon/support.png";
import saudi from "../../assets/icon/saudi-made.png";

export default function OurDifferentiators() {
  return (
    <section className="differentiators-section">
      {/* Header */}
      <motion.div
        className="differentiators-header"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2>OUR DIFFERENTIATORS</h2>
        <div className="saudi-badge">
          <span>MADE IN KSA – SAUDI MADE</span>
          <img src={saudi} alt="Saudi Made" />
        </div>
      </motion.div>

      {/* Content */}
      <div className="differentiators-grid">
        {/* LEFT */}
        <div className="diff-column">
          <DiffItem img={collab} text="GOOD COLLABORATIONS" />
          <DiffItem img={investment} text="NEW INVESTMENT (PLANNED)" />
          <DiffItem img={warehouse} text="LOCAL WAREHOUSE NEARBY CEER (PLANNED)" />
        </div>

        {/* CENTER GLASS */}
        <motion.div
          className="diff-center"
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <div className="glass-circle"></div>
        </motion.div>

        {/* RIGHT */}
        <div className="diff-column">
          <DiffItem img={cost} text="LOWER COST COMPARED WITH OTHERS" />
          <DiffItem
            img={development}
            text="LESS DEVELOPMENT COST & FASTER DEVELOPMENT"
          />
          <DiffItem img={support} text="FIELD SUPPORT ACROSS KSA" />
        </div>
      </div>
    </section>
  );
}

/* Reusable Item */
function DiffItem({ img, text }) {
  return (
    <motion.div
      className="diff-item"
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <img src={img} alt={text} />
      <p>{text}</p>
    </motion.div>
  );
}
