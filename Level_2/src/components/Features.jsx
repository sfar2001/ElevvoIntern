import { motion } from "framer-motion";
import { FaCheckCircle, FaClock, FaUsers } from "react-icons/fa";

const features = [
  {
    icon: <FaCheckCircle size={40} color="var(--accent)" />,
    title: "Smart Prioritization",
    desc: "Our AI engine helps you focus on the tasks that truly matter."
  },
  {
    icon: <FaClock size={40} color="var(--accent)" />,
    title: "Deadline Reminders",
    desc: "Stay on top of your schedule with timely alerts."
  },
  {
    icon: <FaUsers size={40} color="var(--accent)" />,
    title: "Team Collaboration",
    desc: "Work together in real time and share progress."
  }
];

export default function Features() {
  return (
    <section className="container">
      <h2 style={{ textAlign: "center", fontSize: "2rem" }}>Features</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "2rem",
          marginTop: "3rem"
        }}
      >
        {features.map((f, i) => (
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
              boxShadow: "var(--shadow)",
              textAlign: "center"
            }}
          >
            {f.icon}
            <h3 style={{ marginTop: "1rem" }}>{f.title}</h3>
            <p style={{ color: "var(--muted)", marginTop: "0.5rem" }}>{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
