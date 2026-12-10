// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// const AddTest = () => {
//   const [patients, setPatients] = useState([]);
//   const [form, setForm] = useState({
//     patientId: "",
//     testType: "",
//     category: "",
//     date: "",
//     priority: "Normal",
//     results: "",
//     notes: ""
//   });

//   const BASE_URL = process.env.REACT_APP_BASE_URL;
//   const token = localStorage.getItem("jwt");

//   // 🔥 Fetch patients
//   useEffect(() => {
//     axios.get(`${BASE_URL}/api/lab/patients`, {
//       headers: { Authorization: `Bearer ${token}` }
//     })
//     .then(res => setPatients(res.data.patients || []))
//     .catch(err => console.log(err));
//   }, []);

//   // ✅ Handle submit
//   const handleSubmit = async () => {
//     if (!form.patientId || !form.testType) {
//       return toast.error("Patient & Test Type required");
//     }

//     try {
//       await axios.post(`${BASE_URL}/api/lab/tests`, {
//         ...form,
//         results: form.results.split(","),
//       }, {
//         headers: { Authorization: `Bearer ${token}` }
//       });

//      toast.success("✅ Test Added Successfully");

//       // reset form
//       setForm({
//         patientId: "",
//         testType: "",
//         category: "",
//         date: "",
//         priority: "Normal",
//         results: "",
//         notes: ""
//       });

//     } catch (err) {
//       console.log(err);
//       toast.error("❌ Error adding test");
//     }
//   };

//   return (
//     <div style={styles.container}>
//       <ToastContainer position="top-right" autoClose={3000} />
//       <div style={styles.card}>
//         <h2 style={styles.title}>Add Lab Test</h2>

//         {/* Patient */}
//         <label style={styles.label}>Select Patient</label>
//         <select
//           style={styles.input}
//           value={form.patientId}
//           onChange={(e) => setForm({ ...form, patientId: e.target.value })}
//         >
//           <option value="">Select Patient</option>
//           {patients.map(p => (
//             <option key={p._id} value={p._id}>
//              {p.fullName} ({p.patientId})
//             </option>
//           ))}
//         </select>

//         {/* Test Type */}
//         <label style={styles.label}>Test Type</label>
//         <input
//           style={styles.input}
//           placeholder="Blood Test, X-Ray..."
//           value={form.testType}
//           onChange={e => setForm({ ...form, testType: e.target.value })}
//         />

//         {/* Category */}
//         <label style={styles.label}>Category</label>
//         <input
//           style={styles.input}
//           placeholder="Hematology, Radiology..."
//           value={form.category}
//           onChange={e => setForm({ ...form, category: e.target.value })}
//         />

//         {/* Date */}
//         <label style={styles.label}>Test Date</label>
//         <input
//           type="date"
//           style={styles.input}
//           value={form.date}
//           onChange={e => setForm({ ...form, date: e.target.value })}
//         />

//         {/* Priority */}
//         <label style={styles.label}>Priority</label>
//         <select
//           style={styles.input}
//           value={form.priority}
//           onChange={(e) => setForm({ ...form, priority: e.target.value })}
//         >
//           <option>Normal</option>
//           <option>Urgent</option>
//         </select>

//         {/* Results */}
//         <label style={styles.label}>Results</label>
//         <input
//           style={styles.input}
//           placeholder="Enter results (comma separated)"
//           value={form.results}
//           onChange={e => setForm({ ...form, results: e.target.value })}
//         />

//         {/* Notes */}
//         <label style={styles.label}>Notes</label>
//         <textarea
//           style={{ ...styles.input, height: "80px" }}
//           placeholder="Extra notes..."
//           value={form.notes}
//           onChange={e => setForm({ ...form, notes: e.target.value })}
//         />

//         {/* Button */}
//         <button style={styles.button} onClick={handleSubmit}>
//           Add Test
//         </button>
//       </div>
//     </div>
//   );
// };

// export default AddTest;





