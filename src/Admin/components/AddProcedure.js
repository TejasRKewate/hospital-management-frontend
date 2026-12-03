// import React, { useState } from 'react';
// import axios from 'axios';

// const Procedure = () => {
//   const BASE_URL = process.env.REACT_APP_BASE_URL;

//   // 🔹 Single form state
//   const [form, setForm] = useState({
//     name: '',
//     description: '',
//     cost: ''
//   });

//   const [message, setMessage] = useState('');
//   const [fieldErrors, setFieldErrors] = useState({});
//   const [showForm, setShowForm] = useState(true);

//   // 🔹 Bulk upload state
//   const [file, setFile] = useState(null);
//   const [uploadMessage, setUploadMessage] = useState('');

//   // 🔹 Handle input change
//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//     setFieldErrors({ ...fieldErrors, [e.target.name]: '' });
//   };

//   // 🔹 Single submit
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setMessage('');
//     setFieldErrors({});

//     try {
//       const token = localStorage.getItem('jwt');

//       const response = await axios.post(
//         `${BASE_URL}/api/admin/procedures`,
//         {
//           name: form.name,
//           description: form.description,
//           cost: Number(form.cost)
//         },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             'Content-Type': 'application/json'
//           },
//           validateStatus: false
//         }
//       );

//       if (response.status === 201) {
//         setMessage(response.data.message);
//         setForm({ name: '', description: '', cost: '' });
//         setShowForm(false);
//       } else {
//         if (response.data.message?.toLowerCase().includes('already')) {
//           setFieldErrors({ name: response.data.message });
//         } else {
//           setMessage(response.data.message || 'Failed to create procedure');
//         }
//       }

//     } catch (error) {
//       console.error(error);
//       setMessage('Something went wrong');
//     }
//   };

//   // 🔹 Bulk upload handler
//   const handleBulkUpload = async () => {
//     if (!file) {
//       alert("Please select Excel file");
//       return;
//     }

//     try {
//       const token = localStorage.getItem("jwt");

//       const formData = new FormData();
//       formData.append("file", file);

//       const res = await axios.post(
//         `${BASE_URL}/api/admin/procedure/bulk`,
//         formData,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             "Content-Type": "multipart/form-data"
//           }
//         }
//       );

//       setUploadMessage(`${res.data.message} (${res.data.count})`);
//       setFile(null);
//     } catch (err) {
//       console.error(err);
//       setUploadMessage(
//         err.response?.data?.message || "Upload failed"
//       );
//     }
//   };

//   const toggleForm = () => {
//     setShowForm(true);
//     setMessage('');
//     setFieldErrors({});
//   };

//   return (

// <div
//   style={{
//     background: "#F7F3EE",
//     minHeight: "100vh",
//     padding: "20px",
//   }}
// >

//     {/* // <div style={{
//     //   maxWidth: '650px',
//     //   margin: '40px auto',
//     //   backgroundColor: '#fff',
//     //   padding: '25px',
//     //   borderRadius: '12px',
//     //   boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
//     // }}> */}



//     <div
//   style={{
//     maxWidth: "750px",
//     margin: "30px auto",
//     background: "#FFFDF9",
//     padding: "25px",
//     borderRadius: "16px",
//     border: "1px solid #E8DCCB",
//     boxShadow: "0 6px 16px rgba(139,94,60,0.10)",
//     fontFamily: "Arial, sans-serif",
//   }}
// >

//   <h2
//   style={{
//     textAlign: "center",
//     color: "#8B5E3C",
//     marginBottom: "25px",
//     fontSize: "28px",
//     fontWeight: "700",
//   }}
// >
//    Add Procedure

// </h2>

//       {/* <h2 style={{ textAlign: 'center' }}>Add Procedure</h2> */}

//       {/* ================= BULK UPLOAD ================= */}

