// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const LabPayment = () => {
//   const [payments, setPayments] = useState([]);
//   const [activeTab, setActiveTab] = useState("pending");

//   const BASE_URL = process.env.REACT_APP_BASE_URL;
//   const token = localStorage.getItem("jwt");

//   const fetchData = () => {
//     axios.get(`${BASE_URL}/api/lab/payments/all`, {
//       headers: { Authorization: `Bearer ${token}` }
//     })
//     .then(res => setPayments(res.data.payments || []))
//     .catch(err => console.log(err));
//   };

//   useEffect(() => {
//     fetchData();
//   }, []);

//   // ✅ Pay
//   const markPaid = async (id) => {
//     try {
//       await axios.put(`${BASE_URL}/api/lab/payments/${id}/pay`, {}, {
//         headers: { Authorization: `Bearer ${token}` }
//       });

//       alert("✅ Payment Done");
//       fetchData();
//     } catch (err) {
//       alert("❌ Error");
//     }
//   };

//   // 🖨️ PRINT RECEIPT
//   const handlePrint = (p) => {
//     const win = window.open("", "_blank");

//     win.document.write(`
//       <html>
//         <head>
//           <title>Receipt</title>

//           <style>
//             body {
//               font-family: Arial;
//               padding: 30px;
//               background: #f4f6f8;
//             }

//             .receipt {
//               max-width: 400px;
//               margin: auto;
//               border: 1px solid #ddd;
//               padding: 20px;
//               border-radius: 10px;
//               background: #fff;
//             }

//             h2 {
//               text-align: center;
//               color: #1976d2;
//               margin-bottom: 10px;
//             }

//             .row {
//               display: flex;
//               justify-content: space-between;
//               margin: 6px 0;
//             }

//             .total {
//               font-size: 16px;
//               font-weight: bold;
//               margin-top: 10px;
//             }

//             .footer {
//               text-align: center;
//               margin-top: 20px;
//               font-size: 13px;
//             }
//           </style>
//         </head>

//         <body>

//           <div class="receipt">
//             <h2>Lab Payment Receipt</h2>

//             <div class="row"><span>Patient:</span> ${p.patientId?.fullName}</div>
//             <div class="row"><span>ID:</span> ${p.patientId?.patientId}</div>
//             <div class="row"><span>Test:</span> ${p.testId?.testType}</div>

//             <hr/>

//             <div class="row total">
//               <span>Total:</span> ₹${p.amount}
//             </div>

//             <div class="row">
//               <span>Status:</span> ${p.status}
//             </div>

//             <div class="row">
//               <span>Date:</span>
//               ${
//                 p.paymentDate
//                   ? new Date(p.paymentDate).toLocaleDateString()
//                   : "-"
//               }
//             </div>

//             <div class="footer">
//               Thank You 🙏
//             </div>
//           </div>


//         </body>
//       </html>
//     `);

//     win.document.close();
//     win.print();
//   };

//   // 🔍 FILTER
//   const filteredPayments = payments.filter(p =>
//     activeTab === "pending"
//       ? p.status === "Pending"
//       : p.status === "Paid"
//   );

//   return (
//     <div style={styles.container}>
//       <h2 style={styles.title}>💳 Lab Payments</h2>

//       {/* ✅ Tabs */}
//       <div style={styles.tabs}>
//         <button
//           style={{
//             ...styles.tabBtn,
//             background: activeTab === "pending" ? "#1976d2" : "#ccc"
//           }}
//           onClick={() => setActiveTab("pending")}
//         >
//           Pending
//         </button>

//         <button
//           style={{
//             ...styles.tabBtn,
//             background: activeTab === "history" ? "#1976d2" : "#ccc"
//           }}
//           onClick={() => setActiveTab("history")}
//         >
//           History
//         </button>
//       </div>

//       {/* ✅ Table */}
//       <table style={styles.table}>
//         <thead>
//           <tr>
//             <th style={styles.th}>Patient</th>
//             <th style={styles.th}>Test</th>
//             <th style={styles.th}>Amount</th>
//             <th style={styles.th}>Status</th>
//             <th style={styles.th}>Date</th>
//             <th style={styles.th}>Action</th>
//           </tr>
//         </thead>

