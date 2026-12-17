// Remove any "import * as animationModule from ..." inside handleStart.
// Use these static imports instead at the very top of Visualizer.jsx:
import * as TwoSumModule from "../animations/Array/TwoSumAnimation.js";
import * as ContainsDuplicateModule from "../animations/Array/ContainsDuplicateAnimation.js";
// Top of Visualizer.jsx
import * as ContainerWithMostWaterModule from "../animations/Array/ContainerWithMostWaterAnimation.js";

const ANIMATION_MAP = {
  "Two Sum": TwoSumModule,
  "Contains Duplicate": ContainsDuplicateModule,
  "Container With Most Water": ContainerWithMostWaterModule // Add this mapping
};
import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { 
  ChevronLeft, 
  ChevronRight, 
  Play, 
  RotateCcw, 
  ArrowDown, 
  ChevronDown, 
  Code2,
  Loader2
} from "lucide-react";

// 1. FULL SNIPPET REPOSITORY
const defaultSnippets = {
  "Two Sum": {
    Java: `public int[] twoSum(int[] nums, int target) {\n    Map<Integer, Integer> map = new HashMap<>();\n    for (int i = 0; i < nums.length; i++) {\n        int complement = target - nums[i];\n        if (map.containsKey(complement)) {\n            return new int[] { map.get(complement), i };\n        }\n        map.put(nums[i], i);\n    }\n    return null;\n}`,
    Python: `def two_sum(nums, target):\n    prevMap = {}\n    for i, n in enumerate(nums):\n        diff = target - n\n        if diff in prevMap:\n            return [prevMap[diff], i]\n        prevMap[n] = i\n    return []`
  },
  "Contains Duplicate": {
    Java: `public boolean containsDuplicate(int[] nums) {\n    HashSet<Integer> seen = new HashSet<>();\n    for (int num : nums) {\n        if (seen.contains(num)) return true;\n        seen.add(num);\n    }\n    return false;\n}`,
    Python: `def containsDuplicate(nums):\n    seen = set()\n    for n in nums:\n        if n in seen: return True\n        seen.add(n)\n    return False`
  },
  // ADD THIS SECTION:
  "Container With Most Water": {
    Java: `public int maxArea(int[] height) {\n    int left = 0, right = height.length - 1;\n    int maxArea = 0;\n    while (left < right) {\n        int area = Math.min(height[left], height[right]) * (right - left);\n        maxArea = Math.max(maxArea, area);\n        if (height[left] < height[right]) left++;\n        else right--;\n    }\n    return maxArea;\n}`,
    Python: `def maxArea(height):\n    left, right = 0, len(height) - 1\n    maxArea = 0\n    while left < right:\n        area = min(height[left], height[right]) * (right - left)\n        maxArea = max(maxArea, area)\n        if height[left] < height[right]:\n            left += 1\n        else:\n            right -= 1\n    return maxArea`
  }
};

