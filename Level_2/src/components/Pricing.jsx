import { motion } from "framer-motion";

const plans = [
  { name: "Free", price: "$0", desc: "Basic tools for individuals" },
  { name: "Pro", price: "$9/mo", desc: "Advanced features for professionals" },
  { name: "Team", price: "$29/mo", desc: "Collaboration tools for businesses" }
];

export default function Pricing() {
  return (
    <section className="container">
      <h2 style={{ textAlign: "center", fontSize: "2rem" }}>Pricing</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "2rem",
          marginTop: "3rem"
        }}
      >
        {plans.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            viewport={{ once: true }}
            style={{
              background: "var(--bg-2)",
              padding: "2rem",
              borderRadius: "var(--radius)",
              textAlign: "center",
              boxShadow: "var(--shadow)"
            }}
          >
            <h3>{p.name}</h3>
            <p style={{ fontSize: "2rem", fontWeight: "bold", color: "var(--accent)" }}>{p.price}</p>
            <p style={{ color: "var(--muted)" }}>{p.desc}</p>
            <button className="btn" style={{ marginTop: "1rem" }}>Choose Plan</button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
