import React from "react";
import { useNavigate } from "react-router-dom";
import KpiCard from "./KpiCard";
import "./DashboardHome.css";

export default function DashboardHome() {
  const navigate = useNavigate();

  // KPI DATA - only here, not in layout
  const kpis = [
    { title: "Today's Samples", value: "128", subtitle: "vs yesterday", icon: "🧪", tone: "green", trend: 12, onClick: () => navigate("/lab-dashboard/tests") },
    { title: "Reports Pending", value: "24", subtitle: "6 urgent", icon: "⏳", tone: "amber", trend: -4, onClick: () => navigate("/lab-dashboard/pending-tests") },
    { title: "Reports Delivered", value: "96", subtitle: "98% on time", icon: "✅", tone: "green", trend: 8 },
    { title: "Revenue Today", value: "₹48,250", subtitle: "this week", icon: "💰", tone: "amber", trend: 8.4, onClick: () => navigate("/lab-dashboard/payments") },
  ];

  const queue = [
    { initials: "RK", name: "Rahul K.", test: "CBC + Sugar", status: "pending", label: "Pending", progress: 45 },
    { initials: "PS", name: "Priya S.", test: "Thyroid Profile", status: "progress", label: "In Progress", progress: 70 },
    { initials: "AM", name: "Amit M.", test: "Lipid Profile", status: "verified", label: "Verified", progress: 100 },
  ];

  const distribution = [
    { name: "Hematology", pct: "42%", color: "#0F5C44" },
    { name: "Biochemistry", pct: "28%", color: "#F59E0B" },
    { name: "Microbiology", pct: "18%", color: "#22C55E" },
    { name: "Pathology", pct: "12%", color: "#94A3B8" },
  ];

  return (
    <div className="dashboard-home">
      <div className="page-head">
        <div><h1>Good Evening, Dr. Sharma</h1><p>128 samples today • 24 pending • 96 delivered</p></div>
        <div className="head-actions">
          <button className="btn btn-amber" onClick={() => navigate("/lab-dashboard/add-test")}>+ Add Test</button>
          <button className="btn btn-green" onClick={() => navigate("/lab-dashboard/add-test")}>New Report</button>
        </div>
      </div>

      {/* KPI - via KpiCard component */}
      <div className="kpi-grid">
        {kpis.map((k) => <KpiCard key={k.title} {...k} />)}
      </div>

      <div className="grid-2">
        <section className="card">
          <div className="card-head">
            <div><h3>Sample Queue</h3><p>Live lab workflow</p></div>
            <div className="tabs"><button className="active">All</button><button>Urgent</button><button>Done</button></div>
          </div>
          <table>
            <thead className="table-head">
              <tr>
                <th className="table-lable">Patient</th>
              <th className="table-lable">Test</th>
              <th className="table-lable">Status</th>
              <th className="table-lable">Progress</th>
              </tr>
              </thead>
            <tbody>
              {queue.map((q) => (
                <tr key={q.name}>
                  <td><span className="patient"><span className="p-avatar">{q.initials}</span>{q.name}</span></td>
                  <td>{q.test}</td>
                  <td><span className={`status ${q.status}`}>{q.label}</span></td>
                  <td><div className="bar"><i style={{ width: `${q.progress}%` }} /></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="card">
          <div className="card-head"><div><h3>Test Distribution</h3><p>Today</p></div></div>
          <div className="donut"><div><b>128</b><span>Total Tests</span></div></div>
          <ul className="legend">
            {distribution.map((d) => (
              <li key={d.name}><span><i className="dot" style={{ background: d.color }} />{d.name}</span><b>{d.pct}</b></li>
            ))}
          </ul>
          <div className="alert">⚠️ 3 critical reports need verification</div>
        </section>
      </div>
    </div>
  );
}