const Visualizer = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { questionTitle = "Two Sum", topic = "Array" } = location.state || {};

  const [numsInput, setNumsInput] = useState(questionTitle === "Contains Duplicate" ? "[1, 2, 3, 1]" : "[2, 7, 11, 15]");
  const [targetInput, setTargetInput] = useState("9");
  const [currentNums, setCurrentNums] = useState([]);
  const [isCustomMode, setIsCustomMode] = useState(false);
  const [selectedLang, setSelectedLang] = useState("Java");
  const [customCode, setCustomCode] = useState("");
  const [steps, setSteps] = useState([]);
  const [stepIdx, setStepIdx] = useState(-1);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    try { setCurrentNums(JSON.parse(numsInput)); } catch(e) { console.error("Invalid Array Input"); }
  }, [numsInput]);

  const currentStep = steps[stepIdx] || null;
  const seenState = currentStep?.state?.seen || {}; 

  const handleStart = () => {
  setIsRunning(true);
  try {
    // 1. Retrieve the logic from our map using the title from state
    const animationModule = ANIMATION_MAP[questionTitle];

    if (!animationModule) {
      throw new Error(`Animation logic for "${questionTitle}" is not mapped.`);
    }

    const parsedNums = JSON.parse(numsInput);
    
    // Only parse target if the problem is a "Sum" problem
    const parsedTarget = questionTitle.includes("Sum") ? parseInt(targetInput) : null;
    const codeToProcess = isCustomMode ? customCode : (defaultSnippets[questionTitle]?.[selectedLang] || "");

    // 2. Execute the function exported from TwoSumAnimation.js
    const animationSteps = animationModule.getAnimationSteps(parsedNums, parsedTarget, codeToProcess);
    
    if (animationSteps) {
      setSteps(animationSteps);
      setStepIdx(0);
    }
  } catch (e) {
    console.error("Path/Parsing Error:", e);
    alert(`Visualizer Error: ${e.message}`);
  } finally {
    setIsRunning(false);
  }
};

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button onClick={() => navigate(-1)} style={styles.backBtn}><ChevronLeft size={20} /> Back</button>
        <h2 style={styles.pageTitle}>{questionTitle} <span style={{color: '#6366f1'}}>| {topic}</span></h2>
      </div>

      <div style={styles.topControlBar}>
        <div style={styles.inputGroup}>
          <label style={styles.label}>Input Data (Array)</label>
          <input style={styles.input} value={numsInput} onChange={(e) => setNumsInput(e.target.value)} />
        </div>
        
        {questionTitle.includes("Sum") && (
          <div style={styles.inputGroup}>
            <label style={styles.label}>Target / Key</label>
            <input style={{...styles.input, width: "70px"}} value={targetInput} onChange={(e) => setTargetInput(e.target.value)} />
          </div>
        )}

        <div style={{display: 'flex', gap: '12px'}}>
          {!isRunning && stepIdx === -1 ? (
            <button style={styles.playBtn} onClick={handleStart}>
              <Play size={16} fill="white" /> Start Visualization
            </button>
          ) : (
            <div style={{ display: 'flex', gap: '8px' }}>
              <button style={{...styles.navBtn, opacity: stepIdx <= 0 ? 0.5 : 1}} onClick={() => setStepIdx(p => p - 1)} disabled={stepIdx <= 0}><ChevronLeft size={20} /></button>
              <button style={{...styles.navBtn, opacity: stepIdx >= steps.length - 1 ? 0.5 : 1}} onClick={() => setStepIdx(p => p + 1)} disabled={stepIdx >= steps.length - 1}><ChevronRight size={20} /></button>
            </div>
          )}
          <button style={styles.resetBtn} onClick={() => {setStepIdx(-1); setSteps([]);}}>
            <RotateCcw size={16} /> Reset
          </button>
        </div>
      </div>

      <div style={styles.mainLayout}>
        <div style={styles.leftPane}>
          <div style={styles.visualSection}>
            <div style={styles.mathContainer}>
              <h2 style={styles.largeDiff}>{stepIdx === -1 ? "Ready" : (currentStep?.state?.diffText || "Running...")}</h2>
            </div>

            <div style={styles.arrayWrapper}>
              {currentNums.map((num, idx) => (
                <div key={idx} style={styles.elementColumn}>
                  <div style={{...styles.arrowContainer, opacity: (currentStep?.state?.i === idx) ? 1 : 0}}>
                    <ArrowDown size={32} color="#ff4d4d" />
                  </div>
                  <div style={{
                    ...styles.largeBox, 
                    borderColor: (currentStep?.state?.highlightIdx === idx || (currentStep?.isFound && (currentStep?.state?.i === idx || currentStep?.state?.foundIdx === idx))) ? "#ff4d4d" : "#333",
                    backgroundColor: currentStep?.isFound && (currentStep?.state?.i === idx || currentStep?.state?.foundIdx === idx) ? "rgba(255, 77, 77, 0.1)" : "transparent"
                  }}>{num}</div>
                  <span style={styles.idxLabel}>{idx}</span>
                </div>
              ))}
            </div>

            <div style={styles.tableContainer}>
              <h3 style={styles.tableTitle}>DATA STRUCTURE (HASHMAP/SET)</h3>
              <table style={styles.hashTable}>
                <thead><tr><th style={styles.tableCell}>Key</th><th style={styles.tableCell}>Value</th></tr></thead>
                <tbody>
                  {Object.entries(seenState).length > 0 ? Object.entries(seenState).map(([key, val]) => (
                    <tr key={key}><td style={styles.tableCell}>{key}</td><td style={styles.tableCell}>{val}</td></tr>
                  )) : <tr><td colSpan="2" style={styles.emptyCell}>Empty</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div style={styles.rightPane}>
          <div style={styles.codeHeader}>
            <button style={{...styles.modeToggle, backgroundColor: isCustomMode ? "#6366f1" : "#222"}} onClick={() => setIsCustomMode(!isCustomMode)}>
              <Code2 size={14} /> {isCustomMode ? "Switch to Default" : "Use Custom Code"}
            </button>
            {!isCustomMode && (
              <select style={styles.select} value={selectedLang} onChange={(e) => setSelectedLang(e.target.value)}>
                <option value="Java">Java</option>
                <option value="Python">Python</option>
              </select>
            )}
          </div>

          <div style={styles.codeContainer}>
            {isCustomMode ? (
              <textarea style={styles.codeEditor} value={customCode} onChange={(e) => setCustomCode(e.target.value)} />
            ) : (
              <pre style={styles.pre}>
                {(defaultSnippets[questionTitle]?.[selectedLang] || "").split("\n").map((line, i) => {
                  const isHigh = currentStep?.code && line.trim().includes(currentStep.code.trim().substring(0, 10));
                  return (
                    <div key={i} style={{...styles.codeLine, backgroundColor: isHigh ? "rgba(99, 102, 241, 0.2)" : "transparent"}}>
                      <span style={styles.lineNumber}>{i + 1}</span>
                      <code style={{color: isHigh ? "#fff" : "#888"}}>{line}</code>
                    </div>
                  );
                })}
              </pre>
            )}
          </div>
          <div style={styles.stepDescription}>
            <p style={styles.lessonText}>{stepIdx === -1 ? "Initialization..." : currentStep?.explanation}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// ... Styles (Provided in your previous snippet)
const styles = {
  container: { padding: "40px 6%", backgroundColor: "#0f0f0f", minHeight: "100vh", color: "#fff", fontFamily: "'Inter', sans-serif" },
  header: { display: "flex", alignItems: "center", gap: "20px", marginBottom: "30px" },
  backBtn: { background: "none", border: "none", color: "#6366f1", cursor: "pointer", display: "flex", alignItems: "center", gap: "5px" },
  pageTitle: { fontSize: "24px", fontWeight: "700" },
  topControlBar: { display: "flex", gap: "25px", backgroundColor: "#161616", padding: "20px", borderRadius: "16px", border: "1px solid #222", marginBottom: "30px", alignItems: "flex-end" },
  inputGroup: { display: "flex", flexDirection: "column", gap: "5px" },
  label: { fontSize: "11px", color: "#555", textTransform: "uppercase" },
  input: { backgroundColor: "#000", border: "1px solid #333", color: "#fff", padding: "10px", borderRadius: "8px" },
  playBtn: { backgroundColor: "#6366f1", color: "#fff", border: "none", padding: "10px 20px", borderRadius: "8px", cursor: "pointer", fontWeight: "700", display: "flex", gap: "8px", alignItems: 'center' },
  navBtn: { backgroundColor: "#a855f7", color: "#fff", border: "none", padding: "10px 15px", borderRadius: "8px", cursor: "pointer" },
  resetBtn: { backgroundColor: "transparent", color: "#666", border: "1px solid #333", padding: "10px 20px", borderRadius: "8px", cursor: "pointer" },
  mainLayout: { display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: "30px" },
  leftPane: { display: "flex", flexDirection: "column" },
  visualSection: { backgroundColor: "#111", borderRadius: "24px", padding: "40px", border: "1px solid #222", flex: 1, display: "flex", flexDirection: "column", alignItems: "center" },
  mathContainer: { marginBottom: "40px", minHeight: "80px", display: "flex", alignItems: "center" },
  largeDiff: { fontSize: "38px", fontWeight: "700", color: "#ff4d4d", textAlign: "center" },
  arrayWrapper: { display: "flex", gap: "15px", marginBottom: "40px", alignItems: "flex-end" },
  elementColumn: { display: "flex", flexDirection: "column", alignItems: "center", gap: "5px" },
  arrowContainer: { height: "35px", transition: "0.3s ease" },
  largeBox: { width: "70px", height: "70px", display: "flex", alignItems: "center", justifyContent: "center", border: "2px solid #333", borderRadius: "12px", fontSize: "24px", fontWeight: "800" },
  idxLabel: { fontSize: "12px", color: "#444" },
  tableContainer: { width: "100%", maxWidth: "300px" },
  tableTitle: { fontSize: "12px", color: "#444", marginBottom: "10px", textAlign: "center" },
  hashTable: { width: "100%", borderCollapse: "collapse" },
  tableCell: { padding: "10px", borderBottom: "1px solid #222", color: "#fff", textAlign: 'center' },
  emptyCell: { padding: "20px", textAlign: "center", color: "#333" },
  rightPane: { backgroundColor: "#161616", borderRadius: "20px", padding: "30px", border: "1px solid #222", display: 'flex', flexDirection: 'column' },
  codeHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  modeToggle: { border: 'none', color: '#fff', padding: '8px 12px', borderRadius: '8px', cursor: 'pointer', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: '600' },
  dropdownContainer: { position: 'relative', display: 'flex', alignItems: 'center' },
  select: { appearance: 'none', backgroundColor: '#000', color: '#fff', border: '1px solid #333', padding: '6px 30px 6px 12px', borderRadius: '6px', fontSize: '13px', cursor: 'pointer' },
  codeContainer: { backgroundColor: "#000", padding: "10px", borderRadius: "12px", flex: 1, minHeight: '350px' },
  codeEditor: { width: "100%", height: "100%", backgroundColor: "transparent", color: "#fff", border: "none", padding: "10px", fontFamily: "'Fira Code', monospace", fontSize: "13px", lineHeight: "1.6", resize: "none", outline: "none" },
  pre: { margin: 0, padding: 0 },
  codeLine: { display: "flex", gap: "15px", padding: "2px 10px", borderRadius: "4px", fontSize: "13px" },
  lineNumber: { color: "#333", width: "20px", textAlign: "right" },
  stepDescription: { marginTop: "20px", backgroundColor: "#111", padding: "20px", borderRadius: "12px", borderLeft: "4px solid #a855f7" },
  lessonText: { fontSize: "14px", color: "#ccc" }
};

export default Visualizer;