import { courses } from "../data/courses";

export default function CoursesSection() {
  return (
    <section style={{ padding: "40px" }}>
      <h2 style={{ marginBottom: "20px", fontSize: "26px" }}>
        Students are viewing
      </h2>

      <div style={courseStyles.grid}>
        {courses.map((course) => (
          <div key={course.id} style={courseStyles.card}>
            <img src={course.img} style={courseStyles.image} alt="" />
            <h3 style={courseStyles.title}>{course.title}</h3>
            <p style={courseStyles.instructor}>{course.instructor}</p>
            <p style={courseStyles.rating}>⭐ {course.rating}</p>
            <strong style={courseStyles.price}>${course.price}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}

const courseStyles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "25px",
  },
  card: {
    background: "#fff",
    padding: "15px",
    borderRadius: "12px",
    boxShadow: "0 4px 14px rgba(0, 0, 0, 0.08)",
    transition: "0.3s",
    cursor: "pointer",
  },
  image: { width: "100%", borderRadius: "10px", marginBottom: "10px" },
  title: { fontSize: "18px", fontWeight: "600" },
  instructor: { color: "#666" },
  price: { fontSize: "18px" },
};
