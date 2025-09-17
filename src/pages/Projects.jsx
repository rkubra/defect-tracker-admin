 import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, addDoc, getDocs, deleteDoc, doc, updateDoc } from "firebase/firestore";

const generateProjectId = () => "PROJ" + Date.now().toString().slice(-6);

export default function Projects(){
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState({ name:"", description:"", duration:"" });
  const [editing, setEditing] = useState(null);
  const projectsRef = collection(db, "projects");

  async function load(){
    const snap = await getDocs(projectsRef);
    setProjects(snap.docs.map(d => ({ id:d.id, ...d.data() })));
  }
  useEffect(()=>{ load(); },[]);

  async function addProject(){
    if(!form.name) return alert("Project name required");
    const payload = { projectId: generateProjectId(), name: form.name, description: form.description, duration: form.duration, createdAt: new Date() };
    await addDoc(projectsRef, payload);
    setForm({ name:"", description:"", duration:"" });
    load();
  }

  async function deleteProject(id){
    if(!confirm("Delete project?")) return;
    await deleteDoc(doc(db,"projects",id));
    load();
  }

  async function saveEdit(){
    if(!editing) return;
    await updateDoc(doc(db,"projects", editing.id), { name: editing.name, description: editing.description, duration: editing.duration });
    setEditing(null);
    load();
  }

  return (
    <div>
      <div className="card" style={{marginBottom:12}}>
        <h3>{editing ? "Edit Project" : "Add Project"}</h3>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "10px" }}>
          <input 
            style={{ flex: 2, minWidth: "150px", padding: "8px", borderRadius: "6px", border: "1px solid #ccc" }}
            placeholder="Project Name" 
            value={editing ? editing.name : form.name} 
            onChange={e => editing ? setEditing({...editing, name: e.target.value}) : setForm({...form, name:e.target.value})}
          />
          <input 
            style={{ flex: 3, minWidth: "150px", padding: "8px", borderRadius: "6px", border: "1px solid #ccc" }}
            placeholder="Description" 
            value={editing ? editing.description : form.description} 
            onChange={e => editing ? setEditing({...editing, description: e.target.value}) : setForm({...form, description:e.target.value})}
          />
          <input 
            style={{ flex: 1, minWidth: "120px", padding: "8px", borderRadius: "6px", border: "1px solid #ccc" }}
            placeholder="Duration (e.g. 2 months)" 
            value={editing ? editing.duration : form.duration} 
            onChange={e=> editing ? setEditing({...editing, duration: e.target.value}) : setForm({...form, duration:e.target.value})} 
          />
        </div>
        <div style={{display:'flex',gap:8, marginTop: "10px"}}>
          {editing ? <>
            <button className="btn btn-primary" onClick={saveEdit}>Save</button>
            <button className="btn btn-ghost" onClick={()=>setEditing(null)}>Cancel</button>
          </> : <button className="btn btn-primary" onClick={addProject}>Add Project</button>}
        </div>
      </div>

      <div className="card">
        <h3>Projects</h3>
        <table className="table-list">
          <thead>
            <tr>
              <th>Project ID</th>
              <th>Name</th>
              <th>Description</th>
              <th>Duration</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.map(p => (
              <tr key={p.id} style={{ transition: "background 0.3s" }} className="hover-row">
                <td className="small-muted">{p.projectId}</td>
                <td>{p.name}</td>
                <td className="small-muted">{p.description}</td>
                <td>{p.duration}</td>
                <td style={{ display: "flex", gap: "8px" }}>
                  <button className="btn btn-ghost" onClick={() => setEditing({...p, id: p.id})}>Edit</button>
                  <button className="btn btn-danger" onClick={() => deleteProject(p.id)}>Delete</button>
                </td>   
              </tr>
            ))}
            {projects.length===0 && <tr><td colSpan={5} className="small-muted">No projects yet</td></tr>}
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