//      <div
//   style={{
//     marginBottom: "25px",
//     padding: "20px",
//     background: "#F7F3EE",
//     border: "1px solid #E8DCCB",
//     borderRadius: "12px",
//   }}
// >
//   <h3
//     style={{
//       color: "#8B5E3C",
//       marginBottom: "15px",
//     }}
//   >
//     Bulk Upload Procedures
//   </h3>

//   <input
//     type="file"
//     accept=".xlsx,.xls"
//     onChange={(e) => setFile(e.target.files[0])}
//     style={{
//       width: "100%",
//       padding: "10px",
//       border: "1px solid #D8C3A5",
//       borderRadius: "8px",
//       background: "#FFFDF9",
//       color: "#4A3426",
//     }}
//   />

//   <button
//     onClick={handleBulkUpload}
//     style={{
//       marginTop: "15px",
//       padding: "12px 20px",
//       background: "#C89B3C",
//       color: "#fff",
//       border: "none",
//       borderRadius: "8px",
//       cursor: "pointer",
//       fontWeight: "600",
//     }}
//   >
//     Upload Excel
//   </button>

//   {uploadMessage && (
//     <p
//       style={{
//         marginTop: "10px",
//         color: uploadMessage.toLowerCase().includes("success")
//           ? "green"
//           : "#C0392B",
//         fontWeight: "600",
//       }}
//     >
//       {uploadMessage}
//     </p>
//   )}

//   <p
//     style={{
//       fontSize: "13px",
//       marginTop: "10px",
//       color: "#4A3426",
//     }}
//   >
//     Excel Format: <b>name | description | cost</b>
//   </p>
// </div>

//       {/* <div style={{
//         marginBottom: '25px',
//         padding: '15px',
//         background: '#f4f6f7',
//         borderRadius: '8px'
//       }}>
//         <h3>📂 Bulk Upload (Excel)</h3>

//         <input
//           type="file"
//           accept=".xlsx, .xls"
//           onChange={(e) => setFile(e.target.files[0])}
//         />

//         <button
//           onClick={handleBulkUpload}
//           style={{
//             marginTop: '10px',
//             padding: '10px',
//             backgroundColor: '#8e44ad',
//             color: '#fff',
//             border: 'none',
//             borderRadius: '6px',
//             cursor: 'pointer'
//           }}
//         >
//           Upload Excel
//         </button>

//         {uploadMessage && (
//           <p style={{
//             marginTop: '10px',
//             color: uploadMessage.toLowerCase().includes('success') ? 'green' : 'red',
//             fontWeight: 'bold'
//           }}>
//             {uploadMessage}
//           </p>
//         )}

//         <p style={{ fontSize: '13px', marginTop: '10px' }}>
//           Excel format: <b>name | description | cost</b>
//         </p>
//       </div> */}

//       {/* ================= SINGLE FORM ================= */}
//       {!showForm ? (
//         <>
//           {message && (
//             <p style={{
//               textAlign: 'center',
//               color: message.toLowerCase().includes('success') ? 'green' : 'red',
//               fontWeight: 'bold'
//             }}>
//               {message}
//             </p>
//           )}

//           <div style={{ textAlign: 'center', marginTop: '15px' }}>
//             {/* <button
//               onClick={toggleForm}
//               style={{
//                 padding: '10px 20px',
//                 backgroundColor: '#3498db',
//                 color: '#fff',
//                 border: 'none',
//                 borderRadius: '6px',
//                 cursor: 'pointer'
//               }}
//             >
//               + Add Another
//             </button> */}

//             <button
//   onClick={toggleForm}
//   style={{
//     padding: "12px 20px",
//     background: "#C89B3C",
//     color: "#fff",
//     border: "none",
//     borderRadius: "8px",
//     cursor: "pointer",
//     fontWeight: "600",
//   }}
// >
//   + Add Another
// </button>

//           </div>
//         </>
//       ) : (
//         <form onSubmit={handleSubmit}>

