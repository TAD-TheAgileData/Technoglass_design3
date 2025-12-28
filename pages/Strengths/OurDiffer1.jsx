import "./OurDiffer1.css";
import { motion } from "framer-motion";

/* Images */
import collaboration from "../../assets/icon/collaboration.png";
import saudiMade from "../../assets/icon/saudi-made.png";
import cost from "../../assets/icon/cost.png";
import development from "../../assets/icon/development.png";
import support from "../../assets/icon/support.png";
import warehouse from "../../assets/icon/warehouse.png";

const data = [
  {
    img: collaboration,
    title: "GOOD COLLABORATIONS",
    text:
      "We work closely with OEMs, suppliers, and technology partners to ensure seamless coordination, faster decisions, and long-term success."
  },
  {
    img: saudiMade,
    title: "MADE IN KSA – SAUDI MADE",
    text:
      "Our products are proudly manufactured in Saudi Arabia, supporting local industry, faster delivery cycles, and compliance with national standards."
  },
  {
    img: cost,
    title: "LOWER COST COMPARED WITH OTHERS",
    text:
      "Local manufacturing and optimized processes allow us to deliver competitive pricing without compromising quality."
  },
  {
    img: development,
    title: "FASTER & COST-EFFICIENT DEVELOPMENT",
    text:
      "Strong engineering expertise and in-house facilities reduce development cost and accelerate validation timelines."
  },
  {
    img: support,
    title: "FIELD SUPPORT ACROSS KSA",
    text:
      "Our local presence ensures quick field support, on-site assistance, and reliable after-sales service across Saudi Arabia."
  },
  {
    img: warehouse,
    title: "LOCAL WAREHOUSE (PLANNED)",
    text:
      "Planned local warehousing near CEER will improve availability, reduce lead times, and strengthen supply chain efficiency."
  }
];

export default function OurDiffer1() {
  return (
    <section className="diff-section">
      <motion.h2
        className="diff-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        OUR DIFFERENTIATORS
      </motion.h2>

      <div className="diff-grid">
        {data.map((item, index) => (
          <motion.div
            key={index}
            className="diff-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <div className="diff-image">
              <img src={item.img} alt={item.title} />
            </div>

            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