// // ✅ Internal CSS
// const styles = {
//   container: {
//     display: "flex",
//     justifyContent: "center",
//     marginTop: "30px"
//   },
//   card: {
//     width: "400px",
//     padding: "25px",
//     borderRadius: "10px",
//     boxShadow: "0 0 10px rgba(0,0,0,0.1)",
//     backgroundColor: "#fff"
//   },
//   title: {
//     textAlign: "center",
//     marginBottom: "20px"
//   },
//   label: {
//     fontWeight: "bold",
//     marginTop: "10px",
//     display: "block"
//   },
//   input: {
//     width: "100%",
//     padding: "8px",
//     marginTop: "5px",
//     borderRadius: "5px",
//     border: "1px solid #ccc"
//   },
//   button: {
//     marginTop: "20px",
//     width: "100%",
//     padding: "10px",
//     backgroundColor: "#1976d2",
//     color: "#fff",
//     border: "none",
//     borderRadius: "5px",
//     cursor: "pointer"
//   }
// };


import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./AddTests.css";

const EMPTY = {
  patientId: "",
  testType: "",
  category: "",
  date: "",
  priority: "Normal",
  results: "",
  notes: "",
};

const QUICK_TESTS = [
  "CBC",
  "Blood Sugar",
  "Thyroid Profile",
  "Lipid Profile",
  "Vitamin D",
  "Urine Test",
];

const QUICK_CATS = [
  "Hematology",
  "Biochemistry",
  "Microbiology",
  "Radiology",
  "Pathology",
];

