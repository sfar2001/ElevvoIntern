import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <motion.section
      className="hero"
      style={{
        background:
          "linear-gradient(135deg, var(--accent) 0%, var(--accent-light) 100%)",
        color: "#fff",
        textAlign: "center",
        padding: "6rem 1rem",
      }}
      initial={{ opacity: 0, y: -50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className="container">
        <h1 style={{ fontSize: "3rem", marginBottom: "1rem" }}>TaskFlow</h1>
        <p style={{ fontSize: "1.25rem", marginBottom: "2rem" }}>
          The smarter way to organize your work and life.
        </p>
        <button className="btn" style={{ marginRight: "1rem" }}>
          Get Started
        </button>
        <Link to="/blog" style={{ textDecoration: "none" }}>
          <button className="btn" style={{ background: "white", color: "var(--accent)" }}>
            Go to Blog
          </button>
        </Link>
      </div>
    </motion.section>
  );
}
