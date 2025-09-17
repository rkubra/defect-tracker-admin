import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, addDoc, getDocs } from "firebase/firestore";

export default function Assignments(){
  const [employees, setEmployees] = useState([]);
  const [projects, setProjects] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [form, setForm] = useState({ projectDocId:"", projectId:"", employeeDocId:"", employeeId:"", role:"" });

  const roles = [
    "Team Leader",
    "Senior Software Engineer",
    "Software Engineer",
    "Junior Software Engineer",
    "Associate Software Engineer",
    "Frontend Developer",
    "Backend Developer",
    "Database Developer",
    "QA Engineer",
    "UI/UX Designer"
  ];

  useEffect(()=>{ loadAll(); },[]);

  async function loadAll(){
    const empSnap = await getDocs(collection(db,"employees"));
    const projSnap = await getDocs(collection(db,"projects"));
    const assignSnap = await getDocs(collection(db,"assignments"));
    setEmployees(empSnap.docs.map(d => ({ id:d.id, ...d.data() })));
    setProjects(projSnap.docs.map(d => ({ id:d.id, ...d.data() })));
    setAssignments(assignSnap.docs.map(d => ({ id:d.id, ...d.data() })));
  }

  async function assignProject(){
    if(!form.projectDocId || !form.employeeDocId || !form.role) return alert("Select all fields");
    await addDoc(collection(db,"assignments"), {
      projectDocId: form.projectDocId,
      projectId: form.projectId,
      employeeDocId: form.employeeDocId,
      employeeId: form.employeeId,
      role: form.role,
      assignedAt: new Date()
    });
    alert("Assigned");
    setForm({ projectDocId:"", projectId:"", employeeDocId:"", employeeId:"", role:"" });
    loadAll();
  }

  const findProjectName = (projId) => projects.find(p => p.id === projId)?.name || "-";
  const findEmployeeName = (empId) => employees.find(e => e.id === empId)?.name || "-";

  return (
    <div>
      <div className="card" style={{marginBottom:12}}>
        <h3>Assign Project</h3>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop:"10px" }}>
          <select 
            value={form.projectDocId} 
            onChange={e => {
              const docId = e.target.value;
              const proj = projects.find(p => p.id === docId);
              setForm({...form, projectDocId: docId, projectId: proj?.projectId || ""});
            }}
            style={{ flex:2, minWidth:"150px", padding:"8px", borderRadius:"6px", border:"1px solid #ccc" }}
          >
            <option value="">Select project</option>
            {projects.map(p => <option key={p.id} value={p.id}>{p.projectId} — {p.name}</option>)}
          </select>

          <select 
            value={form.employeeDocId} 
            onChange={e => {
              const docId = e.target.value;
              const emp = employees.find(x => x.id === docId);
              setForm({...form, employeeDocId: docId, employeeId: emp?.employeeId || ""});
            }}
            style={{ flex:2, minWidth:"150px", padding:"8px", borderRadius:"6px", border:"1px solid #ccc" }}
          >
            <option value="">Select employee</option>
            {employees.map(emp => <option key={emp.id} value={emp.id}>{emp.employeeId} — {emp.name}</option>)}
          </select>

          <select 
            value={form.role} 
            onChange={e => setForm({...form, role: e.target.value})}
            style={{ flex:2, minWidth:"150px", padding:"8px", borderRadius:"6px", border:"1px solid #ccc" }}
          >
            <option value="">Select role</option>
            {roles.map((r,i) => <option key={i} value={r}>{r}</option>)}
          </select>
        </div>
        <div style={{display:'flex', gap:8, marginTop:"12px"}}>
          <button className="btn btn-primary" onClick={assignProject}>Assign</button>
        </div>
      </div>

      <div className="card">
        <h3>Current Assignments</h3>
        <table className="table-list">
          <thead><tr><th>Project</th><th>Employee</th><th>Role</th><th>Assigned At</th></tr></thead>
          <tbody>
            {assignments.map(a => (
              <tr key={a.id} style={{ transition: "background 0.3s" }} className="hover-row">
                <td>{projects.find(p => p.id === a.projectDocId)?.name || a.projectId}</td>
                <td>{employees.find(e => e.id === a.employeeDocId)?.name || a.employeeId}</td>
                <td>{a.role}</td>
                <td className="small-muted">{a.assignedAt?.toDate ? a.assignedAt.toDate().toLocaleString() : (a.assignedAt ? new Date(a.assignedAt.seconds*1000).toLocaleString() : '')}</td>
              </tr>
            ))}
            {assignments.length===0 && <tr><td colSpan={4} className="small-muted">No assignments yet</td></tr>}
          </tbody>
        </table>
      </div>

      <style>
        {`
          .hover-row:hover {
            background-color: #f0f4f8;
          }
        `}
      </style>
    </div>
  );
}
 