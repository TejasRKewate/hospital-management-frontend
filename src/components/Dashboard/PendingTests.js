


// import React, { useEffect, useState, useMemo } from "react";
// import axios from "axios";
// import { toast } from "react-toastify";
// import "./PendingTests.css";

// const PendingTests = () => {
//   const [tests, setTests] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState("");
//   const [filter, setFilter] = useState("All");
//   const [actionId, setActionId] = useState(null);

//   const BASE_URL = process.env.REACT_APP_BASE_URL;

//   const getToken = () => localStorage.getItem("jwt");

//   const fetchTests = async () => {
//     try {
//       setLoading(true);
//       const res = await axios.get(`${BASE_URL}/api/lab/pending-tests`, {
//         headers: { Authorization: `Bearer ${getToken()}` },
//       });
//       setTests(res.data.tests || []);
//     } catch (err) {
//       console.log(err);
//       toast.error("Failed to load pending tests");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchTests();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   const collectSample = async (id) => {
//     try {
//       setActionId(id);
//       await axios.put(
//         `${BASE_URL}/api/lab/collect-sample/${id}`,
//         {},
//         { headers: { Authorization: `Bearer ${getToken()}` } }
//       );
//       toast.success("Sample collected");
//       await fetchTests();
//     } catch (err) {
//       toast.error("Failed to collect sample");
//     } finally {
//       setActionId(null);
//     }
//   };

//   const startProcessing = async (id) => {
//     try {
//       setActionId(id);
//       await axios.put(
//         `${BASE_URL}/api/lab/start-processing/${id}`,
//         {},
//         { headers: { Authorization: `Bearer ${getToken()}` } }
//       );
//       toast.success("Processing started");
//       await fetchTests();
//     } catch (err) {
//       toast.error("Failed to start processing");
//     } finally {
//       setActionId(null);
//     }
//   };

//   // ---- Filters + Search ----
//   const filteredTests = useMemo(() => {
//     return tests.filter((t) => {
//       const name = t.patientId?.fullName?.toLowerCase() || "";
//       const test = (t.testType || "").toLowerCase();
//       const matchesSearch =
//         name.includes(search.toLowerCase()) ||
//         test.includes(search.toLowerCase());

//       if (!matchesSearch) return false;
//       if (filter === "All") return true;
//       if (filter === "Awaiting Sample") return !t.sampleCollected;
//       if (filter === "Sample Collected") return t.status === "Sample Collected";
//       if (filter === "Processing") return t.status === "Processing";
//       return true;
//     });
//   }, [tests, search, filter]);

//   const awaiting = tests.filter((t) => !t.sampleCollected).length;
//   const collected = tests.filter((t) => t.status === "Sample Collected").length;
//   const processing = tests.filter((t) => t.status === "Processing").length;

//   const getStatusClass = (t) => {
//     if (t.status === "Processing") return "status-pill status-processing";
//     if (t.status === "Sample Collected") return "status-pill status-collected";
//     return "status-pill status-awaiting";
//   };

//   const getInitial = (name) => (name ? name.charAt(0).toUpperCase() : "P");

//   return (
//     <div className="pending-container">
//       {/* Header */}
//       <div className="pending-header">
//         <div>
//           <h2>
//             Pending Lab Tests{" "}
//             <span className="pending-count">{tests.length} Pending</span>
//           </h2>
//           <p>Sample collection & processing queue</p>
//         </div>

//         <div className="pending-actions">
//           <input
//             className="pending-search"
//             placeholder="Search patient / test..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//           />
//           <button className="btn-refresh" onClick={fetchTests}>
//             Refresh
//           </button>
//         </div>
//       </div>

//       {/* Stats */}
//       <div className="pending-stats">
//         <div className="stat amber">
//           <b>{awaiting}</b>
//           <span>Awaiting Sample</span>
//         </div>
//         <div className="stat">
//           <b>{collected}</b>
//           <span>Sample Collected</span>
//         </div>
//         <div className="stat">
//           <b>{processing}</b>
//           <span>Processing</span>
//         </div>
//         <div className="stat">
//           <b>{tests.length}</b>
//           <span>Total Pending</span>
//         </div>
//       </div>

