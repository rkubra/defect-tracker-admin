import React from "react";

function Dashboard() {
  return (
    <div className="dashboard">
      <h2>Dashboard</h2>
      <div className="cards">
        <div className="card">Open Defects: 12</div>
        <div className="card">In Progress: 5</div>
        <div className="card">Resolved: 20</div>
      </div>
    </div>
  );
}

export default Dashboard;
 