//         <tbody>
//           {filteredPayments.map((p) => (
//             <tr key={p._id}>
//               <td style={styles.td}>
//                 {p.patientId?.fullName}
//                 <br />
//                 <small>({p.patientId?.patientId})</small>
//               </td>

//               <td style={styles.td}>{p.testId?.testType}</td>

//               <td style={styles.td}>₹{p.amount}</td>

//               <td style={styles.td}>
//                 <span style={{
//                   ...styles.status,
//                   background: p.status === "Paid" ? "green" : "orange"
//                 }}>
//                   {p.status}
//                 </span>
//               </td>

//               <td style={styles.td}>
//                 {p.paymentDate
//                   ? new Date(p.paymentDate).toLocaleDateString()
//                   : "-"}
//               </td>

//               <td style={styles.td}>
//                 {p.status === "Pending" && (
//                   <button
//                     style={styles.payBtn}
//                     onClick={() => markPaid(p._id)}
//                   >
//                     Pay
//                   </button>
//                 )}

//                 <button
//                   style={styles.printBtn}
//                   onClick={() => handlePrint(p)}
//                 >
//                   Receipt
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default LabPayment;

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

//   tabs: {
//     textAlign: "center",
//     marginBottom: "15px"
//   },

//   tabBtn: {
//     margin: "5px",
//     padding: "8px 15px",
//     border: "none",
//     color: "#fff",
//     borderRadius: "5px",
//     cursor: "pointer"
//   },

//   table: {
//     width: "100%",
//     borderCollapse: "collapse",
//     background: "#fff"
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

//   status: {
//     color: "#fff",
//     padding: "4px 8px",
//     borderRadius: "5px",
//     fontSize: "12px"
//   },

//   payBtn: {
//     background: "green",
//     color: "#fff",
//     border: "none",
//     padding: "5px 10px",
//     marginRight: "5px",
//     borderRadius: "5px",
//     cursor: "pointer"
//   },

//   printBtn: {
//     background: "#1976d2",
//     color: "#fff",
//     border: "none",
//     padding: "5px 10px",
//     borderRadius: "5px",
//     cursor: "pointer"
//   }
// };


import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import "./LabPayment.css";

