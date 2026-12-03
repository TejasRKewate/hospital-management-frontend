// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const VisitRoomCategory = () => {
//   const [Rooms, setRooms] = useState([]);
//   const [error, setError] = useState("");
//    const BASE_URL = process.env.REACT_APP_BASE_URL;
//   useEffect(() => {
//     const fetchRooms = async () => {
//       try {
//         const token = localStorage.getItem("jwt");
//        const res = await axios.get(`${BASE_URL}/api/admin/room-categories`, {
//   headers: {
//     Authorization: `Bearer ${token}`,
//   },
// });

//    setRooms(res.data.roomCategories || []);

//       } catch (err) {
//         console.error("Failed to fetch rooms:", err);
//         setError("Failed to load data.");
//       }
//     };

//     fetchRooms();
//   }, []);

//   return (
//     <div style={{ padding: '20px' }}>
//       <h2>All Room Categories</h2>

//       {error && <p style={{ color: "red" }}>{error}</p>}

//       {Rooms.length > 0 ? (
//         <table style={{ borderCollapse: 'collapse', width: '100%', marginTop: '20px' }}>
//           <thead>
//             <tr>
//               <th style={thStyle}>#</th>
//               <th style={thStyle}>Name</th>
//               <th style={thStyle}>Description</th>
//             </tr>
//           </thead>
//           <tbody>
//             {Rooms.map((room, index) => (
//               <tr key={room._id}>
//                 <td style={tdStyle}>{index + 1}</td>
//                 <td style={tdStyle}>{room.name}</td>
//                 <td style={tdStyle}>{room.description}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       ) : (
//         <p>No rooms found.</p>
//       )}
//     </div>
//   );
// };

// // Table styles
// const thStyle = {
//   border: "1px solid #ddd",
//   padding: "8px",
//   backgroundColor: "#f2f2f2",
//   fontWeight: "bold",
//   textAlign: "left",
// };

// const tdStyle = {
//   border: "1px solid #ddd",
//   padding: "8px",
//    backgroundColor: "#f2f2f2",
// };




// export default VisitRoomCategory;



import React, { useEffect, useState } from "react";
import axios from "axios";
import "./VisitRoomCategory.css";

const VisitRoomCategory = () => {
  const [Rooms, setRooms] = useState([]);
  const [error, setError] = useState("");
  const BASE_URL = process.env.REACT_APP_BASE_URL;

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const token = localStorage.getItem("jwt");
        const res = await axios.get(`${BASE_URL}/api/admin/room-categories`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setRooms(res.data.roomCategories || []);
      } catch (err) {
        console.error("Failed to fetch rooms:", err);
        setError("Failed to load data.");
      }
    };
    fetchRooms();
  }, []);

  return (
    <div className="visit-room-page">
      <div className="visit-room-card">
        {/* Header — same as Labour Room List in screenshot */ }
        <div className="visit-room-header">
          <span className="visit-room-header-icon">🛏️</span>
          <h2>Room Categories</h2>
          <span className="visit-room-count">{ Rooms.length }</span>
        </div>

        <div className="visit-room-body">
          { error && <p className="visit-room-error">{ error }</p> }

          <div className="visit-room-table-wrap">
            { Rooms.length > 0 ? (
              <table className="visit-room-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  { Rooms.map((room, index) => (
                    <tr key={ room._id }>
                      <td>{ index + 1 }</td>
                      <td>{ room.name }</td>
                      <td>{ room.description }</td>
                    </tr>
                  )) }
                </tbody>
              </table>
            ) : (
              <p className="visit-room-empty">No Room Categories Found</p>
            ) }
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisitRoomCategory;
