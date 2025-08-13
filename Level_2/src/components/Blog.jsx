import React, { useState, useMemo } from "react";
import Data from './../data/Posts'
const categories = ["All", "Tech", "Travel", "Food"];
import { Link } from "react-router-dom";

const styles = {
  section: {
    padding: "4rem 1rem",
    background: "var(--bg-2)",
    minHeight: "80vh",
  },
  container: {
    maxWidth: "1100px",
    margin: "auto",
  },
  heading: {
    marginBottom: "2rem",
    textAlign: "center",
    fontWeight: "700",
    fontSize: "2.5rem",
    color: "var(--accent-light)",
  },
  filters: {
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    marginBottom: "2rem",
    gap: "1rem",
  },
  filterBtn: (active) => ({
    background: active ? "var(--accent)" : "transparent",
    color: active ? "white" : "var(--text)",
    border: "1.5px solid var(--accent)",
    borderRadius: "var(--radius)",
    padding: "0.6rem 1.25rem",
    cursor: "pointer",
    fontWeight: 600,
    transition: "all 0.3s ease",
  }),
  searchInput: {
    padding: "0.5rem 1rem",
    borderRadius: "var(--radius)",
    border: "1.5px solid var(--accent)",
    fontSize: "1rem",
    minWidth: "220px",
    background: "var(--bg-2)",
    color: "var(--text)",
    outline: "none",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "2rem",
  },
  card: {
    background: "var(--bg)",
    borderRadius: "var(--radius)",
    boxShadow: "var(--shadow)",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  },
  cardHover: {
    transform: "translateY(-8px)",
    boxShadow: "0 15px 30px rgba(59, 130, 246, 0.5)",
  },
  img: {
    width: "100%",
    height: "180px",
    objectFit: "cover",
  },
  content: {
    padding: "1.25rem 1.5rem",
    flexGrow: 1,
    display: "flex",
    flexDirection: "column",
  },
  title: {
    marginBottom: "0.75rem",
    fontSize: "1.25rem",
    fontWeight: "700",
    color: "var(--accent)",
  },
  desc: {
    flexGrow: 1,
    color: "var(--muted)",
    fontSize: "1rem",
    marginBottom: "1.25rem",
  },
  date: {
    fontSize: "0.85rem",
    color: "var(--muted)",
    textAlign: "right",
  },
  pagination: {
    marginTop: "3rem",
    textAlign: "center",
  },
  pageBtn: (active) => ({
    background: active ? "var(--accent)" : "transparent",
    color: active ? "white" : "var(--text)",
    border: "1.5px solid var(--accent)",
    borderRadius: "var(--radius)",
    padding: "0.55rem 1.1rem",
    margin: "0 0.35rem",
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.3s ease",
  }),
};

const POSTS_PER_PAGE = 4;

const posts = Data

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Filter posts by category and search
  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const categoryMatch =
        activeCategory === "All" || post.category === activeCategory;
      const searchMatch = post.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      return categoryMatch && searchMatch;
    });
  }, [activeCategory, searchTerm]);

  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);

  const paginatedPosts = filteredPosts.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );

  // Reset page when filters change
  function handleCategoryChange(cat) {
    setActiveCategory(cat);
    setCurrentPage(1);
  }
  function handleSearchChange(e) {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  }

 // In the component body:

const [hoveredCard, setHoveredCard] = React.useState(null);

return (
  <section style={styles.section}>
    <Link
  to="/"
  style={{
    display: "inline-block",
    marginBottom: "1.5rem",
    color: "var(--accent-light)",
    fontWeight: "600",
    textDecoration: "underline",
    cursor: "pointer",
  }}
>
  ← Back to Home
</Link>

    <div style={styles.container}>
      <h2 style={styles.heading}>Latest Blog Posts</h2>

      <div style={styles.filters}>
        <div>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              style={styles.filterBtn(activeCategory === cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <input
          type="search"
          placeholder="Search posts..."
          value={searchTerm}
          onChange={handleSearchChange}
          style={styles.searchInput}
        />
      </div>

      <div style={styles.grid}>
        {paginatedPosts.length === 0 ? (
          <p style={{ color: "var(--muted)" }}>No posts found.</p>
        ) : (
          paginatedPosts.map(({ id, title, image, description, date }) => (
            <article
              key={id}
              style={{
                ...styles.card,
                ...(hoveredCard === id ? styles.cardHover : {}),
              }}
              onMouseEnter={() => setHoveredCard(id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <img src={image} alt={title} style={styles.img} />
              <div style={styles.content}>
                <h3 style={styles.title}>{title}</h3>
                <p style={styles.desc}>{description}</p>
                <time style={styles.date}>
                  {new Date(date).toLocaleDateString()}
                </time>
              </div>
            </article>
          ))
        )}
      </div>

      {totalPages > 1 && (
        <div style={styles.pagination}>
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i + 1}
              onClick={() => setCurrentPage(i + 1)}
              style={styles.pageBtn(currentPage === i + 1)}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  </section>
);

}
