export default function Banner() {
  return (
    <section style={bannerStyles.banner}>
      <div style={bannerStyles.content}>
        <h1 style={bannerStyles.title}>Learning that fits your life</h1>
        <p style={bannerStyles.subtitle}>
          Skills for your future, taught by real-world experts.
        </p>
        <button style={bannerStyles.button}>Explore Courses</button>
      </div>

      <div style={bannerStyles.imageWrapper}>
        <img
          src="https://images.unsplash.com/photo-1516387938699-a93567ec168e?w=900&q=80&auto=format&fit=crop"
          alt="Banner"
          style={bannerStyles.image}
        />
      </div>
    </section>
  );
}

const bannerStyles = {
  banner: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    height: "420px",
    borderRadius: "20px",
    padding: "0 50px",
    background: "#00000010", // optional subtle background
    overflow: "hidden",
    marginBottom: "50px",
  },
  content: {
    color: "#000",
    maxWidth: "450px",
  },
  title: { fontSize: "42px", fontWeight: "700", marginBottom: "10px" },
  subtitle: { fontSize: "18px", marginBottom: "20px" },
  button: {
    padding: "12px 24px",
    background: "#000",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
  },
  imageWrapper: {
    flexShrink: 0,
    width: "50%",
    height: "100%",
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    borderRadius: "20px",
  },
};