//           {/* Name */}
//           {/* <div style={{ marginBottom: '15px' }}>
//             <label>Name:</label>
//             <input
//               type="text"
//               name="name"
//               value={form.name}
//               onChange={handleChange}
//               required
//               style={{ width: '95%', padding: '10px' }}
//             />
//             {fieldErrors.name && (
//               <div style={{ color: 'red' }}>{fieldErrors.name}</div>
//             )}
//           </div> */}

//           <div style={{ marginBottom: "15px" }}>
//   <label
//     style={{
//       color: "#4A3426",
//       fontWeight: "600",
//     }}
//   >
//     Procedure Name
//   </label>

//   <input
//     type="text"
//     name="name"
//     value={form.name}
//     onChange={handleChange}
//     required
//     style={{
//       width: "100%",
//       padding: "12px",
//       marginTop: "5px",
//       borderRadius: "8px",
//       border: "1px solid #D8C3A5",
//       background: "#FFFDF9",
//       color: "#4A3426",
//       boxSizing: "border-box",
//     }}
//   />

//   {fieldErrors.name && (
//     <div
//       style={{
//         color: "#C0392B",
//         marginTop: "5px",
//       }}
//     >
//       {fieldErrors.name}
//     </div>
//   )}
// </div>

//           {/* Description */}


//           <div style={{ marginBottom: "15px" }}>
//   <label
//     style={{
//       color: "#4A3426",
//       fontWeight: "600",
//     }}
//   >
//     Description
//   </label>

//   <textarea
//     name="description"
//     value={form.description}
//     onChange={handleChange}
//     required
//     rows="4"
//     style={{
//       width: "100%",
//       padding: "12px",
//       marginTop: "5px",
//       borderRadius: "8px",
//       border: "1px solid #D8C3A5",
//       background: "#FFFDF9",
//       color: "#4A3426",
//       resize: "vertical",
//       boxSizing: "border-box",
//     }}
//   />
// </div>
//           {/* <div style={{ marginBottom: '15px' }}>
//             <label>Description:</label>
//             <textarea
//               name="description"
//               value={form.description}
//               onChange={handleChange}
//               required
//               rows="3"
//               style={{ width: '95%', padding: '10px' }}
//             />
//           </div> */}

//           {/* Cost */}
//           {/* <div style={{ marginBottom: '15px' }}>
//             <label>Cost:</label>
//             <input
//               type="number"
//               name="cost"
//               value={form.cost}
//               onChange={handleChange}
//               required
//               style={{ width: '95%', padding: '10px' }}
//             />
//           </div> */}


//           <div style={{ marginBottom: "20px" }}>
//   <label
//     style={{
//       color: "#4A3426",
//       fontWeight: "600",
//     }}
//   >
//     Cost
//   </label>

//   <input
//     type="number"
//     name="cost"
//     value={form.cost}
//     onChange={handleChange}
//     required
//     style={{
//       width: "100%",
//       padding: "12px",
//       marginTop: "5px",
//       borderRadius: "8px",
//       border: "1px solid #D8C3A5",
//       background: "#FFFDF9",
//       color: "#4A3426",
//       boxSizing: "border-box",
//     }}
//   />
// </div>

//           {/* <button
//             type="submit"
//             style={{
//               width: '100%',
//               padding: '12px',
//               backgroundColor: '#2ecc71',
//               color: '#fff',
//               border: 'none',
//               borderRadius: '6px'
//             }}
//           >
//             Create Procedure
//           </button> */}


//           <button
//   type="submit"
//   style={{
//     width: "100%",
//     padding: "12px",
//     background: "#8B5E3C",
//     color: "#fff",
//     border: "none",
//     borderRadius: "8px",
//     cursor: "pointer",
//     fontWeight: "600",
//     fontSize: "15px",
//   }}
// >
//   Create Procedure
// </button>
//         </form>
//       )}
//     </div>

//     </div>
//   );
// };

// export default Procedure;


import React, { useState } from 'react';
import axios from 'axios';
import "./Procedure.css";