//       {/* Filter Pills */}
//       <div className="filter-pills">
//         {["All", "Awaiting Sample", "Sample Collected", "Processing"].map(
//           (f) => (
//             <button
//               key={f}
//               className={filter === f ? "active" : ""}
//               onClick={() => setFilter(f)}
//             >
//               {f}
//             </button>
//           )
//         )}
//       </div>

//       {/* Table */}
//       <div className="pending-table-wrap">
//         {loading ? (
//           <div className="empty">Loading pending tests...</div>
//         ) : filteredTests.length === 0 ? (
//           <div className="empty">
//             <h3>No pending tests found</h3>
//             <p>Try changing search or filter.</p>
//           </div>
//         ) : (
//           <table className="pending-table">
//             <thead>
//               <tr>
//                 <th>Patient</th>
//                 <th>Test</th>
//                 <th>Status</th>
//                 <th>Priority</th>
//                 <th>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {filteredTests.map((t) => {
//                 const isBusy = actionId === t._id;
//                 return (
//                   <tr key={t._id}>
//                     <td>
//                       <div className="patient-cell">
//                         <span className="patient-avatar">
//                           {getInitial(t.patientId?.fullName)}
//                         </span>
//                         <span>
//                           {t.patientId?.fullName || "Unknown Patient"}
//                           <br />
//                           <small style={{ color: "#6B7280", fontWeight: 400 }}>
//                             {t.patientId?.age ? `${t.patientId.age} yrs • ` : ""}
//                             {t.patientId?.gender || ""}
//                           </small>
//                         </span>
//                       </div>
//                     </td>

//                     <td>
//                       <b>{t.testType}</b>
//                       <br />
//                       <small style={{ color: "#6B7280" }}>
//                         {t.testCode || t._id?.slice(-6)}
//                       </small>
//                     </td>

//                     <td>
//                       <span className={getStatusClass(t)}>{t.status}</span>
//                     </td>

//                     <td>
//                       <span
//                         className={
//                           t.priority === "Urgent"
//                             ? "priority-urgent"
//                             : "priority-normal"
//                         }
//                       >
//                         {t.priority || "Normal"}
//                       </span>
//                     </td>

//                     <td>
//                       {!t.sampleCollected ? (
//                         <button
//                           className="btn-collect"
//                           disabled={isBusy}
//                           onClick={() => collectSample(t._id)}
//                         >
//                           {isBusy ? "Collecting..." : "Collect Sample"}
//                         </button>
//                       ) : t.status === "Sample Collected" ? (
//                         <button
//                           className="btn-process"
//                           disabled={isBusy}
//                           onClick={() => startProcessing(t._id)}
//                         >
//                           {isBusy ? "Starting..." : "Start Processing"}
//                         </button>
//                       ) : (
//                         <button className="btn-processing" disabled>
//                           Processing...
//                         </button>
//                       )}
//                     </td>
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//         )}
//       </div>
//     </div>
//   );
// };

// export default PendingTests;



import React, { useEffect, useState, useMemo, useCallback } from "react";
import axios from "axios";
import "./PendingTests.css";

