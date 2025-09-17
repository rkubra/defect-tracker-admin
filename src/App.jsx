
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import EmployeeManagement from "./pages/EmployeeManagement";
import Projects from "./pages/Projects";
import Assignments from "./pages/Assignments";
import "./index.css";

export default function App() {
  return (
    <Router>
      <Navbar />
      <div className="container">
        <div className="header-title">Defect Tracker — Admin Panel</div>
        <Routes>
          
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/employees" element={<EmployeeManagement />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/assignments" element={<Assignments />} />
        </Routes>
      </div>
    </Router>
  );
}