const AddTest = () => {
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [loadingPatients, setLoadingPatients] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState("");

  const toastTimer = useRef(null);
  const navigate = useNavigate();

  const BASE_URL = process.env.REACT_APP_BASE_URL;
  const token = localStorage.getItem("jwt");

  const showToast = (msg) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2800);
  };

  useEffect(() => {
    let alive = true;
    axios
      .get(`${BASE_URL}/api/lab/patients`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        if (alive) setPatients(res.data.patients || []);
      })
      .catch((err) => {
        console.error(err);
        if (alive) showToast("Failed to load patients");
      })
      .finally(() => {
        if (alive) setLoadingPatients(false);
      });

    return () => {
      alive = false;
      if (toastTimer.current) clearTimeout(toastTimer.current);
    };
  }, [BASE_URL, token]);

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.patientId) nextErrors.patientId = "Select a patient";
    if (!form.testType.trim()) nextErrors.testType = "Test type is required";
    if (!form.date) nextErrors.date = "Test date is required";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      await axios.post(
        `${BASE_URL}/api/lab/tests`,
        {
          ...form,
          results: form.results
            .split(",")
            .map((r) => r.trim())
            .filter(Boolean),
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      showToast("Test Added Successfully");
      setForm(EMPTY);
      setErrors({});
      setTimeout(() => navigate("/lab-dashboard/tests"), 800);
    } catch (err) {
      console.error(err);
      showToast("Error adding test");
    } finally {
      setSubmitting(false);
    }
  };

  const selectedPatient = patients.find((p) => p._id === form.patientId);
  const resultList = form.results
    .split(",")
    .map((r) => r.trim())
    .filter(Boolean);

  return (
    <section className="add-test">
      <header className="head">
        <div>
          <h2>Add Lab Test</h2>
          <p>Create and assign a new pathology test for a patient</p>
        </div>
        <button
          type="button"
          className="btn-ghost"
          onClick={() => navigate("/lab-dashboard/tests")}
        >
          View All Tests
        </button>
      </header>

      {/* Two-Column Page Layout: Form + Live Preview */}
      <div className="layout">
        <form className="card form-card" onSubmit={handleSubmit} noValidate>
          <div className="card-head">
            <span className="card-icon card-icon-green" aria-hidden="true">
              🧪
            </span>
            <div>
              <h3>Test Details</h3>
              <p>Fields marked with * are required</p>
            </div>
          </div>

          {/* Two-Column Form Grid */}
          <div className="grid">
            <div className="field">
              <label htmlFor="patientId">
                Select Patient <b>*</b>
              </label>
              <select
                id="patientId"
                className={errors.patientId ? "error" : ""}
                value={form.patientId}
                onChange={(e) => setField("patientId", e.target.value)}
              >
                <option value="">
                  {loadingPatients ? "Loading patients..." : "Select Patient"}
                </option>
                {patients.map((p) => (
                  <option key={p._id} value={p._id}>
                    {p.fullName} ({p.patientId})
                  </option>
                ))}
              </select>
              {errors.patientId && (
                <span className="err">{errors.patientId}</span>
              )}
            </div>

            <div className="field">
              <label htmlFor="testDate">
                Test Date <b>*</b>
              </label>
              <input
                id="testDate"
                type="date"
                className={errors.date ? "error" : ""}
                value={form.date}
                onChange={(e) => setField("date", e.target.value)}
              />
              {errors.date && <span className="err">{errors.date}</span>}
            </div>

            <div className="field">
              <label htmlFor="testType">
                Test Type <b>*</b>
              </label>
              <input
                id="testType"
                className={errors.testType ? "error" : ""}
                placeholder="e.g., Blood Test, X-Ray..."
                value={form.testType}
                onChange={(e) => setField("testType", e.target.value)}
              />
              {errors.testType && (
                <span className="err">{errors.testType}</span>
              )}
              <div className="chips">
                {QUICK_TESTS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    className={`chip ${form.testType === t ? "on" : ""}`}
                    onClick={() => setField("testType", t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="field">
              <label htmlFor="category">Category</label>
              <input
                id="category"
                placeholder="e.g., Hematology, Radiology..."
                value={form.category}
                onChange={(e) => setField("category", e.target.value)}
              />
              <div className="chips">
                {QUICK_CATS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    className={`chip chip-amber ${
                      form.category === c ? "on" : ""
                    }`}
                    onClick={() => setField("category", c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div className="field">
              <label>Priority</label>
              <div className="seg" role="group" aria-label="Test priority">
                {["Normal", "High", "Urgent"].map((p) => (
                  <button
                    key={p}
                    type="button"
                    className={
                      form.priority === p ? `active ${p.toLowerCase()}` : ""
                    }
                    onClick={() => setField("priority", p)}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div className="field">
              <label htmlFor="results">
                Results{" "}
                <span className="hint">
                  ({resultList.length} entered, comma separated)
                </span>
              </label>
              <input
                id="results"
                placeholder="e.g., Hb 13.5, WBC 7200..."
                value={form.results}
                onChange={(e) => setField("results", e.target.value)}
              />
            </div>

            <div className="field full">
              <label htmlFor="notes">Notes</label>
              <textarea
                id="notes"
                placeholder="Extra clinical notes or instructions..."
                value={form.notes}
                onChange={(e) => setField("notes", e.target.value)}
              />
            </div>
          </div>

          <div className="actions">
            <button
              type="submit"
              className="btn btn-submit"
              disabled={submitting}
            >
              {submitting ? "Adding..." : "+ Add Test"}
            </button>
            <button
              type="button"
              className="btn btn-reset"
              onClick={() => {
                setForm(EMPTY);
                setErrors({});
              }}
            >
              Reset
            </button>
          </div>
        </form>

        {/* Right Column: Live Preview */}
        <aside className="card preview">
          <div className="card-head">
            <span className="card-icon card-icon-amber" aria-hidden="true">
              📋
            </span>
            <div>
              <h3>Live Preview</h3>
              <p>Summary of what will be saved</p>
            </div>
          </div>

          {!selectedPatient && !form.testType ? (
            <div className="preview-empty">
              Select a patient and test type to preview the lab entry here.
            </div>
          ) : (
            <div className="preview-list">
              <div className="row">
                <span>Patient</span>
                <span>
                  {selectedPatient
                    ? `${selectedPatient.fullName} (${selectedPatient.patientId})`
                    : "-"}
                </span>
              </div>
              <div className="row">
                <span>Test</span>
                <span>{form.testType || "-"}</span>
              </div>
              <div className="row">
                <span>Category</span>
                <span>{form.category || "-"}</span>
              </div>
              <div className="row">
                <span>Date</span>
                <span>
                  {form.date
                    ? new Date(form.date).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })
                    : "-"}
                </span>
              </div>
              <div className="row">
                <span>Priority</span>
                <span>
                  <span className={`pill ${form.priority.toLowerCase()}`}>
                    {form.priority}
                  </span>
                </span>
              </div>
              <div className="row">
                <span>Results</span>
                <span>{resultList.length ? resultList.join(", ") : "-"}</span>
              </div>
              <div className="row">
                <span>Notes</span>
                <span>{form.notes || "-"}</span>
              </div>
            </div>
          )}
        </aside>
      </div>

      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </section>
  );
};

export default AddTest;