import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { User, Mail, Lock, UserPlus } from "lucide-react";

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Helper to get initials from Full Name
  const getInitials = (name) => {
    if (!name) return "??";
    const parts = name.trim().split(" ");
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match");
      return;
    }

    try {
      setLoading(true);
      // Actual API call
      const res = await axios.post("http://localhost:5000/api/auth/register", {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });

      // On Success: Calculate initials and navigate to dashboard
      const initials = getInitials(formData.name);
      navigate("/dashboard", { state: { userInitials: initials } });

    } catch (error) {
  console.error("Auth Error:", error.response || error); // Log this to see the truth
  const errorMsg = error.response?.data?.message || "Registration failed - check console";
  setMessage(errorMsg);
} finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.blob1}></div>
      <div style={styles.blob2}></div>

      <div style={styles.card}>
        <h1 style={styles.brandTitle}>CODE<span style={{color: '#6366f1'}}>VIZ</span></h1>
        <h2 style={styles.title}>Create Account</h2>
        <p style={styles.subtitle}>Join the community and start visualizing</p>

        {message && <p style={styles.errorText}>{message}</p>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.inputGroup}>
            <User size={18} style={styles.inputIcon} />
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>

          <div style={styles.inputGroup}>
            <Mail size={18} style={styles.inputIcon} />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>

          <div style={styles.inputGroup}>
            <Lock size={18} style={styles.inputIcon} />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>

          <div style={styles.inputGroup}>
            <Lock size={18} style={styles.inputIcon} />
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>

          <button type="submit" disabled={loading} style={styles.button}>
            {loading ? "Creating..." : "Register Account"}
            <UserPlus size={18} style={{marginLeft: '10px'}} />
          </button>
        </form>

        <p style={styles.footer}>
          Already have an account?{" "}
          <span style={styles.link} onClick={() => navigate("/login")}>
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

const styles = {
  container: { backgroundColor: "#0F0F0F", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Inter', sans-serif", position: "relative", overflow: "hidden" },
  blob1: { position: "absolute", width: "400px", height: "400px", background: "rgba(99, 102, 241, 0.12)", filter: "blur(80px)", top: "-100px", left: "-100px", borderRadius: "50%" },
  blob2: { position: "absolute", width: "350px", height: "350px", background: "rgba(168, 85, 247, 0.12)", filter: "blur(80px)", bottom: "-50px", right: "-50px", borderRadius: "50%" },
  card: { width: "100%", maxWidth: "420px", padding: "40px", borderRadius: "24px", backgroundColor: "rgba(30, 30, 30, 0.6)", backdropFilter: "blur(12px)", border: "1px solid rgba(255, 255, 255, 0.1)", textAlign: "center", zIndex: 1 },
  brandTitle: { color: "#FFF", fontSize: "28px", fontWeight: "900", letterSpacing: "2px", marginBottom: "5px" },
  title: { color: "#FFF", fontSize: "24px", fontWeight: "700", marginBottom: "8px" },
  subtitle: { color: "#888", fontSize: "14px", marginBottom: "30px" },
  errorText: { color: "#ff4d4d", fontSize: "13px", marginBottom: "15px" },
  form: { display: "flex", flexDirection: "column", gap: "15px" },
  inputGroup: { position: "relative", display: "flex", alignItems: "center" },
  inputIcon: { position: "absolute", left: "15px", color: "#555" },
  input: { width: "100%", padding: "14px 14px 14px 45px", backgroundColor: "#181818", border: "1px solid #333", borderRadius: "12px", color: "#FFF", outline: "none", fontSize: "15px" },
  button: { marginTop: "10px", padding: "14px", backgroundColor: "#6366f1", color: "#FFF", border: "none", borderRadius: "12px", fontSize: "16px", fontWeight: "600", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "0.3s" },
  footer: { marginTop: "25px", fontSize: "14px", color: "#666" },
  link: { color: "#6366f1", fontWeight: "600", cursor: "pointer" }
};

export default Register;