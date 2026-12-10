// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// const AllTests = () => {
//   const [tests, setTests] = useState([]);
//   const [selectedTest, setSelectedTest] = useState(null);
//   const [amount, setAmount] = useState("");

//   const BASE_URL = process.env.REACT_APP_BASE_URL;
//   const token = localStorage.getItem("jwt");

//   // 🔥 Fetch tests
//   const fetchTests = () => {
//     axios.get(`${BASE_URL}/api/lab/tests`, {
//       headers: { Authorization: `Bearer ${token}` }
//     })
//     .then(res => setTests(res.data.tests || []))
//     .catch(err => console.log(err));
//   };

//   useEffect(() => {
//     fetchTests();
//   }, []);

//   // ✅ Upload Report + Payment (MERGED FLOW)
//   const handleUpload = async () => {
//     if (!amount) return toast.error("Enter amount");

//     try {
//       await axios.post(`${BASE_URL}/api/lab/upload-report`, {
//         testId: selectedTest._id,
//         amount,
//         paymentStatus: "Paid" // ✅ IMPORTANT
//       }, {
//         headers: { Authorization: `Bearer ${token}` }
//       });

//       toast.success("✅ Report + Payment Done");

//       setSelectedTest(null);
//       setAmount("");
//       fetchTests();

//     } catch (err) {
//       console.log(err);
//       toast.error("❌ Failed");
//     }
//   };

//   // 🖨️ PRINT REPORT + PAYMENT TOGETHER
//   const handlePrint = (test) => {
//     const win = window.open("", "_blank");

//     win.document.write(`
//       <html>
//         <head>
//           <title>Lab Report</title>

//           <style>
//             body {
//               font-family: Arial;
//               padding: 30px;
//               background: #f4f6f8;
//             }

//             .container {
//               max-width: 700px;
//               margin: auto;
//               background: #fff;
//               padding: 25px;
//               border-radius: 10px;
//               border: 1px solid #ddd;
//             }

//             .header {
//               text-align: center;
//               border-bottom: 2px solid #1976d2;
//               margin-bottom: 20px;
//             }

//             .row {
//               display: flex;
//               justify-content: space-between;
//               margin: 8px 0;
//             }

//             .label {
//               font-weight: bold;
//             }

//             .section {
//               margin-top: 20px;
//               padding-top: 10px;
//               border-top: 1px dashed #aaa;
//             }
//           </style>
//         </head>

//         <body>
//           <div class="container">

//             <div class="header">
//               <h2>🧪 Lab Report</h2>
//               <p>Date: ${new Date().toLocaleDateString()}</p>
//             </div>

//             <div class="row"><span class="label">Patient:</span> ${test.patientId?.fullName}</div>
//             <div class="row"><span class="label">Patient ID:</span> ${test.patientId?.patientId}</div>
//             <div class="row"><span class="label">Test:</span> ${test.testType}</div>
//             <div class="row"><span class="label">Category:</span> ${test.category || "-"}</div>
//             <div class="row"><span class="label">Priority:</span> ${test.priority || "-"}</div>
//             <div class="row"><span class="label">Status:</span> ${test.status}</div>
//             <div class="row"><span class="label">Results:</span> ${test.results?.join(", ") || "-"}</div>
//             <div class="row"><span class="label">Notes:</span> ${test.notes || "-"}</div>

//           <div class="section">
//   <h3>💳 Payment</h3>

//   <div class="row">
//     <span class="label">Amount:</span>
//     ₹${test.payment?.amount || "-"}
//   </div>

//   <div class="row">
//     <span class="label">Status:</span>
//     ${test.payment?.status || "Pending"}
//   </div>

//   <div class="row">
//     <span class="label">Date:</span>
//     ${
//       test.payment?.paymentDate
//         ? new Date(test.payment.paymentDate).toLocaleDateString()
//         : "-"
//     }
//   </div>
// </div>

//           </div>
//         </body>
//       </html>
//     `);

//     win.document.close();
//     win.print();
//   };

//   return (
//     <div style={styles.container}>
//       <ToastContainer />

//       <h2 style={styles.title}>🧪 All Lab Tests</h2>

