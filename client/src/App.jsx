import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import QuestionSelection from "./pages/QuestionSelection";

// Inside your <Routes>
<Route path="/questions" element={<QuestionSelection />} />
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register"; // ✅ ADD THIS
import Dashboard from "./pages/Dashboard";
import Visualizer from "./pages/Visualizer";
import BugDecoder from "./pages/BugDecoder";
import Profile from "./pages/Profile";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Default route */}
        <Route path="/" element={<Navigate to="/home" />} />

        {/* Pages */}
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} /> {/* ✅ ADD THIS */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/visualizer" element={<Visualizer />} />
        <Route path="/debugger" element={<BugDecoder />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;