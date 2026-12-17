import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ChevronLeft, Play, Bug, ArrowUp, Lightbulb, Loader2, ShieldCheck } from "lucide-react";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI("AIzaSyDytPDOVhlCmjBehV_f3U0Cems3SNxWjMg");

const BugDecoder = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [code, setCode] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  // 🛠️ FAIL-SAFE: Local Logic for Common DSA Bugs
  const runLocalCheck = (inputCode) => {
    if (inputCode.includes("map.put") && inputCode.indexOf("map.put") < inputCode.indexOf("containsKey")) {
      return {
        line: inputCode.split('\n').findIndex(l => l.includes("map.put")),
        column: 12,
        type: "LogicError",
        message: "Hashing collision: You are inserting the element before checking for the complement. This allows the algorithm to pick the same index twice.",
        fix: "// Move this line below the if-check"
      };
    }
    if (inputCode.includes("target + nums")) {
      return {
        line: inputCode.split('\n').findIndex(l => l.includes("target + nums")),
        column: 25,
        type: "FormulaError",
        message: "Incorrect complement formula. For Two Sum, the complement should be (target - nums[i]).",
        fix: "int complement = target - nums[i];"
      };
    }
    return null;
  };

  const handleDebug = async () => {
    if (!code.trim()) return;
    setLoading(true);
    setAnalysis(null);

    try {
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      const prompt = `Return ONLY JSON: {"line": number, "column": number, "type": "string", "message": "string", "fix": "string"} Analyze: ${code}`;

      const result = await model.generateContent(prompt);
      const text = result.response.text();
      const match = text.match(/\{[\s\S]*\}/);
      if (!match) throw new Error("JSON_FAIL");
      
      const data = JSON.parse(match[0]);
      applyAnalysis(data);

    } catch (err) {
      console.warn("API Offline - Switching to Local Engine");
      const localResult = runLocalCheck(code);
      if (localResult) {
        applyAnalysis(localResult);
      } else {
        applyAnalysis({
          line: 0, type: "SyncError",
          message: "Unable to reach AI server. Please check your internet connection or API key quota.",
          fix: "// Re-run scan"
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const applyAnalysis = (data) => {
    const topOffset = 25 + (data.line * 21) + 2;
    const leftOffset = 60 + (data.column * 8);
    setAnalysis({ ...data, top: `${topOffset}px`, left: `${leftOffset}px` });
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button onClick={() => navigate(-1)} style={styles.backBtn}><ChevronLeft size={18} /> Back</button>
        <h1 style={styles.title}>Visual Debugger <ShieldCheck size={20} color="#6366f1" /></h1>
      </div>

      <div style={styles.mainLayout}>
        <div style={styles.editorSection}>
          <div style={styles.sectionLabel}><Bug size={14} /> Source Tracing</div>
          <div style={styles.editorWrapper}>
            <div style={styles.gutter}>
              {code.split('\n').map((_, i) => <div key={i} style={styles.lineNo}>{i + 1}</div>)}
            </div>
            <textarea
              value={code}
              onChange={(e) => {setCode(e.target.value); setAnalysis(null);}}
              style={styles.textarea}
              spellCheck="false"
              placeholder="// Paste code to debug..."
            />
            {analysis && analysis.type !== "SyncError" && (
              <div style={{ ...styles.errorOverlay, top: analysis.top, left: analysis.left }}>
                <div style={styles.errorMarker}>
                  <ArrowUp size={14} color="#f87171" strokeWidth={3} />
                  <div style={styles.tooltip}><b>{analysis.type}:</b> {analysis.message}</div>
                </div>
              </div>
            )}
          </div>
          <button style={styles.button} onClick={handleDebug} disabled={loading}>
            {loading ? <Loader2 className="animate-spin" size={16} /> : <Play size={16} fill="currentColor" />}
            {loading ? "Tracing..." : "Deep Scan"}
          </button>
        </div>

        <div style={styles.outputSection}>
          <h3 style={styles.outputTitle}>Diagnostics</h3>
          {analysis ? (
            <div style={styles.fixContainer}>
              <div style={styles.fixLabel}><Lightbulb size={14} color="#fbbf24" /> Analysis</div>
              <p style={styles.explanationText}>{analysis.message}</p>
              <div style={{ ...styles.fixLabel, marginTop: '20px' }}><Bug size={14} color="#a855f7" /> Suggested Correction</div>
              <code style={styles.fixCode}>{analysis.fix}</code>
            </div>
          ) : (
            <div style={styles.placeholderBox}>
              <p style={styles.placeholderText}>Run debugger to scan for anomalies.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { padding: "40px 6%", backgroundColor: "#0a0a0a", minHeight: "100vh", color: "#d1d5db", fontFamily: "'Inter', sans-serif" },
  header: { display: "flex", alignItems: "center", gap: "12px", marginBottom: "30px" },
  backBtn: { background: "none", border: "none", color: "#6366f1", cursor: "pointer", display: "flex", alignItems: "center", gap: "5px" },
  title: { fontSize: "22px", fontWeight: "700", display: 'flex', alignItems: 'center', gap: '10px' },
  mainLayout: { display: "grid", gridTemplateColumns: "1.6fr 0.9fr", gap: "30px" },
  editorSection: { display: "flex", flexDirection: "column", gap: "12px" },
  sectionLabel: { color: "#4b5563", fontSize: "11px", textTransform: "uppercase", fontWeight: '700' },
  editorWrapper: { position: 'relative', borderRadius: '8px', overflow: 'hidden', border: '1px solid #262626' },
  gutter: { position: 'absolute', left: 0, top: 0, bottom: 0, width: '45px', backgroundColor: '#111', padding: '25px 0', borderRight: '1px solid #262626', zIndex: 2 },
  lineNo: { color: '#3f3f46', fontSize: '11px', fontFamily: 'monospace', textAlign: 'center', lineHeight: '21px' },
  textarea: { 
    width: "100%", height: "450px", padding: "25px 25px 25px 60px", 
    backgroundColor: "#141414", border: "none", color: "#e5e7eb", 
    fontFamily: "'Fira Code', monospace", fontSize: "14px", lineHeight: "21px", 
    outline: "none", resize: "none", whiteSpace: "pre"
  },
  button: { alignSelf: "flex-start", padding: "10px 24px", backgroundColor: "#6366f1", color: "white", border: "none", borderRadius: "6px", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px", fontWeight: "600" },
  errorOverlay: { position: 'absolute', pointerEvents: 'none', zIndex: 10 },
  errorMarker: { display: 'flex', flexDirection: 'column', alignItems: 'flex-start' },
  tooltip: { backgroundColor: '#1e1e1e', color: '#f87171', padding: '8px 12px', borderRadius: '4px', fontSize: '11px', marginTop: '2px', border: '1px solid #452222', maxWidth: '280px' },
  outputSection: { backgroundColor: "#111", padding: "25px", borderRadius: "12px", border: "1px solid #262626", height: "fit-content" },
  outputTitle: { fontSize: "15px", marginBottom: "20px", color: "#fff" },
  fixContainer: { backgroundColor: "#0a0a0a", padding: "20px", borderRadius: "8px", borderLeft: "3px solid #6366f1" },
  fixLabel: { fontSize: "10px", color: "#6b7280", marginBottom: "8px", textTransform: "uppercase", display: 'flex', alignItems: 'center', gap: '6px' },
  explanationText: { fontSize: '13px', color: '#9ca3af', lineHeight: '1.6' },
  fixCode: { color: "#34d399", display: "block", marginTop: "10px", fontFamily: "'Fira Code', monospace", fontSize: "12px" },
  placeholderBox: { height: '150px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px dashed #262626', borderRadius: '8px' },
  placeholderText: { color: "#4b5563", fontSize: '12px' }
};

export default BugDecoder;