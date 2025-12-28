import "./ValueProposition.css";

const valueItems = [
  "HOMOLOGATION\nCERTIFICATION",
  "EXPERIENCE WITH OEMs\nVOLVO & BENZ TRUCKS",
  "INNOVATIVE SOLUTIONS\nTO SUIT OEMs",
  "TECHNOLOGY ON PAR WITH\nOEMs REQUIREMENTS",
  "END-TO-END SOLUTIONS\nPROVIDER",
  "GOOD NETWORK OF\nDEALERS",
  "EXPERTISE & EXPERIENCE\nIN ENCAPSULATION PROCESSES",
  "CERTIFIED LAB FACILITY BY\nREGULATION BODY",
  "NPD IN SHORT TIME\nAS PER APQP PLAN",
];

export default function ValueProposition() {
  return (
    <section className="value-proposition-section">
      <h2 className="vp-heading">Value Proposition</h2>

      <div className="vp-grid">
        {valueItems.map((item, index) => (
          <div
            key={index}
            className="vp-card"
            style={{ animationDelay: `${index * 0.12}s` }}
          >
            {item.split("\n").map((line, i) => (
              <span key={i}>{line}</span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
