 import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, addDoc, getDocs, deleteDoc, doc, updateDoc } from "firebase/firestore";
import emailjs from "emailjs-com";

const EMAILJS_SERVICE_ID = "service_t7i3gk4";
const EMAILJS_TEMPLATE_ID = "template_lizhn9k";
const EMAILJS_PUBLIC_KEY = "lLObGTw4_uf6Pqb9t";

const generateCode = () => Math.random().toString(36).substring(2,10).toUpperCase();
const generateEmployeeId = () => "EMP" + Date.now().toString().slice(-6);

export default function EmployeeManagement(){
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({ name:"", email:"", phone:"", address:"" });
  const [editing, setEditing] = useState(null);

  const employeesRef = collection(db, "employees");

  async function loadEmployees(){
    const snap = await getDocs(employeesRef);
    setEmployees(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  }

  useEffect(()=>{ loadEmployees(); },[]);

  async function addEmployee(){
    if (!form.name || !form.email) return alert("Name & Email required");
    const code = generateCode();
    const employeeId = generateEmployeeId();
    const payload = { ...form, code, employeeId, createdAt: new Date() };
    const docRef = await addDoc(employeesRef, payload);

    const templateParams = {
      employee_name: form.name,
      employee_id: employeeId,
      unique_code: code,
      phone: form.phone,
      address: form.address,
      to_email: form.email
    };

    try{
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams, EMAILJS_PUBLIC_KEY);
    }catch(err){
      console.warn("EmailJS error:", err);
    }
    alert("Employee added (email attempted).");
    setForm({ name:"", email:"", phone:"", address:"" });
    loadEmployees();
  }

  async function removeEmployee(id){
    if(!confirm("Delete this employee?")) return;
    await deleteDoc(doc(db, "employees", id));
    loadEmployees();
  }

  async function saveEdit(){
    if(!editing) return;
    const ref = doc(db, "employees", editing.id);
    await updateDoc(ref, { name: editing.name, email: editing.email, phone: editing.phone, address: editing.address });
    setEditing(null);
    loadEmployees();
  }

  return (
    <div>
      <div className="card" style={{marginBottom:12}}>
        <h3>{editing ? "Edit Employee" : "Add Employee"}</h3>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "10px" }}>
          <input 
            placeholder="Name" 
            value={editing ? editing.name : form.name} 
            onChange={e => editing ? setEditing({...editing, name: e.target.value}) : setForm({...form, name:e.target.value})} 
            style={{ flex: 2, minWidth: "150px", padding: "8px", borderRadius: "6px", border: "1px solid #ccc" }}
          />
          <input 
            placeholder="Email" 
            value={editing ? editing.email : form.email} 
            onChange={e => editing ? setEditing({...editing, email: e.target.value}) : setForm({...form, email:e.target.value})} 
            style={{ flex: 3, minWidth: "200px", padding: "8px", borderRadius: "6px", border: "1px solid #ccc" }}
          />
          <input 
            placeholder="Phone" 
            value={editing ? editing.phone : form.phone} 
            onChange={e => editing ? setEditing({...editing, phone: e.target.value}) : setForm({...form, phone:e.target.value})} 
            style={{ flex: 1.5, minWidth: "120px", padding: "8px", borderRadius: "6px", border: "1px solid #ccc" }}
          />
          <input 
            placeholder="Address" 
            value={editing ? editing.address : form.address} 
            onChange={e => editing ? setEditing({...editing, address: e.target.value}) : setForm({...form, address:e.target.value})} 
            style={{ flex: 3, minWidth: "180px", padding: "8px", borderRadius: "6px", border: "1px solid #ccc" }}
          />
        </div>
        <div style={{display:'flex', gap:8, marginTop:"12px"}}>
          {editing ? (
            <>
              <button className="btn btn-primary" onClick={saveEdit}>Save changes</button>
              <button className="btn btn-ghost" onClick={()=>setEditing(null)}>Cancel</button>
            </>
          ) : (
            <button className="btn btn-primary" onClick={addEmployee}>Add Employee</button>
          )}
        </div>
      </div>

      <div className="card">
        <h3>Employees</h3>
        <table className="table-list">
          <thead>
            <tr><th>Emp ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Address</th><th>Code</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {employees.map(emp => (
              <tr key={emp.id} style={{ transition: "background 0.3s" }} className="hover-row">
                <td className="small-muted">{emp.employeeId || "-"}</td>
                <td>{emp.name}</td>
                <td className="small-muted">{emp.email}</td>
                <td>{emp.phone}</td>
                <td>{emp.address}</td>
                <td><b>{emp.code}</b></td>
                <td style={{ display: "flex", gap: "8px" }}>
                  <button className="btn btn-ghost" onClick={()=>setEditing({...emp, id: emp.id})}>Edit</button>
                  <button className="btn btn-danger" onClick={()=>removeEmployee(emp.id)}>Delete</button>
                </td>
              </tr>
            ))}
            {employees.length===0 && <tr><td colSpan={7} className="small-muted">No employees yet</td></tr>}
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
