// import React, {
//   useEffect,
//   useState
// } from "react";

// import axios from "axios";

// import {
//   Box,
//   Typography,
//   Table,
//   TableHead,
//   TableRow,
//   TableCell,
//   TableBody,
//   Paper,
//   Button,
//   Chip
// } from "@mui/material";

// import { toast } from "react-toastify";

// const DoctorRadiologyReview = () => {

//   const [reports,setReports] =
//     useState([]);

//   const BASE_URL =
//     process.env.REACT_APP_BASE_URL;

//   const user =
//     JSON.parse(
//       localStorage.getItem("user")
//     ) || {};

//   useEffect(()=>{

//     fetchReports();

//   },[]);

//   const fetchReports =
//     async()=>{

//       try{

//         const token =
//           localStorage.getItem("jwt");

//         const res =
//           await axios.get(
//             `${BASE_URL}/api/doctor/doctor/radiology-review/${user.doctorId}`,
//             {
//               headers:{
//                 Authorization:
//                 `Bearer ${token}`
//               }
//             }
//           );

//         setReports(res.data);

//       }
//       catch(err){

//         console.log(err);

//         toast.error(
//           "Failed to load reports"
//         );

//       }

//     };

//   const handleAdmit =
//     async(orderId)=>{

//       try{

//         const token =
//           localStorage.getItem("jwt");

//         await axios.put(
//           `${BASE_URL}/api/doctor/radiology/admit-after-review/${orderId}`,
//           {},
//           {
//             headers:{
//               Authorization:
//               `Bearer ${token}`
//             }
//           }
//         );

//         toast.success(
//           "Patient sent for IPD Admission"
//         );

//         fetchReports();

//       }
//       catch(err){

//         console.log(err);

//         toast.error(
//           "Admission failed"
//         );

//       }

//     };

//   return (

//     <Box>

//       <Typography
//         variant="h4"
//         fontWeight="bold"
//         mb={3}
//       >
//         Radiology Reports Review
//       </Typography>

//       <Paper>

//         <Table>

//           <TableHead>

//             <TableRow>

//               <TableCell>
//                 Patient
//               </TableCell>

//               <TableCell>
//                 Test
//               </TableCell>

//               <TableCell>
//                 Report
//               </TableCell>

//               <TableCell>
//                 Date
//               </TableCell>

//               <TableCell>
//                 Status
//               </TableCell>

//               <TableCell>
//                 Action
//               </TableCell>

//             </TableRow>

//           </TableHead>

//           <TableBody>

//             {
//               reports.map((report)=>(

//                 <TableRow
//                   key={report._id}
//                 >

//                   <TableCell>
//                     {
//                       report.patientId
//                         ?.fullName
//                     }
//                   </TableCell>

//                   <TableCell>
//                     {
//                       report.testType
//                     }
//                   </TableCell>

//                   <TableCell>

//                     <Box
//                       sx={{
//                         maxWidth:"350px"
//                       }}
//                     >
//                       {
//                         report.reportText
//                       }
//                     </Box>

//                   </TableCell>

//                   <TableCell>

//                     {
//                       report.reportDate
//                       ?
//                       new Date(
//                         report.reportDate
//                       ).toLocaleDateString()
//                       :
//                       "-"
//                     }

//                   </TableCell>

//                   <TableCell>

//                     <Chip
//                       label={
//                         report.status
//                       }
//                       color="success"
//                     />

//                   </TableCell>

//                   <TableCell>

//                     <Button
//                       variant="contained"
//                       color="error"
//                       onClick={()=>
//                         handleAdmit(
//                           report._id
//                         )
//                       }
//                     >
//                       Admit To IPD
//                     </Button>

//                   </TableCell>

//                 </TableRow>

//               ))
//             }

//           </TableBody>

//         </Table>

//       </Paper>

//     </Box>

//   );

// };

// export default DoctorRadiologyReview;

import React, {
  useEffect,
  useState
} from "react";

import axios from "axios";

import {
  Box,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  Button,
  Chip,
  Container
} from "@mui/material";

import ScienceIcon from "@mui/icons-material/Science";

import { toast } from "react-toastify";
import "./DoctorRadiologyReview.css";

const DoctorRadiologyReview = () => {

  const [reports, setReports] = useState([]);

  const BASE_URL = process.env.REACT_APP_BASE_URL;

  const user = JSON.parse(localStorage.getItem("user")) || {};

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const token = localStorage.getItem("jwt");
      const res = await axios.get(
        `${BASE_URL}/api/doctor/doctor/radiology-review/${user.doctorId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setReports(res.data);
    } catch (err) {
      console.log(err);
      toast.error("Failed to load reports");
    }
  };

  const handleAdmit = async (orderId) => {
    try {
      const token = localStorage.getItem("jwt");
      await axios.put(
        `${BASE_URL}/api/doctor/radiology/admit-after-review/${orderId}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("Patient sent for IPD Admission");
      fetchReports();
    } catch (err) {
      console.log(err);
      toast.error("Admission failed");
    }
  };

  const getChipClass = (status) => {
    const s = (status || "").toLowerCase();
    if (s.includes("pend") || s.includes("wait")) return "radiology-chip chip-pending";
    if (s.includes("review") || s.includes("complete")) return "radiology-chip chip-reviewed";
    return "radiology-chip chip-reported";
  };

  return (
    <div className="radiology-review-page">
      <Container maxWidth="lg">

        {/* HEADER : #064E3B + AMBER BOTTOM BORDER */}
        <div className="radiology-review-header">
          <div className="radiology-review-header-icon">
            <ScienceIcon />
          </div>
          <div className="radiology-review-header-text">
            <Typography variant="h4" className="radiology-review-header-title">
              Radiology Reports Review
            </Typography>
            <p>Total Reports: {reports.length} &nbsp;•&nbsp; Review &amp; Admit to IPD</p>
          </div>
        </div>

        <Paper className="radiology-table-paper">
          <Table className="radiology-table">
            <TableHead>
              <TableRow>
                <TableCell>Patient</TableCell>
                <TableCell>Test</TableCell>
                <TableCell>Report</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Action</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {reports.length === 0 ? (
                <TableRow className="radiology-empty-row">
                  <TableCell colSpan={6}>No radiology reports found.</TableCell>
                </TableRow>
              ) : (
                reports.map((report) => (
                  <TableRow key={report._id}>
                    <TableCell>
                      <span className="radiology-patient-name">{report.patientId?.fullName}</span>
                    </TableCell>

                    <TableCell>
                      <span className="radiology-test-pill">{report.testType}</span>
                    </TableCell>

                    <TableCell>
                      <Box className="radiology-report-text">{report.reportText}</Box>
                    </TableCell>

                    <TableCell>
                      <span className="radiology-date">
                        {report.reportDate ? new Date(report.reportDate).toLocaleDateString() : "-"}
                      </span>
                    </TableCell>

                    <TableCell>
                      <Chip label={report.status} className={getChipClass(report.status)} />
                    </TableCell>

                    <TableCell>
                      <Button
                        variant="contained"
                        className="radiology-btn-amber"
                        onClick={() => handleAdmit(report._id)}
                      >
                        Admit To IPD
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </Paper>

      </Container>
    </div>
  );
};

export default DoctorRadiologyReview;