const Procedure = () => {
  const BASE_URL = process.env.REACT_APP_BASE_URL;
  const [form, setForm] = useState({ name: '', description: '', cost: '' });
  const [message, setMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [showForm, setShowForm] = useState(true);
  const [file, setFile] = useState(null);
  const [uploadMessage, setUploadMessage] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setFieldErrors({ ...fieldErrors, [e.target.name]: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); setMessage(''); setFieldErrors({});
    try {
      const token = localStorage.getItem('jwt');
      const response = await axios.post(`${BASE_URL}/api/admin/procedures`,
        { name: form.name, description: form.description, cost: Number(form.cost) },
        { headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }, validateStatus: false });
      if (response.status === 201) {
        setMessage(response.data.message);
        setForm({ name: '', description: '', cost: '' });
        setShowForm(false);
      } else {
        if (response.data.message?.toLowerCase().includes('already')) setFieldErrors({ name: response.data.message });
        else setMessage(response.data.message || 'Failed to create procedure');
      }
    } catch (error) { console.error(error); setMessage('Something went wrong'); }
  };

  const handleBulkUpload = async () => {
    if (!file) { alert("Please select Excel file"); return; }
    try {
      const token = localStorage.getItem("jwt");
      const formData = new FormData(); formData.append("file", file);
      const res = await axios.post(`${BASE_URL}/api/admin/procedure/bulk`, formData,
        { headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" } });
      setUploadMessage(`${res.data.message} (${res.data.count})`);
      setFile(null);
    } catch (err) { console.error(err); setUploadMessage(err.response?.data?.message || "Upload failed"); }
  };

  const toggleForm = () => { setShowForm(true); setMessage(''); setFieldErrors({}); };
  const isSuccess = (m) => m.toLowerCase().includes('success');

  return (
    <div className="procedure-page">
      <div className="procedure-card">
        <div className="procedure-header">
          <span className="procedure-header-icon">🩺</span>
          <h2>Add Procedure</h2>
        </div>
        <div className="procedure-body">
          {/* Bulk Upload — on top, same as your JSX */ }
          <div className="procedure-bulk">
            <h3>Bulk Upload Procedures</h3>
            <p className="procedure-hint">Upload .xlsx / .xls file with columns below.</p>
            <input type="file" accept=".xlsx,.xls" onChange={ (e) => setFile(e.target.files[0]) } className="procedure-file" />
            <button onClick={ handleBulkUpload } className="procedure-btn-gold">Upload Excel</button>
            { uploadMessage && <p className={ `procedure-upload-msg ${isSuccess(uploadMessage) ? 'success' : 'error'}` }>{ uploadMessage }</p> }
            <p className="procedure-hint" style={ { marginTop: 10 } }>Excel Format: <b>name | description | cost</b></p>
          </div>

          { !showForm ? (
            <div className="procedure-success">
              { message && <p>{ message }</p> }
              <button onClick={ toggleForm } className="procedure-btn-add">+ Add Another</button>
            </div>
          ) : (
            <form onSubmit={ handleSubmit }>
              { message && <p className={ `procedure-message ${isSuccess(message) ? 'success' : 'error'}` }>{ message }</p> }
              <div className="procedure-field">
                <label>Procedure Name <span>*</span></label>
                <input type="text" name="name" value={ form.name } onChange={ handleChange } required placeholder="e.g. ECG" className="procedure-input" />
                { fieldErrors.name && <div className="procedure-error">{ fieldErrors.name }</div> }
              </div>
              <div className="procedure-field">
                <label>Description <span>*</span></label>
                <textarea name="description" value={ form.description } onChange={ handleChange } required rows="4" placeholder="Describe this procedure..." className="procedure-textarea" />
              </div>
              <div className="procedure-field">
                <label>Cost <span>*</span></label>
                <input type="number" name="cost" value={ form.cost } onChange={ handleChange } required placeholder="e.g. 500" className="procedure-input" />
              </div>
              <button type="submit" className="procedure-btn-primary">Create Procedure</button>
            </form>
          ) }
        </div>
      </div>
    </div>
  );
};
export default Procedure;
