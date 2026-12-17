import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ChevronLeft, User } from "lucide-react";
// PLURAL IMPORT: matches 'questions.js'
import { topicQuestions } from "../data/questions"; 

const QuestionSelection = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get topic from state or default to Array
  const rawTopic = location.state?.topic || "Array";

  /**
   * SMART MATCHING:
   * Handles "Breadth-First-Search" (data) vs "Breadth First Search" (UI)
   */
  const topicKey = Object.keys(topicQuestions).find((key) => {
    const normalize = (str) => str?.toLowerCase().replace(/[\s-]/g, "") || "";
    return normalize(key) === normalize(rawTopic);
  }) || "Array"; 

  const questions = topicQuestions[topicKey] || [];

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button onClick={() => navigate(-1)} style={styles.backBtn}>
          <ChevronLeft size={24} />
        </button>
        <h1 style={styles.title}>{topicKey} Questions</h1>
        <div style={styles.userIcon}>
          <User size={20} color="white" />
        </div>
      </div>

      <p style={styles.subtitle}>SELECT A SPECIFIC PROBLEM TO VISUALIZE</p>

      <div style={styles.listContainer}>
        {questions.length > 0 ? (
          questions.map((q) => (
            <div 
              key={q.id} 
              style={styles.questionCard}
              onClick={() => navigate("/visualizer", { 
                state: { questionTitle: q.title, topic: topicKey } 
              })}
            >
              <div style={styles.leftSection}>
                <span style={styles.questionId}>{q.id}</span>
                <span style={styles.questionTitle}>{q.title}</span>
              </div>
              <span style={{ ...styles.level, color: q.color }}>{q.level}</span>
            </div>
          ))
        ) : (
          <div style={styles.errorState}>
            <h2 style={{color: '#ef4444'}}>No questions found for "{rawTopic}"</h2>
            <button onClick={() => navigate("/")} style={styles.homeBtn}>Back to Topics</button>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: { backgroundColor: "#0a0a0a", minHeight: "100vh", padding: "40px 8%", color: "#fff", fontFamily: "Inter, sans-serif" },
  header: { display: "flex", alignItems: "center", marginBottom: "40px", position: "relative" },
  backBtn: { background: "#1a1a1a", border: "none", color: "#6366f1", borderRadius: "12px", padding: "10px", cursor: "pointer", marginRight: "20px", display: "flex" },
  title: { fontSize: "32px", fontWeight: "700" },
  userIcon: { position: "absolute", right: 0, backgroundColor: "#8b5cf6", width: "45px", height: "45px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" },
  subtitle: { fontSize: "12px", color: "#555", letterSpacing: "1.5px", marginBottom: "30px", fontWeight: "600" },
  listContainer: { display: "flex", flexDirection: "column", gap: "15px" },
  questionCard: { 
    display: "flex", justifyContent: "space-between", alignItems: "center", 
    backgroundColor: "#111", padding: "25px 40px", borderRadius: "16px", 
    border: "1px solid #1f1f1f", cursor: "pointer", transition: "0.2s"
  },
  leftSection: { display: "flex", gap: "30px", alignItems: "center" },
  questionId: { color: "#333", fontWeight: "700", fontSize: "16px" },
  questionTitle: { fontSize: "18px", fontWeight: "500" },
  level: { fontWeight: "700", fontSize: "14px" },
  errorState: { textAlign: "center", marginTop: "50px" },
  homeBtn: { marginTop: "20px", padding: "10px 20px", backgroundColor: "#6366f1", border: "none", borderRadius: "8px", color: "white", cursor: "pointer" }
};

export default QuestionSelection;