//       {/* TABLE */}
//       <div style={styles.tableWrapper}>
//         <table style={styles.table}>
//           <thead>
//             <tr>
//               <th style={styles.th}>Patient</th>
//               <th style={styles.th}>Test</th>
//               <th style={styles.th}>Category</th>
//               <th style={styles.th}>Priority</th>
//               <th style={styles.th}>Status</th>
//               <th style={styles.th}>Results</th>
//               <th style={styles.th}>Date</th>
//               <th style={styles.th}>Actions</th>
//             </tr>
//           </thead>

//           <tbody>
//             {tests.map(t => (
//               <tr key={t._id}>
//                 <td style={styles.td}>
//                   {t.patientId?.fullName}
//                   <br />
//                   <small>({t.patientId?.patientId})</small>
//                 </td>

//                 <td style={styles.td}>{t.testType}</td>

//                 <td style={styles.td}>{t.category || "-"}</td>

//                 <td style={styles.td}>{t.priority || "-"}</td>

//                 <td style={styles.td}>
//                   <span style={{
//                     color: t.status === "Completed" ? "green" : "orange",
//                     fontWeight: "bold"
//                   }}>
//                     {t.status}
//                   </span>
//                 </td>

//                 <td style={styles.td}>
//                   {t.results?.join(", ") || "-"}
//                 </td>

//                 <td style={styles.td}>
//                   {new Date(t.date).toLocaleDateString()}
//                 </td>

//                 <td style={styles.td}>
//                   <button style={styles.printBtn} onClick={() => handlePrint(t)}>
//                     Print
//                   </button>

//                   {t.status === "Pending" && (
//                     <button
//                       style={styles.uploadBtn}
//                       onClick={() => setSelectedTest(t)}
//                     >
//                       Upload Report
//                     </button>
//                   )}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* MODAL */}
//       {selectedTest && (
//         <div style={styles.modal}>
//           <div style={styles.modalBox}>
//             <h3>Upload Report + Billing</h3>

//             <p><b>{selectedTest.patientId?.fullName}</b></p>

//             <p>Test: {selectedTest.testType}</p>
//             <p>Category: {selectedTest.category || "-"}</p>
//             <p>Priority: {selectedTest.priority || "-"}</p>

//             <input
//               placeholder="Enter Amount ₹"
//               value={amount}
//               onChange={(e) => setAmount(e.target.value)}
//               style={styles.input}
//             />

//             <div>
//               <button style={styles.submitBtn} onClick={handleUpload}>
//                 Submit
//               </button>

//               <button
//                 style={styles.cancelBtn}
//                 onClick={() => setSelectedTest(null)}
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default AllTests;


// // ✅ STYLES (IMPORTANT – ERROR FIX)
// const styles = {
//   container: {
//     padding: "20px",
//     background: "#f4f6f8",
//     minHeight: "100vh"
//   },

//   title: {
//     textAlign: "center",
//     marginBottom: "20px"
//   },

//   tableWrapper: {
//     background: "#fff",
//     borderRadius: "10px",
//     overflowX: "auto",
//     boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
//   },

//   table: {
//     width: "100%",
//     borderCollapse: "collapse"
//   },

//   th: {
//     border: "1px solid #ddd",
//     padding: "10px",
//     background: "#1976d2",
//     color: "#fff"
//   },

//   td: {
//     border: "1px solid #ddd",
//     padding: "10px"
//   },

//   printBtn: {
//     margin: "2px",
//     padding: "5px 8px",
//     background: "#1976d2",
//     color: "#fff",
//     border: "none",
//     borderRadius: "4px",
//     cursor: "pointer"
//   },

//   uploadBtn: {
//     margin: "2px",
//     padding: "5px 8px",
//     background: "green",
//     color: "#fff",
//     border: "none",
//     borderRadius: "4px",
//     cursor: "pointer"
//   },

//   modal: {
//     position: "fixed",
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     background: "rgba(0,0,0,0.4)",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center"
//   },

//   modalBox: {
//     background: "#fff",
//     padding: "20px",
//     borderRadius: "10px",
//     width: "300px",
//     textAlign: "center"
//   },

//   input: {
//     width: "100%",
//     padding: "8px",
//     margin: "10px 0",
//     border: "1px solid #ccc"
//   },

//   submitBtn: {
//     padding: "6px 10px",
//     background: "#1976d2",
//     color: "#fff",
//     border: "none",
//     borderRadius: "5px",
//     cursor: "pointer"
//   },

//   cancelBtn: {
//     marginLeft: "10px",
//     padding: "6px 10px",
//     background: "red",
//     color: "#fff",
//     border: "none",
//     cursor: "pointer"
//   }
// };

