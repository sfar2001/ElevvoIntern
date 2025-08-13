import { FaFacebook, FaTwitter, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer style={{ background: "var(--bg-2)", padding: "2rem", textAlign: "center" }}>
      <p style={{ color: "var(--muted)" }}>© 2025 TaskFlow. All rights reserved.</p>
      <div style={{ display: "flex", justifyContent: "center", gap: "1rem", marginTop: "1rem" }}>
        <FaFacebook size={24} color="var(--accent)" />
        <FaTwitter size={24} color="var(--accent)" />
        <FaLinkedin size={24} color="var(--accent)" />
      </div>
    </footer>
  );
}
