
import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom"; 
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";
import GroupsIcon from '@mui/icons-material/Groups';
import WorkIcon from '@mui/icons-material/Work';
import AssignmentIcon from '@mui/icons-material/Assignment';
import BarChartIcon from '@mui/icons-material/BarChart';
import InfoIcon from '@mui/icons-material/Info';

export default function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation(); // <-- added
  const [employeeCount, setEmployeeCount] = useState(0);
  const [projectCount, setProjectCount] = useState(0);
  const [assignmentCount, setAssignmentCount] = useState(0);
  const [recentActivity, setRecentActivity] = useState([]);
  const [loading, setLoading] = useState(true);

  function toDateObj(raw) {
    if (!raw) return null;
    if (typeof raw.toDate === "function") return raw.toDate();
    if (typeof raw === "number") return new Date(raw);
    if (raw.seconds) return new Date(raw.seconds * 1000);
    if (raw instanceof Date) return raw;
    return null;
  }

  async function fetchAll() {
    setLoading(true);
    try {
      const [empSnap, projSnap, assignSnap] = await Promise.all([
        getDocs(collection(db, "employees")),
        getDocs(collection(db, "projects")),
        getDocs(collection(db, "assignments")),
      ]);

      setEmployeeCount(empSnap.size);
      setProjectCount(projSnap.size);
      setAssignmentCount(assignSnap.size);

      const emps = empSnap.docs.map(d => ({ id: d.id, _snap: d, ...d.data() }));
      const projs = projSnap.docs.map(d => ({ id: d.id, _snap: d, ...d.data() }));
      const assigns = assignSnap.docs.map(d => ({ id: d.id, _snap: d, ...d.data() }));

      const items = [];

      emps.forEach(e => {
        const dt = toDateObj(e.createdAt ?? e._snap?.createTime);
        if (dt) items.push({
          type: "employee",
          date: dt,
          text: `New employee: ${e.name ?? e.employeeId}`,
          link: "/employees"
        });
      });

      projs.forEach(p => {
        const dt = toDateObj(p.createdAt ?? p._snap?.createTime);
        if (dt) items.push({
          type: "project",
          date: dt,
          text: `New project: ${p.name ?? p.projectId}`,
          link: "/projects"
        });
      });

      assigns.forEach(a => {
        const dt = toDateObj(a.assignedAt ?? a._snap?.createTime);
        if (dt) items.push({
          type: "assignment",
          date: dt,
          text: `Assigned ${a.employeeId ?? "Employee"} → ${a.projectId ?? "Project"} (${a.role ?? "Member"})`,
          link: "/assignments"
        });
      });

      items.sort((a, b) => b.date - a.date);
      setRecentActivity(items.slice(0, 6));
    } catch (err) {
      console.error("Dashboard fetch error:", err);
    }
    setLoading(false);
  }

  // <-- updated useEffect to depend on location.pathname
  useEffect(() => { 
    fetchAll(); 
  }, [location.pathname]);

  const statsCards = [
    { title: "Employees", count: employeeCount, icon: <GroupsIcon style={{ fontSize: 40, color: '#4f46e5' }} />, bg: "#eef2ff", link: "/employees" },
    { title: "Projects", count: projectCount, icon: <WorkIcon style={{ fontSize: 40, color: '#16a34a' }} />, bg: "#dcfce7", link: "/projects" },
    { title: "Assignments", count: assignmentCount, icon: <AssignmentIcon style={{ fontSize: 40, color: '#f97316' }} />, bg: "#fff7ed", link: "/assignments" },
  ];

  const quickActions = [
    { title: "Add Employee", icon: <GroupsIcon />, action: () => navigate("/employees") },
    { title: "Add Project", icon: <WorkIcon />, action: () => navigate("/projects") },
    { title: "Assign Project", icon: <AssignmentIcon />, action: () => navigate("/assignments") },
    { title: "Reports", icon: <BarChartIcon />, action: () => alert("Reports coming soon!") },
    { title: "Help & Info", icon: <InfoIcon />, action: () => alert("Documentation coming soon!") },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <div className="card" style={{ padding: "20px", marginBottom: "20px", borderRadius: "12px" }}>
        <h2 style={{ marginBottom: "8px" }}>Defect Tracker — Admin Panel</h2>
        <p className="small-muted">Welcome! This dashboard gives a quick overview of your tracker and recent changes.</p>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: "40px" }}>
          <p>Loading dashboard...</p>
        </div>
      ) : (
        <>
          {/* Stats Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "16px", marginBottom: "20px" }}>
            {statsCards.map((c, idx) => (
              <div key={idx}
                style={{
                  display: "flex", alignItems: "center", padding: "20px",
                  borderRadius: "12px", backgroundColor: c.bg, cursor: "pointer",
                  transition: "transform 0.2s, box-shadow 0.2s",
                }}
                onClick={() => navigate(c.link)}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.12)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div style={{ marginRight: "16px" }}>{c.icon}</div>
                <div>
                  <h3 style={{ margin: 0 }}>{c.title}</h3>
                  <p className="small-muted" style={{ margin: 0 }}>{c.count} {c.title.toLowerCase()}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Main two-column layout */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: "16px", alignItems: "start", marginBottom: "20px" }}>
            {/* Left: Quick Actions */}
            <div className="card" style={{ padding: "20px", borderRadius: "12px" }}>
              <h3>Quick Actions</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "12px" }}>
                {quickActions.map((a, idx) => (
                  <button key={idx} onClick={a.action}
                    style={{
                      display: "flex", alignItems: "center", gap: "8px",
                      padding: "10px 18px", borderRadius: "8px", border: "none",
                      backgroundColor: "#f3f4f6", cursor: "pointer", fontWeight: 500,
                      transition: "transform 0.2s, box-shadow 0.2s",
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.transform = "scale(1.05)";
                      e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)";
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.transform = "scale(1)";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  >
                    {a.icon} {a.title}
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Recent Activity */}
            <div className="card" style={{ padding: "16px", borderRadius: "12px" }}>
              <h3>Recent Activity</h3>
              <p className="small-muted" style={{ marginTop: 6 }}>Latest changes across employees, projects and assignments.</p>

              <div style={{ marginTop: 12 }}>
                {recentActivity.length === 0 ? (
                  <div className="small-muted">No recent activity yet.</div>
                ) : (
                  <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                    {recentActivity.map((it, i) => (
                      <li key={i} style={{ padding: "10px 8px", borderRadius: 8, marginBottom: 8, transition: "background 0.15s" }}
                        onMouseEnter={e => e.currentTarget.style.background = "#f8fafc"}
                        onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                        <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                          <div style={{ fontSize: 14 }}>{it.text}</div>
                          <div style={{ fontSize: 12 }} className="small-muted">{it.date.toLocaleString()}</div>
                        </div>
                        <div style={{ marginTop: 6 }}>
                          <button className="btn btn-ghost" style={{ padding: "6px 10px" }} onClick={() => navigate(it.link)}>View</button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
 