const LabPayment = () => {
  const [payments, setPayments] = useState([]);
  const [activeTab, setActiveTab] = useState("pending");
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [payingId, setPayingId] = useState(null);

  const BASE_URL = process.env.REACT_APP_BASE_URL;
  const token = localStorage.getItem("jwt");

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${BASE_URL}/api/lab/payments/all`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPayments(res.data.payments || []);
    } catch (err) {
      console.error("Failed to fetch lab payments:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Mark payment as paid
  const markPaid = async (id) => {
    try {
      setPayingId(id);
      await axios.put(
        `${BASE_URL}/api/lab/payments/${id}/pay`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      alert("✅ Payment Done");
      fetchData();
    } catch (err) {
      alert("❌ Error processing payment");
    } finally {
      setPayingId(null);
    }
  };

  // Print branded PathoLab Pro receipt
  const handlePrint = (p) => {
    const win = window.open("", "_blank");
    if (!win) return;

    const statusColor = p.status === "Paid" ? "#0f766e" : "#d97706";
    const statusBg = p.status === "Paid" ? "#d1fae5" : "#fef3c7";

    win.document.write(`
      <html>
        <head>
          <title>Lab Payment Receipt</title>
          <style>
            * { box-sizing: border-box; margin: 0; padding: 0; }
            body {
              font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
              padding: 32px;
              background: #f4f7f5;
              color: #0f2922;
            }
            .receipt {
              max-width: 420px;
              margin: auto;
              border: 1px solid #d7e3dd;
              border-top: 6px solid #062c21;
              border-radius: 12px;
              background: #ffffff;
              overflow: hidden;
              box-shadow: 0 8px 24px rgba(6, 44, 33, 0.08);
            }
            .receipt-header {
              background: #062c21;
              color: #ffffff;
              padding: 20px 24px;
              text-align: center;
            }
            .receipt-header h2 {
              font-size: 18px;
              margin-bottom: 4px;
              color: #fbbf24;
            }
            .receipt-header p {
              font-size: 12px;
              color: #cbd5e1;
            }
            .receipt-body {
              padding: 22px 24px;
            }
            .row {
              display: flex;
              justify-content: space-between;
              align-items: center;
              padding: 8px 0;
              font-size: 14px;
              border-bottom: 1px dashed #e2e8f0;
            }
            .row:last-of-type {
              border-bottom: none;
            }
            .label {
              color: #526860;
              font-weight: 500;
            }
            .value {
              font-weight: 600;
              color: #0f2922;
            }
            .total-box {
              margin-top: 16px;
              padding: 12px 14px;
              background: #f0f7f4;
              border: 1px solid #cce3d8;
              border-radius: 8px;
              display: flex;
              justify-content: space-between;
              font-size: 16px;
              font-weight: 700;
              color: #062c21;
            }
            .badge {
              display: inline-block;
              padding: 3px 10px;
              border-radius: 999px;
              font-size: 12px;
              font-weight: 700;
              color: ${statusColor};
              background: ${statusBg};
            }
            .footer {
              text-align: center;
              padding: 16px 24px 20px;
              font-size: 12px;
              color: #64748b;
              border-top: 1px solid #eef2f0;
            }
          </style>
        </head>
        <body>
          <div class="receipt">
            <div class="receipt-header">
              <h2>PathoLab Pro</h2>
              <p>Official Lab Payment Receipt</p>
            </div>
            <div class="receipt-body">
              <div class="row">
                <span class="label">Patient</span>
                <span class="value">${p.patientId?.fullName || "-"}</span>
              </div>
              <div class="row">
                <span class="label">Patient ID</span>
                <span class="value">${p.patientId?.patientId || "-"}</span>
              </div>
              <div class="row">
                <span class="label">Test Type</span>
                <span class="value">${p.testId?.testType || "-"}</span>
              </div>
              <div class="row">
                <span class="label">Payment Date</span>
                <span class="value">${
                  p.paymentDate
                    ? new Date(p.paymentDate).toLocaleDateString()
                    : "-"
                }</span>
              </div>
              <div class="row">
                <span class="label">Status</span>
                <span class="badge">${p.status}</span>
              </div>
              <div class="total-box">
                <span>Total Amount</span>
                <span>₹${p.amount}</span>
              </div>
            </div>
            <div class="footer">
              Thank you for choosing PathoLab Pro 🙏
            </div>
          </div>
        </body>
      </html>
    `);

    win.document.close();
    win.print();
  };

  // Summary metrics
  const stats = useMemo(() => {
    const pendingList = payments.filter((p) => p.status === "Pending");
    const paidList = payments.filter((p) => p.status === "Paid");

    return {
      pendingCount: pendingList.length,
      paidCount: paidList.length,
      pendingAmount: pendingList.reduce((sum, p) => sum + Number(p.amount || 0), 0),
      collectedAmount: paidList.reduce((sum, p) => sum + Number(p.amount || 0), 0),
    };
  }, [payments]);

  // Tab + search filter
  const filteredPayments = useMemo(() => {
    return payments.filter((p) => {
      const matchesTab =
        activeTab === "pending" ? p.status === "Pending" : p.status === "Paid";
      if (!matchesTab) return false;

      if (!searchTerm.trim()) return true;
      const q = searchTerm.toLowerCase();
      return (
        p.patientId?.fullName?.toLowerCase().includes(q) ||
        p.patientId?.patientId?.toLowerCase().includes(q) ||
        p.testId?.testType?.toLowerCase().includes(q)
      );
    });
  }, [payments, activeTab, searchTerm]);

  return (
    <section className="lp-page">
      {/* Page Header */}
      <header className="lp-header">
        <div>
          <h1 className="lp-title">Lab Payments</h1>
          <p className="lp-subtitle">
            Track pending pathology dues, record settlements, and print patient receipts.
          </p>
        </div>

        <button className="lp-refresh-btn" onClick={fetchData} disabled={loading}>
          {loading ? "Refreshing..." : "↻ Refresh"}
        </button>
      </header>

      {/* Summary KPI Cards */}
      <div className="lp-stats-grid">
        <div className="lp-stat-card lp-stat-amber">
          <span className="lp-stat-label">Pending Payments</span>
          <div className="lp-stat-value">{stats.pendingCount}</div>
          <span className="lp-stat-meta">Awaiting settlement</span>
        </div>

        <div className="lp-stat-card lp-stat-amber">
          <span className="lp-stat-label">Pending Amount</span>
          <div className="lp-stat-value">₹{stats.pendingAmount.toLocaleString("en-IN")}</div>
          <span className="lp-stat-meta">Outstanding balance</span>
        </div>

        <div className="lp-stat-card lp-stat-green">
          <span className="lp-stat-label">Collected Revenue</span>
          <div className="lp-stat-value">₹{stats.collectedAmount.toLocaleString("en-IN")}</div>
          <span className="lp-stat-meta">{stats.paidCount} completed receipts</span>
        </div>
      </div>

      {/* Main Table Card */}
      <div className="lp-card">
        {/* Toolbar: Tabs + Search */}
        <div className="lp-toolbar">
          <div className="lp-tabs" role="tablist" aria-label="Payment status tabs">
            <button
              role="tab"
              aria-selected={activeTab === "pending"}
              className={`lp-tab ${activeTab === "pending" ? "lp-tab-active-amber" : ""}`}
              onClick={() => setActiveTab("pending")}
            >
              <span>Pending</span>
              <span className="lp-tab-count lp-count-amber">{stats.pendingCount}</span>
            </button>

            <button
              role="tab"
              aria-selected={activeTab === "history"}
              className={`lp-tab ${activeTab === "history" ? "lp-tab-active-green" : ""}`}
              onClick={() => setActiveTab("history")}
            >
              <span>History</span>
              <span className="lp-tab-count lp-count-green">{stats.paidCount}</span>
            </button>
          </div>

          <div className="lp-search-wrap">
            <input
              type="text"
              className="lp-search-input"
              placeholder="Filter by patient, ID, or test..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Data Table */}
        <div className="lp-table-wrapper">
          <table className="lp-table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Test</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
                <th className="lp-th-actions">Action</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="lp-state-cell">
                    <div className="lp-loader" />
                    <span>Loading payment records...</span>
                  </td>
                </tr>
              ) : filteredPayments.length === 0 ? (
                <tr>
                  <td colSpan="6" className="lp-state-cell">
                    <p className="lp-empty-title">
                      No {activeTab === "pending" ? "pending" : "completed"} payments found
                    </p>
                    <p className="lp-empty-sub">
                      {searchTerm
                        ? "Try adjusting your search query."
                        : "New lab payment entries will appear here automatically."}
                    </p>
                  </td>
                </tr>
              ) : (
                filteredPayments.map((p) => (
                  <tr key={p._id}>
                    <td>
                      <div className="lp-patient-name">
                        {p.patientId?.fullName || "Unknown Patient"}
                      </div>
                      <div className="lp-patient-id">
                        ID: {p.patientId?.patientId || "-"}
                      </div>
                    </td>

                    <td>
                      <span className="lp-test-pill">{p.testId?.testType || "-"}</span>
                    </td>

                    <td className="lp-amount">
                      ₹{Number(p.amount || 0).toLocaleString("en-IN")}
                    </td>

                    <td>
                      <span
                        className={`lp-status-badge ${
                          p.status === "Paid" ? "lp-status-paid" : "lp-status-pending"
                        }`}
                      >
                        <span className="lp-status-dot" />
                        {p.status}
                      </span>
                    </td>

                    <td className="lp-date">
                      {p.paymentDate
                        ? new Date(p.paymentDate).toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })
                        : "—"}
                    </td>

                    <td className="lp-actions-cell">
                      {p.status === "Pending" && (
                        <button
                          className="lp-btn lp-btn-pay"
                          onClick={() => markPaid(p._id)}
                          disabled={payingId === p._id}
                        >
                          {payingId === p._id ? "Saving..." : "Mark Paid"}
                        </button>
                      )}

                      <button
                        className="lp-btn lp-btn-receipt"
                        onClick={() => handlePrint(p)}
                      >
                        Receipt
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default LabPayment;