export default function Navbar() {
  return (
    <nav style={navStyles.nav}>
      <h2 style={navStyles.logo}>Skillify</h2>

      <input style={navStyles.search} placeholder="Search for anything" />

      <div style={navStyles.links}>
        <span className="hover">Categories</span>
        <span className="hover">Log in</span>
        <button style={navStyles.signupBtn}>Sign up</button>
      </div>
    </nav>
  );
}

const navStyles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 25px",
    borderBottom: "1px solid #ddd",
    position: "sticky",
    top: 0,
    background: "#fff",
    zIndex: 100,
  },
  logo: { fontSize: "26px", fontWeight: "700" },
  search: {
    width: "40%",
    padding: "10px 15px",
    borderRadius: "10px",
    border: "1px solid #ccc",
  },
  links: { display: "flex", gap: "20px", alignItems: "center" },
  signupBtn: {
    padding: "8px 16px",
    background: "black",
    color: "white",
    borderRadius: "6px",
    fontWeight: "600",
  },
};
