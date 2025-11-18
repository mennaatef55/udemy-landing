import { categories } from "../data/categories";

export default function CategoriesSection() {
  return (
    <section style={{ padding: "40px" }}>
      <h2 style={{ marginBottom: "25px", fontSize: "26px" }}>Top Categories</h2>

      <div style={categoryStyles.grid}>
        {categories.map((cat) => (
          <div key={cat.id} style={categoryStyles.card}>
            <img src={cat.img} alt={cat.title} style={categoryStyles.image} />
            <h3 style={categoryStyles.title}>{cat.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

const categoryStyles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "25px",
  },
  card: {
    background: "#fff",
    borderRadius: "14px",
    overflow: "hidden",
    boxShadow: "0 4px 14px rgba(0,0,0,0.1)",
    cursor: "pointer",
    transition: "0.3s",
  },
  image: { width: "100%", height: "150px", objectFit: "cover" },
  title: {
    padding: "14px",
    fontWeight: "600",
    fontSize: "17px",
  },
};
