 
import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import DashboardIcon from '@mui/icons-material/Dashboard';
import GroupsIcon from '@mui/icons-material/Groups';
import WorkIcon from '@mui/icons-material/Work';
import AssignmentIcon from '@mui/icons-material/Assignment';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const links = [
    { name: "Dashboard", path: "/dashboard", icon: <DashboardIcon style={{ fontSize: 22, marginRight: 6 }} /> },
    { name: "Employees", path: "/employees", icon: <GroupsIcon style={{ fontSize: 22, marginRight: 6 }} /> },
    { name: "Projects", path: "/projects", icon: <WorkIcon style={{ fontSize: 22, marginRight: 6 }} /> },
    { name: "Assignments", path: "/assignments", icon: <AssignmentIcon style={{ fontSize: 22, marginRight: 6 }} /> },
  ];

  const activeStyle = {
    color: "#4f46e5",
    fontWeight: 600,
    borderBottom: "2px solid #4f46e5",
  };

  const showBackButton = location.pathname !== "/dashboard"; 

  return (
    <nav style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "10px 20px",
      backgroundColor: "#fff",
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      borderRadius: "8px",
      marginBottom: "20px"
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        {showBackButton && (
          <button 
            onClick={() => navigate(-1)} 
            style={{
              display: "flex",
              alignItems: "center",
              gap: "4px",
              padding: "6px 10px",
              borderRadius: "6px",
              border: "none",
              backgroundColor: "#f3f4f6",
              cursor: "pointer",
              fontWeight: 500,
              transition: "all 0.2s"
            }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = "#e5e7eb"}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = "#f3f4f6"}
          >
            <ArrowBackIcon style={{ fontSize: 20 }} /> Back
          </button>
        )}
        <div style={{ fontWeight: 600, fontSize: "18px", color: "#1f2937" }}>Defect Tracker</div>
      </div>

      <div style={{ display: "flex", gap: "24px", alignItems: "center" }}>
        {links.map(link => (
          <Link
            key={link.path}
            to={link.path}
            style={{
              display: "flex",
              alignItems: "center",
              padding: "6px 8px",
              borderRadius: "6px",
              textDecoration: "none",
              color: location.pathname === link.path ? "#4f46e5" : "#374151",
              fontWeight: location.pathname === link.path ? 600 : 500,
              borderBottom: location.pathname === link.path ? "2px solid #4f46e5" : "2px solid transparent",
              transition: "all 0.2s"
            }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = "#f3f4f6"}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = "transparent"}
          >
            {link.icon}
            {link.name}
          </Link>
        ))}
      </div>
    </nav>
  );
}
