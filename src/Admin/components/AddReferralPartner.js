import React, { useState } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './AddReferralPartner.css';

const AddReferralPartner = () => {
  const [form, setForm] = useState({ name: '', contactNumber: '' });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [activeTab, setActiveTab] = useState('single');
  const [bulkFile, setBulkFile] = useState(null);
  const [bulkMessage, setBulkMessage] = useState('');
  const BASE_URL = process.env.REACT_APP_BASE_URL;

  const handleChange = (e) => { setForm({ ...form, [e.target.name]: e.target.value }); setErrors({ ...errors, [e.target.name]: '' }); };

  const handleSubmit = async (e) => {
    e.preventDefault(); setErrors({}); setMessage('');
    const newErrors = {};
    if (!form.contactNumber.match(/^\d{10}$/)) newErrors.contactNumber = 'Contact number must be 10 digits';
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); toast.error('Fix errors first'); return; }
    try {
      const token = localStorage.getItem('jwt');
      const res = await axios.post(`${BASE_URL}/api/admin/referral-partners`, form,
        { headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' } });
      setMessage(res.data.message);
      setForm({ name: '', contactNumber: '' });
      toast.success('Saved successfully');
    } catch (err) { toast.error(err.response?.data?.message || 'Error occurred'); }
  };

  const handleBulkUpload = async () => {
    if (!bulkFile) return toast.error('Select file first');
    try {
      const token = localStorage.getItem('jwt');
      const formData = new FormData(); formData.append('file', bulkFile);
      const res = await axios.post(`${BASE_URL}/api/admin/referral/bulk`, formData,
        { headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' } });
      setBulkMessage(res.data.message); setBulkFile(null); toast.success('Bulk upload done');
    } catch (err) { toast.error('Bulk upload failed'); }
  };

  return (
    <div className="ref-container">
      <div className="ref-card">
        <h2 className="ref-title">Referral Partner</h2>
        <div className="ref-tabs">
          <button className={ activeTab === 'single' ? 'active' : '' } onClick={ () => setActiveTab('single') }>Single Add</button>
          <button className={ activeTab === 'bulk' ? 'active' : '' } onClick={ () => setActiveTab('bulk') }>Bulk Upload</button>
        </div>
        { activeTab === 'bulk' && (
          <div className="ref-section">
            <h4>Upload Excel File</h4>
            <input type="file" accept=".xlsx,.xls,.csv" onChange={ (e) => setBulkFile(e.target.files[0]) } />
            <button className="btn success" onClick={ handleBulkUpload }>Upload</button>
            { bulkMessage && <p className="msg">{ bulkMessage }</p> }
            <p className="hint">Columns: name | contactNumber</p>
          </div>
        ) }
        { activeTab === 'single' && (
          <form onSubmit={ handleSubmit } className="ref-form">
            <div className="input-group">
              <label>Name</label>
              <input name="name" value={ form.name } onChange={ handleChange } placeholder="Enter name" />
            </div>
            <div className="input-group">
              <label>Contact Number</label>
              <input name="contactNumber" value={ form.contactNumber } onChange={ handleChange } placeholder="10 digit number" />
              { errors.contactNumber && <span className="error">{ errors.contactNumber }</span> }
            </div>
            <button type="submit" className="btn primary">Submit</button>
            { message && <p className="msg">{ message }</p> }
          </form>
        ) }
      </div>
      <ToastContainer />
    </div>
  );
};
export default AddReferralPartner;


// import React, { useState } from 'react';
// import axios from 'axios';
// import { toast, ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import './AddReferralPartner.css';

// const AddReferralPartner = () => {
//   const [form, setForm] = useState({ name: '', contactNumber: '' });
//   const [errors, setErrors] = useState({});
//   const [message, setMessage] = useState('');
//   const [activeTab, setActiveTab] = useState('single');

//   const [bulkFile, setBulkFile] = useState(null);
//   const [bulkMessage, setBulkMessage] = useState('');

//   const BASE_URL = process.env.REACT_APP_BASE_URL;

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//     setErrors({ ...errors, [e.target.name]: '' });
//   };

//   // ============ SINGLE SUBMIT ============
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setErrors({});
//     setMessage('');

//     const newErrors = {};
//     if (!form.contactNumber.match(/^\d{10}$/)) {
//       newErrors.contactNumber = 'Contact number must be 10 digits';
//     }

//     if (Object.keys(newErrors).length > 0) {
//       setErrors(newErrors);
//       toast.error('Fix errors first');
//       return;
//     }

//     try {
//       const token = localStorage.getItem('jwt');

//       const res = await axios.post(
//         `${BASE_URL}/api/admin/referral-partners`,
//         form,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             'Content-Type': 'application/json'
//           }
//         }
//       );

//       setMessage(res.data.message);
//       setForm({ name: '', contactNumber: '' });
//       toast.success('Saved successfully');
//     } catch (err) {
//       toast.error(err.response?.data?.message || 'Error occurred');
//     }
//   };

//   // ============ BULK ============
//   const handleBulkUpload = async () => {
//     if (!bulkFile) return toast.error('Select file first');

//     try {
//       const token = localStorage.getItem('jwt');

//       const formData = new FormData();
//       formData.append('file', bulkFile);

//       const res = await axios.post(
//         `${BASE_URL}/api/admin/referral/bulk`,
//         formData,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             'Content-Type': 'multipart/form-data'
//           }
//         }
//       );

//       setBulkMessage(res.data.message);
//       setBulkFile(null);
//       toast.success('Bulk upload done');
//     } catch (err) {
//       toast.error('Bulk upload failed');
//     }
//   };

//   return (
//     <div className="ref-container">

//       <div className="ref-card">

//         <h2 className="ref-title">Referral Partner</h2>

//         {/* Tabs */}
//         <div className="ref-tabs">
//           <button
//             className={activeTab === 'single' ? 'active' : ''}
//             onClick={() => setActiveTab('single')}
//           >
//             Single Add
//           </button>

//           <button
//             className={activeTab === 'bulk' ? 'active' : ''}
//             onClick={() => setActiveTab('bulk')}
//           >
//             Bulk Upload
//           </button>
//         </div>

//         {/* ============ BULK ============ */}
//         {activeTab === 'bulk' && (
//           <div className="ref-section">
//             <h4>Upload Excel File</h4>

//             <input
//               type="file"
//               accept=".xlsx,.xls,.csv"
//               onChange={(e) => setBulkFile(e.target.files[0])}
//             />

//             <button className="btn success" onClick={handleBulkUpload}>
//               Upload
//             </button>

//             {bulkMessage && <p className="msg">{bulkMessage}</p>}

//             <p className="hint">Columns: name | contactNumber</p>
//           </div>
//         )}

//         {/* ============ SINGLE ============ */}
//         {activeTab === 'single' && (
//           <form onSubmit={handleSubmit} className="ref-form">

//             <div className="input-group">
//               <label>Name</label>
//               <input
//                 name="name"
//                 value={form.name}
//                 onChange={handleChange}
//                 placeholder="Enter name"
//               />
//             </div>

//             <div className="input-group">
//               <label>Contact Number</label>
//               <input
//                 name="contactNumber"
//                 value={form.contactNumber}
//                 onChange={handleChange}
//                 placeholder="10 digit number"
//               />
//               {errors.contactNumber && (
//                 <span className="error">{errors.contactNumber}</span>
//               )}
//             </div>

//             <button type="submit" className="btn primary">
//               Submit
//             </button>

//             {message && <p className="msg">{message}</p>}
//           </form>
//         )}

//       </div>

//       <ToastContainer />
//     </div>
//   );
// };

// export default AddReferralPartner;