// // ViewReferralPartner.jsx
// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import './ViewReferralPartner.css'; // ✅ Import external CSS

// const ViewReferralPartner = () => {
//   const [partners, setPartners] = useState([]);
//   const [error, setError] = useState('');
//    const BASE_URL = process.env.REACT_APP_BASE_URL;
//   useEffect(() => {
//     const fetchPartners = async () => {
//       try {
//         const token = localStorage.getItem('jwt');
//        const res = await axios.get(`${BASE_URL}/api/admin/referral-partners`, {
//   headers: { Authorization: `Bearer ${token}` }
// });
//         setPartners(res.data.partners);
//       } catch (err) {
//         console.error('Error fetching referral partners:', err);
//         setError('Failed to load referral partners.');
//       }
//     };

//     fetchPartners();
//   }, []);

//   return (
//     <div className="referral-container">
//       <h2 className="referral-title">Referral Partners</h2>

//       {error && <p className="referral-error">{error}</p>}

//       {partners.length === 0 ? (
//         <p className="referral-message">No referral partners found.</p>
//       ) : (
//         <div className="table-wrapper">
//           <table className="referral-table">
//             <thead>
//               <tr>
//                 <th>#</th>
//                 <th>Name</th>
//                 <th>Contact Number</th>
//               </tr>
//             </thead>
//             <tbody>
//               {partners.map((partner, index) => (
//                 <tr key={partner._id}>
//                   <td>{index + 1}</td>
//                   <td>{partner.name}</td>
//                   <td>{partner.contactNumber}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ViewReferralPartner;

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './ViewReferralPartner.css';

const ViewReferralPartner = () => {
  const [partners, setPartners] = useState([]);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const BASE_URL = process.env.REACT_APP_BASE_URL;

  useEffect(() => {
    const fetchPartners = async () => {
      try {
        const token = localStorage.getItem('jwt');
        const res = await axios.get(`${BASE_URL}/api/admin/referral-partners`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setPartners(res.data.partners);
      } catch (err) {
        console.error('Error fetching referral partners:', err);
        setError('Failed to load referral partners.');
      }
    };
    fetchPartners();
  }, []);

  // Search — name + contact, case-insensitive, no API change
  const q = search.trim().toLowerCase();
  const filtered = q
    ? partners.filter((p) =>
      (p.name || '').toLowerCase().includes(q) ||
      String(p.contactNumber || '').toLowerCase().includes(q)
    )
    : partners;

  return (
    <div className="referral-container">
      <h2 className="referral-title" data-count={ partners.length }>Referral Partners</h2>

      { error && <p className="referral-error">{ error }</p> }

      {/* Search bar — NEW, same green + amber */ }
      <div className="referral-searchbar">
        <input
          type="text"
          value={ search }
          onChange={ (e) => setSearch(e.target.value) }
          placeholder="Search by name or contact number..."
          className="referral-search-input"
        />
        { search && (
          <button type="button" className="referral-search-clear" onClick={ () => setSearch('') } title="Clear search">×</button>
        ) }
        <span className="referral-search-count">
          <strong>{ filtered.length }</strong> of { partners.length }
        </span>
      </div>

      { partners.length === 0 ? (
        <p className="referral-message">No referral partners found.</p>
      ) : filtered.length === 0 ? (
        <div className="table-wrapper">
          <table className="referral-table">
            <thead><tr><th>#</th><th>Name</th><th>Contact Number</th></tr></thead>
            <tbody><tr className="referral-no-result"><td colSpan="3">No results for “{ search }”. Try another name or number.</td></tr></tbody>
          </table>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="referral-table">
            <thead>
              <tr><th>#</th><th>Name</th><th>Contact Number</th></tr>
            </thead>
            <tbody>
              { filtered.map((partner, index) => (
                <tr key={ partner._id }>
                  <td>{ index + 1 }</td>
                  <td>{ partner.name }</td>
                  <td>{ partner.contactNumber }</td>
                </tr>
              )) }
            </tbody>
          </table>
        </div>
      ) }
    </div>
  );
};
export default ViewReferralPartner;
