import React from "react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <div style={styles.navbar}>
      <h2 style={styles.logo}>CodeViz</h2>

      <div style={styles.links}>
        <span onClick={() => navigate("/home")}>Home</span>
        <span onClick={() => navigate("/visualizer")}>Explore</span>
        <span onClick={() => navigate("/dashboard")}>Dashboard</span>
        <span onClick={() => navigate("/profile")}>Profile</span>
        <button style={styles.loginBtn} onClick={() => navigate("/login")}>
          Sign In
        </button>
      </div>
    </div>
  );
};

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 40px",
    position: "fixed",
    width: "100%",
    top: 0,
    zIndex: 1000,
    background: "rgba(0,0,0,0.4)",
    backdropFilter: "blur(10px)",
    color: "white",
  },
  logo: {
    fontWeight: "bold",
    letterSpacing: "1px",
  },
  links: {
    display: "flex",
    gap: "25px",
    alignItems: "center",
    cursor: "pointer",
  },
  loginBtn: {
    padding: "8px 16px",
    borderRadius: "20px",
    border: "none",
    background: "#00c6ff",
    color: "white",
    cursor: "pointer",
  },
};

export default Navbar;