import React, { useEffect, useState, useMemo, useCallback } from "react";
import axios from "axios";
import "./AllTest.css";

// AllTests.jsx - ONLY All Tests page. No layout, no KPI, no inline styles.
// Layout comes from LabLayout / LabDashboard via <Outlet />
const AllTests = () => {
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [selectedTest, setSelectedTest] = useState(null);
  const [amount, setAmount] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState("");

  const BASE_URL = process.env.REACT_APP_BASE_URL;
  const token = localStorage.getItem("jwt");

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(""), 2800); };

  const fetchTests = useCallback(async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${BASE_URL}/api/lab/tests`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTests(res.data.tests || []);
    } catch (err) {
      console.error(err);
      showToast("Failed to load tests");
    } finally { setLoading(false); }
  }, [BASE_URL, token]);

  useEffect(() => { fetchTests(); }, [fetchTests]);

  // ---- derived ----
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return tests.filter((t) => {
      const name = (t.patientId?.fullName || "").toLowerCase();
      const pid = (t.patientId?.patientId || "").toLowerCase();
      const matchQ = !q || name.includes(q) || pid.includes(q) || (t.testType || "").toLowerCase().includes(q);
      const matchS = statusFilter === "All" || t.status === statusFilter;
      const matchP = priorityFilter === "All" || (t.priority || "Normal") === priorityFilter;
      return matchQ && matchS && matchP;
    });
  }, [tests, search, statusFilter, priorityFilter]);

  const stats = useMemo(() => ({
    total: tests.length,
    pending: tests.filter((t) => t.status === "Pending").length,
    completed: tests.filter((t) => t.status === "Completed").length,
    paid: tests.filter((t) => t.payment?.status === "Paid").length,
  }), [tests]);

  const initials = (name = "?") => name.trim().split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  const fmtDate = (d) => (d ? new Date(d).toLocaleDateString("en-IN") : "-");
  const statusClass = (s) => s === "Completed" ? "completed" : s === "Pending" ? "pending" : "progress";
  const priorityClass = (p) => p === "Urgent" ? "urgent" : p === "High" ? "high" : "";

  // ---- upload + payment ----
  const handleUpload = async () => {
    const amt = Number(amount);
    if (!amt || amt <= 0) return showToast("Enter valid amount");
    if (!selectedTest) return;
    setSubmitting(true);
    try {
      await axios.post(`${BASE_URL}/api/lab/upload-report`,
        { testId: selectedTest._id, amount: amt, paymentStatus: "Paid" },
        { headers: { Authorization: `Bearer ${token}` } });
      showToast("Report + Payment Done");
      setSelectedTest(null); setAmount(""); await fetchTests();
    } catch (err) { console.error(err); showToast("Failed to upload"); }
    finally { setSubmitting(false); }
  };

  // ---- print ----
  const handlePrint = (test) => {
    const win = window.open("", "_blank");
    if (!win) return showToast("Allow popups to print");
    const rows = [
      ["Patient", test.patientId?.fullName || "-"],
      ["Patient ID", test.patientId?.patientId || "-"],
      ["Test", test.testType || "-"],
      ["Category", test.category || "-"],
      ["Priority", test.priority || "-"],
      ["Status", test.status || "-"],
      ["Results", test.results?.join(", ") || "-"],
      ["Notes", test.notes || "-"],
    ].map(([k, v]) => `<div class="row"><span class="label">${k}:</span><span>${v}</span></div>`).join("");
    win.document.write(`<html><head><title>Lab Report</title><style>
      body{font-family:Arial;padding:30px;background:#f4f6f8}
      .container{max-width:700px;margin:auto;background:#fff;padding:25px;border-radius:10px;border:1px solid #ddd}
      .header{text-align:center;border-bottom:3px solid #0B3D2E;margin-bottom:20px}
      .header h2{color:#0B3D2E;margin:0}.header p{color:#667085}
      .row{display:flex;justify-content:space-between;gap:16px;margin:8px 0}.label{font-weight:bold}
      .section{margin-top:20px;padding-top:10px;border-top:1px dashed #aaa}
      .amt{color:#0B3D2E;font-weight:800}
    </style></head><body><div class="container">
      <div class="header"><h2>Lab Report</h2><p>Date: ${new Date().toLocaleDateString("en-IN")}</p></div>
      ${rows}
      <div class="section"><h3>Payment</h3>
        <div class="row"><span class="label">Amount:</span><span class="amt">Rs.${test.payment?.amount ?? "-"}</span></div>
        <div class="row"><span class="label">Status:</span><span>${test.payment?.status || "Pending"}</span></div>
        <div class="row"><span class="label">Date:</span><span>${test.payment?.paymentDate ? new Date(test.payment.paymentDate).toLocaleDateString("en-IN") : "-"}</span></div>
      </div></div></body></html>`);
    win.document.close(); win.focus(); win.print();
  };

  return (
    <div className="all-tests">
      <div className="tests-head">
        <div><h2>All Lab Tests</h2><p>{stats.total} tests &bull; {stats.pending} pending &bull; {stats.completed} completed</p></div>
        <div className="head-actions">
          <button className="btn btn-ghost" onClick={fetchTests}>Refresh</button>
          <button className="btn btn-amber" onClick={() => window.location.href = "/lab-dashboard/add-test"}>+ Add Test</button>
        </div>
      </div>

      <div className="mini-stats">
        <div className="mini"><span>Total Tests</span><b>{stats.total}</b></div>
        <div className="mini"><span>Pending</span><b>{stats.pending}</b></div>
        <div className="mini"><span>Completed</span><b>{stats.completed}</b></div>
        <div className="mini"><span>Paid</span><b>{stats.paid}</b></div>
      </div>

      <div className="filters">
        <label className="search">Search<input placeholder="Search patient, ID, test..." value={search} onChange={(e) => setSearch(e.target.value)} /></label>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option>All</option><option>Pending</option><option>Completed</option><option>In Progress</option>
        </select>
        <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)}>
          <option>All</option><option>Urgent</option><option>High</option><option>Normal</option>
        </select>
      </div>

      <div className="table-card"><div className="table-scroll">
        <table><thead><tr>
          <th>Patient</th><th>Test</th><th>Category</th><th>Priority</th><th>Status</th><th>Results</th><th>Payment</th><th>Date</th><th>Actions</th>
        </tr></thead>
        <tbody>
          {loading ? <tr><td colSpan="9" className="empty"><b>Loading tests...</b></td></tr>
          : filtered.length === 0 ? <tr><td colSpan="9" className="empty"><b>No tests found</b>Try changing search / filter</td></tr>
          : filtered.map((t) => (
            <tr key={t._id}>
              <td><span className="patient"><span className="p-avatar">{initials(t.patientId?.fullName)}</span><span>{t.patientId?.fullName || "-"}<small>{t.patientId?.patientId || ""}</small></span></span></td>
              <td><b>{t.testType}</b></td>
              <td>{t.category || "-"}</td>
              <td><span className={`pill-priority ${priorityClass(t.priority)}`}>{t.priority || "Normal"}</span></td>
              <td><span className={`pill ${statusClass(t.status)}`}>{t.status}</span></td>
              <td>{t.results?.join(", ") || "-"}</td>
              <td className={t.payment?.status === "Paid" ? "pay-paid" : "pay-pending"}>{t.payment?.amount ? `Rs.${t.payment.amount} • ` : ""}{t.payment?.status || "Pending"}</td>
              <td>{fmtDate(t.date)}</td>
              <td><div className="actions">
                <button className="icon-btn btn-print" onClick={() => handlePrint(t)}>Print</button>
                {t.status === "Pending" && <button className="icon-btn btn-upload" onClick={() => { setSelectedTest(t); setAmount(""); }}>Upload Report</button>}
              </div></td>
            </tr>
          ))}
        </tbody></table>
      </div></div>

      {selectedTest && (
        <div className="modal" onClick={() => setSelectedTest(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h3>Upload Report + Billing</h3>
            <p className="muted">{selectedTest.patientId?.fullName} &bull; {selectedTest.testType}</p>
            <label>Amount (Rs.)</label>
            <input type="number" min="0" placeholder="Enter Amount Rs." value={amount} onChange={(e) => setAmount(e.target.value)} autoFocus />
            <div className="modal-actions">
              <button className="btn btn-green" onClick={handleUpload} disabled={submitting}>{submitting ? "Saving..." : "Submit"}</button>
              <button className="btn btn-cancel" onClick={() => setSelectedTest(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
};
export default AllTests;
