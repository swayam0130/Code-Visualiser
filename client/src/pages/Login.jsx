import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, Mail, ArrowRight } from "lucide-react";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // Helper to extract initials for the navbar circle
  const getInitials = (name) => {
    if (!name) return "U";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 🔥 Calling your backend API
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      // Inside handleLogin in Login.jsx
// Inside Login.jsx handleLogin function
if (response.ok) {
    const initials = getInitials(data.user.name);
    
    // Save these four keys
    localStorage.setItem("userInitials", initials);
    localStorage.setItem("isLoggedIn", "true"); // <--- THIS IS CRITICAL
    localStorage.setItem("token", data.token);
    localStorage.setItem("userEmail", data.user.email);

    navigate("/dashboard");
} else {
        // This displays the error message sent from your Node.js controller
        alert(data.message || "Invalid email or password");
      }
    } catch (error) {
      console.error("Login connection error:", error);
      alert("Server is not responding. Please check if your backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.blob1}></div>
      <div style={styles.loginCard}>
        <h1 style={styles.brandTitle}>
          CODE<span style={{ color: "#6366f1" }}>VIZ</span>
        </h1>

        <h2 style={styles.title}>Login</h2>
        <p style={styles.subtitle}>Please enter your email to continue</p>

        <form onSubmit={handleLogin} style={styles.form}>
          <div style={styles.inputGroup}>
            <Mail size={18} style={styles.inputIcon} />
            <input
              type="email"
              placeholder="Email Address"
              style={styles.input}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="off"
            />
          </div>

          <div style={styles.inputGroup}>
            <Lock size={18} style={styles.inputIcon} />
            <input
              type="password"
              placeholder="Password"
              style={styles.input}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" style={styles.loginButton} disabled={loading}>
            {loading ? "Logging in..." : "Login"} 
            {!loading && <ArrowRight size={18} style={{ marginLeft: "8px" }} />}
          </button>
        </form>

        <p style={styles.footer}>
          Don't have an account?{" "}
          <span style={styles.link} onClick={() => navigate("/register")}>
            Register
          </span>
        </p>
      </div>
    </div>
  );
};

const styles = {
  container: { backgroundColor: "#0F0F0F", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Inter', sans-serif", position: "relative", overflow: "hidden" },
  blob1: { position: "absolute", width: "400px", height: "400px", background: "rgba(99, 102, 241, 0.15)", filter: "blur(80px)", top: "-100px", left: "-100px", borderRadius: "50%" },
  loginCard: { width: "100%", maxWidth: "400px", padding: "40px", borderRadius: "24px", backgroundColor: "rgba(30, 30, 30, 0.6)", backdropFilter: "blur(12px)", border: "1px solid rgba(255, 255, 255, 0.1)", textAlign: "center", zIndex: 1 },
  brandTitle: { color: "#FFF", fontSize: "32px", fontWeight: "900", letterSpacing: "2px", marginBottom: "10px" },
  title: { color: "#FFF", fontSize: "24px", marginBottom: "5px", fontWeight: "700" },
  subtitle: { color: "#888", fontSize: "14px", marginBottom: "30px" },
  form: { display: "flex", flexDirection: "column", gap: "15px" },
  inputGroup: { position: "relative", display: "flex", alignItems: "center" },
  inputIcon: { position: "absolute", left: "15px", color: "#555" },
  input: { width: "100%", padding: "14px 14px 14px 45px", backgroundColor: "#181818", border: "1px solid #333", borderRadius: "12px", color: "#FFF" },
  loginButton: { marginTop: "10px", padding: "14px", backgroundColor: "#6366f1", color: "#FFF", border: "none", borderRadius: "12px", fontSize: "16px", fontWeight: "600", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", opacity: 1 },
  footer: { marginTop: "25px", fontSize: "14px", color: "#666" },
  link: { color: "#6366f1", fontWeight: "600", cursor: "pointer" }
};

export default Login;