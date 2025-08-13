import { motion } from "framer-motion";

const reviews = [
  { name: "Alice", text: "TaskFlow boosted my productivity instantly!" },
  { name: "Bob", text: "I can't imagine managing projects without it." },
  { name: "Clara", text: "Our team delivers faster and better with TaskFlow." }
];

export default function Reviews() {
  return (
    <section style={{ background: "var(--bg-2)" }}>
      <div className="container">
        <h2 style={{ textAlign: "center", fontSize: "2rem" }}>What People Say</h2>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "2rem",
            justifyContent: "center",
            marginTop: "3rem"
          }}
        >
          {reviews.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              style={{
                background: "var(--bg)",
                padding: "1.5rem",
                borderRadius: "var(--radius)",
                maxWidth: "300px",
                boxShadow: "var(--shadow)"
              }}
            >
              <p style={{ fontStyle: "italic" }}>"{r.text}"</p>
              <strong style={{ display: "block", marginTop: "1rem" }}>- {r.name}</strong>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
