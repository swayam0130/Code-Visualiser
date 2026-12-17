import React from "react";
import { useNavigate } from "react-router-dom";
import { User } from "lucide-react";
import heroImage from "../assets/images/hero.png";

const Home = () => {
  const navigate = useNavigate();

  // 🔥 Get user from localStorage safely
  const savedUser = localStorage.getItem("user");
  const user = savedUser ? JSON.parse(savedUser) : null;

  // 🔥 Generate initials only if user and name exist
  const initials = user?.name
    ? user.name
        .split(" ")
        .map((word) => word[0])
        .join("")
        .toUpperCase()
    : null;

  return (
    <div style={styles.container}>
      
      {/* NAVBAR */}
      <div style={styles.navbar}>
        <div style={styles.rightSection}>
          
          <div style={styles.navLinks}>
            <span style={styles.link} onClick={() => navigate("/home")}>Home</span>
            <span style={styles.link} onClick={() => navigate("/profile")}>Profile</span>
            <span style={styles.link} onClick={() => navigate("/dashboard")}>Dashboard</span>
            <span style={styles.link} onClick={() => navigate("/login")}>Login</span>
          </div>

          {/* Avatar circle: Shows initials if logged in, else User icon */}
          <div style={styles.avatar}>
            {initials ? initials : <User size={20} color="white" />}
          </div>

        </div>
      </div>

      {/* HERO SECTION */}
      <div style={styles.hero}>
        
        <div style={styles.left}>
          <h1 style={styles.title}>
            VISUALIZE <br />
            YOUR LOGIC <br />
            <span style={styles.gradientText}>IN REAL-TIME</span>
          </h1>

          <p style={styles.subtitle}>
            Transform abstract code into beautiful, interactive flow-maps.
          </p>

          <button
            style={styles.button}
            onClick={() => {
              // 🔥 UPDATED: Now always redirects to Login page
              navigate("/login"); 
            }}
          >
            Get Started
          </button>
        </div>

        <div style={styles.right}>
          <img src={heroImage} alt="visual" style={styles.image} />
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    height: "100vh",
    background: "linear-gradient(135deg, #0f172a, #020617, #1e1b4b)",
    color: "white",
    fontFamily: "Segoe UI, sans-serif",
    overflow: "hidden",
  },
  navbar: {
    width: "fit-content",
    margin: "20px 40px 0 auto",
    padding: "12px 25px",
    borderRadius: "15px",
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(10px)",
    display: "flex",
    alignItems: "center",
    border: "1px solid rgba(0,255,255,0.3)",
    boxShadow: "0 0 20px rgba(0,255,255,0.2)",
  },
  navLinks: {
    display: "flex",
    gap: "20px",
    fontSize: "18px",
  },
  link: {
    cursor: "pointer",
    transition: "0.3s",
  },
  rightSection: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
  },
  avatar: {
    width: "45px",
    height: "45px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #9333ea, #06b6d4)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
    boxShadow: "0 0 10px #06b6d4",
  },
  hero: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "40px 60px 0px 60px",
    marginTop: "-20px",
  },
  left: {
    width: "50%",
    marginTop: "-30px",
  },
  title: {
    fontSize: "60px",
    fontWeight: "bold",
    lineHeight: "1.2",
  },
  gradientText: {
    background: "linear-gradient(90deg, #a855f7, #06b6d4)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  subtitle: {
    marginTop: "20px",
    fontSize: "20px",
    color: "#cbd5f5",
  },
  button: {
    marginTop: "30px",
    padding: "12px 30px",
    fontSize: "18px",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
    background: "linear-gradient(90deg, #9333ea, #06b6d4)",
    color: "white",
    boxShadow: "0 0 15px #06b6d4",
  },
  right: {
    width: "50%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: "90%",
    borderRadius: "20px",
    objectFit: "cover",
    opacity: 0.95,
  },
};

export default Home;