import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { 
  BarChart3, 
  Bug, 
  User, 
  Box, 
  Code2, 
  MessageSquare, 
  Library,
  ChevronLeft 
} from "lucide-react";

const Dashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // State to manage navigation depth
  const [activeCategory, setActiveCategory] = useState(null); 
  const [selectedTopic, setSelectedTopic] = useState(null); // New state for Tier 3

  const initials = location.state?.userInitials || "AN";

  // UPDATED: Full Question Database to match your questions.js file
  const questionData = {
    "Array": [
      { id: "101", title: "Two Sum", difficulty: "Easy" },
      { id: "242", title: "Contains Duplicate", difficulty: "Easy" },
      { id: "011", title: "Container With Most Water", difficulty: "Medium" },
      { id: "033", title: "Search in Rotated Sorted Array", difficulty: "Medium" },
      { id: "042", title: "Trapping Rain Water", difficulty: "Hard" },
    ],
    "Binary Search": [
      { id: "704", title: "Binary Search", difficulty: "Easy" },
      { id: "034", title: "First and Last Position", difficulty: "Medium" },
      { id: "162", title: "Find Peak Element", difficulty: "Medium" },
      { id: "153", title: "Find Minimum in Rotated Array", difficulty: "Medium" },
      { id: "004", title: "Median of Two Sorted Arrays", difficulty: "Hard" },
    ],
    "Bit Manipulation": [
      { id: "338", title: "Counting Bits", difficulty: "Easy" },
      { id: "268", title: "Missing Number", difficulty: "Easy" },
      { id: "231", title: "Power of Two", difficulty: "Easy" },
      { id: "136", title: "Single Number", difficulty: "Easy" },
      { id: "190", title: "Reverse Bits", difficulty: "Easy" },
    ],
    "Breadth-First Search": [
      { id: "102", title: "Binary Tree Level Order Traversal", difficulty: "Medium" },
      { id: "207", title: "Course Schedule", difficulty: "Medium" },
      { id: "200", title: "Number of Islands", difficulty: "Medium" },
      { id: "1091", title: "Shortest Path in Binary Matrix", difficulty: "Medium" },
      { id: "127", title: "Word Ladder", difficulty: "Hard" },
    ],
    "Counting": [
      { id: "387", title: "First Unique Character", difficulty: "Easy" },
      { id: "1094", title: "Largest Value Label", difficulty: "Medium" },
      { id: "594", title: "Longest Harmonious", difficulty: "Easy" },
      { id: "169", title: "Majority Element", difficulty: "Easy" },
      { id: "347", title: "Top K", difficulty: "Medium" },
    ],
    "Depth-First Search": [
      { id: "1448", title: "Count Good Nodes", difficulty: "Medium" },
      { id: "1020", title: "Number of Enclaves", difficulty: "Medium" },
      { id: "547", title: "Number of Provinces", difficulty: "Medium" },
      { id: "695", title: "Max Area of Island", difficulty: "Medium" },
      { id: "098", title: "Validate Binary Search Tree", difficulty: "Medium" },
    ],
    "Dynamic Programming": [
      { id: "070", title: "Climbing Stairs", difficulty: "Easy" },
      { id: "509", title: "Fibonacci Number", difficulty: "Easy" },
      { id: "198", title: "House Robber", difficulty: "Medium" },
      { id: "1143", title: "Longest Common Subsequence", difficulty: "Medium" },
      { id: "322", title: "Coin Change", difficulty: "Medium" },
    ],
    "Graph Theory": [
      { id: "133", title: "Clone Graph", difficulty: "Medium" },
      { id: "210", title: "Course Schedule II", difficulty: "Medium" },
      { id: "310", title: "Minimum Height Trees", difficulty: "Medium" },
      { id: "743", title: "Network Delay Time", difficulty: "Medium" },
      { id: "886", title: "Possible Bipartition", difficulty: "Medium" },
    ],
    "Greedy": [
      { id: "055", title: "Jump Game", difficulty: "Medium" },
      { id: "179", title: "Largest Number", difficulty: "Medium" },
      { id: "409", title: "Longest Palindrome", difficulty: "Easy" },
      { id: "435", title: "Non-overlapping Intervals", difficulty: "Medium" },
      { id: "134", title: "Gas Station", difficulty: "Medium" },
    ],
    "Hash Table": [
      { id: "001", title: "Two Sum", difficulty: "Easy" },
      { id: "128", title: "Longest Consecutive Sequence", difficulty: "Medium" },
      { id: "073", title: "Set Matrix Zeroes", difficulty: "Medium" },
      { id: "036", title: "Valid Sudoku", difficulty: "Medium" },
      { id: "049", title: "Group Anagrams", difficulty: "Medium" },
    ],
    "Heap (Priority Queue)": [
      { id: "855", title: "Exam Room", difficulty: "Medium" },
      { id: "023", title: "Merge K Sorted List", difficulty: "Hard" },
      { id: "621", title: "Task Scheduler", difficulty: "Medium" },
      { id: "505", title: "The Maze 2", difficulty: "Medium" },
      { id: "218", title: "The Skyline Problem", difficulty: "Hard" },
    ],
    "Linked List": [
      { id: "021", title: "Merge Two Sorted List", difficulty: "Easy" },
      { id: "086", title: "Partition List", difficulty: "Medium" },
      { id: "019", title: "Remove Nth Node From End", difficulty: "Medium" },
      { id: "061", title: "Rotate List", difficulty: "Medium" },
      { id: "024", title: "Swap Nodes in Pairs", difficulty: "Medium" },
    ],
    "Math": [
      { id: "009", title: "Palindrome Number", difficulty: "Easy" },
      { id: "069", title: "Sqrt(x)", difficulty: "Easy" },
      { id: "043", title: "Multiply Strings", difficulty: "Medium" },
      { id: "007", title: "Reverse Integer", difficulty: "Medium" },
      { id: "050", title: "Pow(x, n)", difficulty: "Medium" },
    ],
    "Matrix": [
      { id: "048", title: "Rotate Image", difficulty: "Medium" },
      { id: "079", title: "Word Search", difficulty: "Medium" },
      { id: "054", title: "Spiral Matrix", difficulty: "Medium" },
      { id: "036", title: "Valid Sudoku", difficulty: "Medium" },
      { id: "240", title: "Search a 2D Matrix II", difficulty: "Medium" },
    ],
    "Prefix Sum": [
      { id: "724", title: "Find Pivot Index", difficulty: "Easy" },
      { id: "209", title: "Minimum Size Subarray Sum", difficulty: "Medium" },
      { id: "238", title: "Product of Array Except Self", difficulty: "Medium" },
      { id: "303", title: "Range Sum Query", difficulty: "Easy" },
      { id: "848", title: "Shifting Letter", difficulty: "Medium" },
    ],
    "Simulation": [
      { id: "682", title: "Baseball", difficulty: "Easy" },
      { id: "412", title: "Fizz Buzz", difficulty: "Easy" },
      { id: "289", title: "Game of Life", difficulty: "Medium" },
      { id: "495", title: "Teemo Attacking", difficulty: "Easy" },
      { id: "068", title: "Text Justification", difficulty: "Hard" },
    ],
    "Sorting": [
      { id: "015", title: "3Sum", difficulty: "Medium" },
      { id: "018", title: "4Sum", difficulty: "Medium" },
      { id: "164", title: "Maximum Gap", difficulty: "Hard" },
      { id: "218", title: "Skyline Problem", difficulty: "Hard" },
      { id: "075", title: "Sort Color", difficulty: "Medium" },
    ],
    "String": [
      { id: "020", title: "Valid Parentheses", difficulty: "Easy" },
      { id: "003", title: "Longest Substring Without Repeating Characters", difficulty: "Medium" },
      { id: "014", title: "Longest Common Prefix", difficulty: "Easy" },
      { id: "125", title: "Valid Palindrome", difficulty: "Easy" },
      { id: "005", title: "Longest Palindromic Substring", difficulty: "Medium" },
    ],
    "Tree": [
      { id: "104", title: "Maximum Depth of Binary Tree", difficulty: "Easy" },
      { id: "226", title: "Invert Binary Tree", difficulty: "Easy" },
      { id: "102", title: "Level Order Traversal", difficulty: "Medium" },
      { id: "236", title: "Lowest Common Ancestor", difficulty: "Medium" },
      { id: "124", title: "Binary Tree Maximum Path Sum", difficulty: "Hard" },
    ],
    "Two Pointers": [
      { id: "1768", title: "Merge Strings Alternately", difficulty: "Easy" },
      { id: "011", title: "Container With Most Water", difficulty: "Medium" },
      { id: "015", title: "3Sum", difficulty: "Medium" },
      { id: "026", title: "Remove Duplicates", difficulty: "Easy" },
      { id: "042", title: "Trapping Rain Water", difficulty: "Hard" },
    ]
  };

  const topics = [
    "Array", "String", "Hash Table", "Math", "Dynamic Programming", 
    "Sorting", "Greedy", "Depth-First Search", "Binary Search", "Linked List", 
    "Bit Manipulation", "Matrix", "Tree", "Breadth-First Search", "Two Pointers", 
    "Prefix Sum", "Heap (Priority Queue)", "Simulation", "Counting", "Graph Theory"
  ].sort();

  // Smart Back Navigation
  const handleBack = () => {
    if (selectedTopic) {
      setSelectedTopic(null); // Go from Questions back to Topics
    } else {
      setActiveCategory(null); // Go from Topics back to Main Dashboard
    }
  };

  const handleTopicClick = (topic) => {
    setSelectedTopic(topic); // Move to Tier 3 (Question List)
  };

  const handleQuestionClick = (q) => {
    const route = activeCategory === "Visualizer" ? "/visualizer" : "/debugger";
    navigate(route, { 
      state: { 
        topic: selectedTopic, 
        questionId: q.id, 
        questionTitle: q.title 
      } 
    });
  };

  return (
    <div style={styles.container}>
      {/* Header Section */}
      <div style={styles.header}>
        <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
          {activeCategory && (
            <div style={styles.backCircle} onClick={handleBack}>
              <ChevronLeft size={20} color="#6366f1" />
            </div>
          )}
          <h1 style={styles.title}>
            {selectedTopic 
              ? `${selectedTopic} Questions` 
              : activeCategory 
                ? `${activeCategory} Topics` 
                : "Dashboard"}
          </h1>
        </div>
        <div style={styles.topProfileAvatar}>{initials}</div>
      </div>

      {!activeCategory ? (
        /* --- TIER 1: MAIN DASHBOARD VIEW --- */
        <>
          <div style={styles.topCardContainer}>
            <Card 
              icon={<BarChart3 size={40} />} 
              glowColor="#6366f1"
              title="Algorithm Visualizer" 
              desc="Visualize algorithms step-by-step." 
              onClick={() => setActiveCategory("Visualizer")}
            />
            <Card 
              icon={<Bug size={40} />} 
              glowColor="#a855f7"
              title="Bug Decoder" 
              desc="Find logical errors with guided hints." 
              onClick={() => setActiveCategory("Bug Decoder")}
            />
            <Card 
              icon={<User size={40} />} 
              glowColor="#ec4899"
              title="Profile" 
              desc="Track your progress and achievements." 
              onClick={() => navigate("/profile")}
            />
          </div>

          <div style={styles.extraFeaturesSection}>
            <h2 style={styles.sectionHeader}>Extra Features & Tools</h2>
            <div style={styles.bottomCardGrid}>
              <SecondaryCard icon={<Box size={24} color="#6366f1" />} title="Data Structure Sandbox" desc="Practice custom structures." />
              <SecondaryCard icon={<Code2 size={24} color="#6366f1" />} title="Code Playground" desc="Write and test snippets." />
              <SecondaryCard icon={<MessageSquare size={24} color="#6366f1" />} title="Community Forums" desc="Discuss with peers." />
              <SecondaryCard icon={<Library size={24} color="#6366f1" />} title="Resource Library" desc="Algorithm documentation." />
            </div>
          </div>
        </>
      ) : !selectedTopic ? (
        /* --- TIER 2: TOPIC SELECTION VIEW --- */
        <div style={styles.topicSelectionWrapper}>
          <p style={styles.instructionText}>Select a module to begin visualization or debugging</p>
          <div style={styles.topicGrid}>
            {topics.map((topic, index) => (
              <TopicTag 
                key={index} 
                label={topic} 
                onClick={() => handleTopicClick(topic)} 
              />
            ))}
          </div>
        </div>
      ) : (
        /* --- TIER 3: QUESTION SELECTION VIEW --- */
        <div style={styles.questionListWrapper}>
          <p style={styles.instructionText}>Select a specific problem to {activeCategory.toLowerCase()}</p>
          <div style={styles.questionList}>
            {(questionData[selectedTopic] || []).map((q) => (
              <div key={q.id} style={styles.questionCard} onClick={() => handleQuestionClick(q)}>
                <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
                  <span style={styles.questionId}>#{q.id}</span>
                  <span style={styles.questionTitle}>{q.title}</span>
                </div>
                <span style={{ 
                  ...styles.difficulty, 
                  color: q.difficulty === "Easy" ? "#00b8a3" : q.difficulty === "Medium" ? "#ffc01e" : "#ff375f" 
                }}>
                  {q.difficulty}
                </span>
              </div>
            ))}
            {(!questionData[selectedTopic] || questionData[selectedTopic].length === 0) && (
              <p style={styles.emptyText}>No questions currently available for {selectedTopic}.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

/* --- SUB-COMPONENTS --- */

const TopicTag = ({ label, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <div 
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        ...styles.topicTag,
        backgroundColor: isHovered ? "rgba(99, 102, 241, 0.1)" : "#1a1a1a",
        color: isHovered ? "#6366f1" : "#ccc",
        borderColor: isHovered ? "#6366f1" : "#2a2a2a",
        transform: isHovered ? "translateY(-5px)" : "translateY(0)",
        boxShadow: isHovered ? "0 10px 20px rgba(0,0,0,0.4)" : "none"
      }}
    >
      {label}
    </div>
  );
};

const Card = ({ icon, title, desc, onClick, glowColor }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div 
      style={{
        ...styles.primaryCard,
        transform: hovered ? "translateY(-8px)" : "translateY(0)",
        borderColor: hovered ? glowColor : "#333",
        boxShadow: hovered ? `0 10px 30px ${glowColor}33` : "0 8px 16px rgba(0,0,0,0.4)",
      }} 
      onClick={onClick} 
      onMouseEnter={() => setHovered(true)} 
      onMouseLeave={() => setHovered(false)}
    >
      <div style={{...styles.iconWrapper, color: hovered ? glowColor : "#fff"}}>{icon}</div>
      <h3 style={styles.cardTitleMain}>{title}</h3>
      <p style={styles.cardDescMain}>{desc}</p>
    </div>
  );
};

const SecondaryCard = ({ icon, title, desc }) => (
  <div style={styles.secondaryCard}>
    <div style={styles.iconWrapperSmall}>{icon}</div>
    <h4 style={styles.cardTitleSecondary}>{title}</h4>
    <p style={styles.cardDescSecondary}>{desc}</p>
  </div>
);

/* --- STYLES --- */

const styles = {
  container: { 
    backgroundColor: "#121212", color: "#FFFFFF", minHeight: "100vh", 
    padding: "60px 8%", fontFamily: "'Inter', sans-serif" 
  },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "50px" },
  title: { fontSize: "36px", fontWeight: "700", letterSpacing: "-1px" },
  backCircle: { 
    width: "40px", height: "40px", borderRadius: "50%", backgroundColor: "#1a1a1a", 
    display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", border: "1px solid #333" 
  },
  topProfileAvatar: { 
    width: "48px", height: "48px", borderRadius: "50%", 
    background: "linear-gradient(135deg, #6366f1, #a855f7)", 
    display: "flex", alignItems: "center", justifyContent: "center", 
    fontWeight: "800", fontSize: "14px", color: "#fff", boxShadow: "0 0 20px rgba(99, 102, 241, 0.4)" 
  },
  topCardContainer: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "30px", marginBottom: "80px" },
  primaryCard: { 
    backgroundColor: "#1E1E1E", padding: "45px 25px", borderRadius: "24px", 
    textAlign: "center", border: "1px solid #333", cursor: "pointer", transition: "all 0.3s ease" 
  },
  iconWrapper: { marginBottom: "20px", display: "flex", justifyContent: "center" },
  cardTitleMain: { fontSize: "22px", marginBottom: "12px", fontWeight: "600" },
  cardDescMain: { color: "#888", fontSize: "15px", lineHeight: "1.6" },

  topicSelectionWrapper: { animation: "fadeIn 0.4s ease-out" },
  instructionText: { color: "#555", fontSize: "14px", marginBottom: "25px", textTransform: "uppercase", letterSpacing: "1.5px" },
  topicGrid: { 
    display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", 
    gap: "16px", marginBottom: "60px" 
  },
  topicTag: { 
    padding: "20px 15px", borderRadius: "16px", border: "1px solid #2a2a2a", 
    textAlign: "center", cursor: "pointer", fontSize: "14px", fontWeight: "500", 
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)" 
  },

  // Question List Styles
  questionListWrapper: { animation: "fadeIn 0.4s ease-out" },
  questionList: { display: "flex", flexDirection: "column", gap: "12px" },
  questionCard: { 
    display: "flex", justifyContent: "space-between", alignItems: "center", 
    padding: "20px 30px", backgroundColor: "#1a1a1a", borderRadius: "16px", 
    border: "1px solid #2a2a2a", cursor: "pointer", transition: "0.2s ease" 
  },
  questionId: { color: "#555", fontWeight: "800", fontSize: "14px", width: "50px" },
  questionTitle: { fontSize: "16px", fontWeight: "500", color: "#eee" },
  difficulty: { fontSize: "13px", fontWeight: "700" },
  emptyText: { color: "#444", textAlign: "center", marginTop: "40px" },

  extraFeaturesSection: { width: "100%" },
  sectionHeader: { marginBottom: "40px", fontSize: "18px", color: "#444", fontWeight: "600", textTransform: "uppercase", letterSpacing: "2px" },
  bottomCardGrid: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px" },
  secondaryCard: { backgroundColor: "#181818", padding: "30px 20px", borderRadius: "20px", border: "1px solid #252525", textAlign: "center" },
  iconWrapperSmall: { marginBottom: "15px", display: "flex", justifyContent: "center" },
  cardTitleSecondary: { fontSize: "16px", marginBottom: "8px", fontWeight: "600" },
  cardDescSecondary: { color: "#666", fontSize: "13px", lineHeight: "1.4" },
};

export default Dashboard;