const PendingTests = () => {
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [actionId, setActionId] = useState(null);
  const [toast, setToast] = useState("");
  const BASE_URL = process.env.REACT_APP_BASE_URL;
  const getToken = () => localStorage.getItem("jwt");
  const showToast = (m) => { setToast(m); setTimeout(() => setToast(""), 2800); };

  const fetchTests = useCallback(async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${BASE_URL}/api/lab/pending-tests`, {
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      setTests(res.data.tests || []);
    } catch (err) { console.error(err); showToast("Failed to load pending tests"); }
    finally { setLoading(false); }
  }, [BASE_URL]);

  useEffect(() => { fetchTests(); }, [fetchTests]);

  const runAction = async (id, url, okMsg, failMsg) => {
    setActionId(id);
    try { await axios.put(`${BASE_URL}${url}`, {}, { headers: { Authorization: `Bearer ${getToken()}` } }); showToast(okMsg); await fetchTests(); }
    catch (err) { console.error(err); showToast(failMsg); }
    finally { setActionId(null); }
  };
  const collectSample = (id) => runAction(id, `/api/lab/collect-sample/${id}`, "Sample collected", "Failed to collect sample");
  const startProcessing = (id) => runAction(id, `/api/lab/start-processing/${id}`, "Processing started", "Failed to start processing");

  const filteredTests = useMemo(() => {
    const q = search.trim().toLowerCase();
    return tests.filter((t) => {
      const name = (t.patientId?.fullName || "").toLowerCase();
      const pid = (t.patientId?.patientId || "").toLowerCase();
      const test = (t.testType || "").toLowerCase();
      const matchesSearch = !q || name.includes(q) || pid.includes(q) || test.includes(q);
      if (!matchesSearch) return false;
      if (filter === "All") return true;
      if (filter === "Awaiting Sample") return !t.sampleCollected;
      if (filter === "Sample Collected") return t.status === "Sample Collected";
      if (filter === "Processing") return t.status === "Processing";
      return true;
    });
  }, [tests, search, filter]);

  const awaiting = tests.filter((t) => !t.sampleCollected).length;
  const collected = tests.filter((t) => t.status === "Sample Collected").length;
  const processing = tests.filter((t) => t.status === "Processing").length;
  const getStatusClass = (t) => t.status === "Processing" ? "status-pill status-processing" : t.status === "Sample Collected" ? "status-pill status-collected" : "status-pill status-awaiting";
  const getPriorityClass = (p) => p === "Urgent" ? "priority-urgent" : p === "High" ? "priority-high" : "priority-normal";
  const initials = (name = "?") => name.trim().split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

  return (
    <div className="pending-container">
      <div className="pending-header">
        <div><h2>Pending Lab Tests <span className="pending-count">{tests.length} Pending</span></h2><p>Sample collection &amp; processing queue</p></div>
        <div className="pending-actions">
          <input className="pending-search" placeholder="Search patient / ID / test..." value={search} onChange={(e) => setSearch(e.target.value)} />
          <button className="btn-refresh" onClick={fetchTests}>Refresh</button>
        </div>
      </div>

      <div className="pending-stats">
        <div className="stat amber"><b>{awaiting}</b><span>Awaiting Sample</span></div>
        <div className="stat"><b>{collected}</b><span>Sample Collected</span></div>
        <div className="stat"><b>{processing}</b><span>Processing</span></div>
        <div className="stat"><b>{tests.length}</b><span>Total Pending</span></div>
      </div>

      <div className="filter-pills">
        {["All", "Awaiting Sample", "Sample Collected", "Processing"].map((f) => (
          <button key={f} className={filter === f ? "active" : ""} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>

      <div className="pending-table-wrap">
        {loading ? <div className="empty">Loading pending tests...</div>
        : filteredTests.length === 0 ? <div className="empty"><h3>No pending tests found</h3><p>Try changing search or filter.</p></div>
        : <table className="pending-table"><thead><tr><th>Patient</th><th>Test</th><th>Status</th><th>Priority</th><th>Actions</th></tr></thead>
          <tbody>{filteredTests.map((t) => {
            const isBusy = actionId === t._id;
            return (
              <tr key={t._id}>
                <td><div className="patient-cell"><span className="patient-avatar">{initials(t.patientId?.fullName)}</span><span>{t.patientId?.fullName || "Unknown Patient"}<small>{t.patientId?.age ? `${t.patientId.age} yrs • ` : ""}{t.patientId?.gender || ""}{t.patientId?.patientId ? ` • ${t.patientId.patientId}` : ""}</small></span></div></td>
                <td><b>{t.testType}</b><small className="test-sub">{t.testCode || t._id?.slice(-6)}</small></td>
                <td><span className={getStatusClass(t)}>{t.status || "Awaiting Sample"}</span></td>
                <td><span className={getPriorityClass(t.priority)}>{t.priority || "Normal"}</span></td>
                <td>
                  {!t.sampleCollected ? <button className="btn-collect" disabled={isBusy} onClick={() => collectSample(t._id)}>{isBusy ? "Collecting..." : "Collect Sample"}</button>
                  : t.status === "Sample Collected" ? <button className="btn-process" disabled={isBusy} onClick={() => startProcessing(t._id)}>{isBusy ? "Starting..." : "Start Processing"}</button>
                  : <button className="btn-processing" disabled>Processing...</button>}
                </td>
              </tr>
            );
          })}</tbody></table>}
      </div>
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
};
export default PendingTests;
