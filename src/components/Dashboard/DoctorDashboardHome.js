

// import React, {
//   useEffect,
//   useRef,
//   useState
// } from "react";

// import axios from "axios";

// import {
//   Container,
//   Typography,
//   Accordion,
//   AccordionSummary,
//   AccordionDetails,
//   Paper,
//   Stack,
//   Button,
//   Grid,
//   Card,
//   CardContent,
//   Chip
// } from "@mui/material";

// import ExpandMoreIcon
// from "@mui/icons-material/ExpandMore";

// import { useNavigate }
// from "react-router-dom";

// import {
//   toast,
//   ToastContainer
// } from "react-toastify";

// import "react-toastify/dist/ReactToastify.css";

// import socket from "../../context/socket";


// const DoctorDashboardHome = () => {

//   const [assignedVisits,
//   setAssignedVisits] = useState([]);

//   const [appointments,
//   setAppointments] = useState([]);

//   const [doctor,
//   setDoctor] = useState(null);

//   const navigate = useNavigate();

//   const BASE_URL =
//     process.env.REACT_APP_BASE_URL;

//   const doctorRef =
//     useRef(null);

//   const tokenRef =
//     useRef(null);


//   // =========================
//   // LOAD USER
//   // =========================

//   useEffect(() => {

//     const storedUser =
//       JSON.parse(
//         localStorage.getItem("user")
//       );

//     const token =
//       localStorage.getItem("jwt");

//     if (storedUser && token) {

//       setDoctor(storedUser);

//       doctorRef.current =
//         storedUser;

//       tokenRef.current =
//         token;
//     }

//   }, []);



//   // =========================
//   // FETCH VISITS
//   // =========================

//   const fetchVisits =
//   async () => {

//     try {

//       const token =
//         tokenRef.current;

//       const doctorId =
//         doctorRef.current?.id;

//       if (!doctorId || !token)
//         return;

//       const res =
//         await axios.get( `${BASE_URL}/api/doctor/visits/doctor/${doctorId}`,

//           {
//             headers: {
//               Authorization:
//                 `Bearer ${token}`
//             }
//           }
//         );

//       setAssignedVisits(
//         res.data.visits || []
//       );

//     } catch (err) {

//       console.log(err);
//     }
//   };



//   // =========================
//   // FETCH APPOINTMENTS
//   // =========================

//   const fetchAppointments =
//   async () => {

//     try {

//       const token =
//         tokenRef.current;

//       const doctorId =
//         doctorRef.current?.id;

//       if (!doctorId || !token)
//         return;

//       const res =
//         await axios.get(

//           `${BASE_URL}/api/appointments/doctor/${doctorId}`,

//           {
//             headers: {
//               Authorization:
//                 `Bearer ${token}`
//             }
//           }
//         );

//       setAppointments(
//         res.data.appointments || []
//       );

//     } catch (err) {

//       console.log(err);
//     }
//   };



//   // =========================
//   // SOCKET
//   // =========================

//   useEffect(() => {

//     if (!doctor) return;

//     const doctorId =
//       doctor.id;

//     socket.on(
//       "connect",
//       () => {

//         socket.emit(
//           "joinDoctorRoom",
//           doctorId
//         );
//       }
//     );

//     socket.on(
//       "newAssignedPatient",
//       async (data) => {

//         if (
//           data.doctorId === doctorId
//         ) {

//           await fetchVisits();

//           await fetchAppointments();

//           toast.success(
//             `🩺 New patient: ${data.patientName}`
//           );
//         }
//       }
//     );

//     fetchVisits();

//     fetchAppointments();

//     return () => {

//       socket.off(
//         "newAssignedPatient"
//       );

//       socket.off("connect");
//     };

//   }, [doctor]);

// const updateAppointmentStatus =
// async (appointmentId, status) => {

//   try {

//     const token =
//       tokenRef.current;

//     await axios.put(

//       `${BASE_URL}/api/appointments/status/${appointmentId}`,

//       { status },

//       {
//         headers: {
//           Authorization:
//             `Bearer ${token}`
//         }
//       }
//     );

//     toast.success(
//       `Appointment ${status}`
//     );

//     fetchAppointments();

//     fetchVisits();

//   } catch (err) {

//     console.log(err);

//     toast.error(
//       "Status update failed"
//     );
//   }
// };

//   // =========================
//   // FILTERS
//   // =========================

//   const waitingVisits =
//     assignedVisits.filter(
//       (visit) =>
//         visit.status === "Waiting"
//     );

//   const pendingQueue =
//     appointments.filter(
//       (a) =>
//         a.status !== "Completed"
//     );



//   return (

//     <Container
//       maxWidth="lg"
//       sx={{ mt: 4 }}
//     >

//       {/* HEADER */}

//       <Typography
//         variant="h4"
//         gutterBottom
//         sx={{
//           fontWeight: "bold",
//           mb: 4
//         }}
//       >
//         Welcome Dr. {doctor?.name}
//       </Typography>



//       {/* DASHBOARD CARDS */}

//       {/* <Grid
//         container
//         spacing={3}
//         sx={{ mb: 5 }}
//       > */}

//         {/* TOTAL APPOINTMENTS */}

//         {/* <Grid
//           item
//           xs={12}
//           md={6}
//         >

//           <Card
//             sx={{
//               borderRadius: 3,
//               boxShadow: 3
//             }}
//           >

//             <CardContent>

//               <Typography
//                 variant="h6"
//               >
//                 Today's Appointments
//               </Typography>

//               <Typography
//                 variant="h3"
//                 color="primary"
//                 sx={{
//                   fontWeight: "bold",
//                   mt: 2
//                 }}
//               >
//                 {appointments.length}
//               </Typography>

//             </CardContent>

//           </Card>

//         </Grid> */}



//         {/* LIVE QUEUE */}

//         {/* <Grid
//           item
//           xs={12}
//           md={6}
//         >

//           <Card
//             sx={{
//               borderRadius: 3,
//               boxShadow: 3
//             }}
//           >

//             <CardContent>

//               <Typography
//                 variant="h6"
//               >
//                 Live Queue
//               </Typography>

//               <Typography
//                 variant="h3"
//                 color="secondary"
//                 sx={{
//                   fontWeight: "bold",
//                   mt: 2
//                 }}
//               >
//                 {pendingQueue.length}
//               </Typography>

//             </CardContent>

//           </Card>

//         </Grid> */}

//       {/* </Grid> */}
       

//        {/* TODAY APPOINTMENTS LIST */}

// <Typography
//   variant="h5"
//   gutterBottom
//   sx={{
//     fontWeight: "bold",
//     mb: 3,
//     mt: 4
//   }}
// >
//   Today's Appointments
// </Typography>

// {
//   appointments.length === 0 ? (

//     <Typography>
//       No appointments today.
//     </Typography>

//   ) : (

//     appointments.map((appointment, index) => (

//       <Accordion
//         key={appointment._id}
//         sx={{
//           mb: 2,
//           borderRadius: 3
//         }}
//       >

//         <AccordionSummary
//           expandIcon={<ExpandMoreIcon />}
//         >

//           <Stack
//             direction="row"
//             spacing={2}
//             alignItems="center"
//           >

//             <Typography
//               sx={{
//                 fontWeight: "bold"
//               }}
//             >
//               Token #{appointment.tokenNumber}
//               {" - "}
//               {appointment.patientId?.fullName}
//             </Typography>

//             <Chip
//               label={appointment.status}
//               color={
//                 appointment.status === "Confirmed"
//                 ? "success"
//                 : appointment.status === "Rejected"
//                 ? "error"
//                 : appointment.status === "Completed"
//                 ? "primary"
//                 : "warning"
//               }
//             />

//           </Stack>

//         </AccordionSummary>

//         <AccordionDetails>

//           <Paper
//             elevation={2}
//             sx={{
//               p: 3,
//               borderRadius: 3
//             }}
//           >

//             <Typography>
//               <strong>Patient:</strong>
//               {" "}
//               {appointment.patientId?.fullName}
//             </Typography>

//             <Typography>
//               <strong>Slot:</strong>
//               {" "}
//               {appointment.slotTime}
//             </Typography>

//             <Typography>
//               <strong>Status:</strong>
//               {" "}
//               {appointment.status}
//             </Typography>

//             <Stack
//               direction="row"
//               spacing={2}
//               sx={{ mt: 3 }}
//               flexWrap="wrap"
//             >

//               {/* CONFIRM */}

//               {
//                 appointment.status === "Pending" && (

//                   <Button
//                     variant="contained"
//                     color="success"
//                     onClick={() =>
//                       updateAppointmentStatus(
//                         appointment._id,
//                         "Confirmed"
//                       )
//                     }
//                   >
//                     Confirm
//                   </Button>

//                 )
//               }

//               {/* REJECT */}

//               {
//                 appointment.status !== "Rejected" &&
//                 appointment.status !== "Completed" && (

//                   <Button
//                     variant="outlined"
//                     color="error"
//                     onClick={() =>
//                       updateAppointmentStatus(
//                         appointment._id,
//                         "Rejected"
//                       )
//                     }
//                   >
//                     Reject
//                   </Button>

//                 )
//               }

//               {/* COMPLETE */}

//               {
//                 appointment.status === "Confirmed" && (

//                   <Button
//                     variant="contained"
//                     color="primary"
//                     onClick={() =>
//                       updateAppointmentStatus(
//                         appointment._id,
//                         "Completed"
//                       )
//                     }
//                   >
//                     Complete
//                   </Button>

//                 )
//               }

//               {/* START CONSULTATION */}

//               {
//                 appointment.status === "Confirmed" && (

//                   <Button
//                     variant="contained"
//                     color="secondary"
//                     onClick={() =>
//                       navigate(
//                         `/doctor-dashboard/ConsultationForm/${appointment.visitId}`
//                       )
//                     }
//                   >
//                     Start Consultation
//                   </Button>

//                 )
//               }

//             </Stack>

//           </Paper>

//         </AccordionDetails>

//       </Accordion>

//     ))
//   )
// }


//       {/* ASSIGNED PATIENTS */}

//       <Typography
//         variant="h5"
//         gutterBottom
//         sx={{
//           fontWeight: "bold",
//           mb: 3
//         }}
//       >
//         Assigned Patients
//       </Typography>



//       {
//         waitingVisits.length === 0
//         ? (

//           <Typography>
//             No assigned patients.
//           </Typography>

//         ) : (

//           waitingVisits.map(
//             (visit, index) => (

//               <Accordion
//                 key={visit._id}
//                 sx={{
//                   mb: 2,
//                   borderRadius: 3,
//                   overflow: "hidden"
//                 }}
//               >

//                 <AccordionSummary
//                   expandIcon={
//                     <ExpandMoreIcon />
//                   }
//                 >

//                   <Stack
//                     direction="row"
//                     spacing={2}
//                     alignItems="center"
//                   >

//                     <Typography
//                       sx={{
//                         fontWeight: "bold"
//                       }}
//                     >
//                       {index + 1}.
//                       {" "}
//                       {
//                         visit.patientDbId
//                           ?.fullName
//                       }
//                     </Typography>

//                     <Chip
//                       label={
//                         visit.status
//                       }
//                       color="warning"
//                     />

//                   </Stack>

//                 </AccordionSummary>



//                 <AccordionDetails>

//                   <Paper
//                     elevation={2}
//                     sx={{
//                       p: 3,
//                       borderRadius: 3
//                     }}
//                   >

//                     <Typography>
//                       <strong>
//                         Patient ID:
//                       </strong>
//                       {" "}
//                       {visit.patientId}
//                     </Typography>

//                     <Typography>
//                       <strong>
//                         Visit Type:
//                       </strong>
//                       {" "}
//                       {
//                         visit.visitType
//                       }
//                     </Typography>

//                     <Typography>
//                       <strong>
//                         Status:
//                       </strong>
//                       {" "}
//                       {
//                         visit.status
//                       }
//                     </Typography>



//                     <Stack
//                       direction="row"
//                       spacing={2}
//                       sx={{ mt: 3 }}
//                     >

//                       {/* START CONSULTATION */}

//                       <Button
//                         variant="contained"
//                         color="primary"
//                         onClick={() =>
//                           navigate(

//                             `/doctor-dashboard/ConsultationForm/${visit._id}`,

//                             {
//                               state: {
//                                 visit
//                               }
//                             }
//                           )
//                         }
//                       >
//                         Start Consultation
//                       </Button>



//                       {/* PREVIOUS CONSULTATIONS */}

//                       {
//                         visit.patientDbId?._id && (

//                           <Button
//                             variant="outlined"
//                             color="secondary"
//                             onClick={() =>
//                               navigate(

//                                 `/doctor-dashboard/PreviousConsultantPatient/${visit.patientDbId._id}`

//                               )
//                             }
//                           >
//                             Previous Consultations
//                           </Button>

//                         )
//                       }

//                     </Stack>

//                   </Paper>

//                 </AccordionDetails>

//               </Accordion>

//             )
//           )
//         )
//       }



//       <ToastContainer
//         position="top-right"
//         autoClose={3000}
//       />

//     </Container>
//   );
// };

// export default DoctorDashboardHome;


import React, {
  useEffect,
  useRef,
  useState
} from "react";

import axios from "axios";

import {
  Container,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Paper,
  Stack,
  Button,
  Grid,
  Card,
  CardContent,
  Chip
} from "@mui/material";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import GroupsIcon from "@mui/icons-material/Groups";
import HourglassTopIcon from "@mui/icons-material/HourglassTop";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

import { useNavigate } from "react-router-dom";

import {
  toast,
  ToastContainer
} from "react-toastify";

import "react-toastify/dist/ReactToastify.css";
import "./DoctorDashboardhome.css";

import socket from "../../context/socket";

const DoctorDashboardHome = () => {

  const [assignedVisits, setAssignedVisits] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [doctor, setDoctor] = useState(null);

  const navigate = useNavigate();

  const BASE_URL = process.env.REACT_APP_BASE_URL;

  const doctorRef = useRef(null);
  const tokenRef = useRef(null);

  // =========================
  // LOAD USER
  // =========================
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    const token = localStorage.getItem("jwt");
    if (storedUser && token) {
      setDoctor(storedUser);
      doctorRef.current = storedUser;
      tokenRef.current = token;
    }
  }, []);

  // =========================
  // FETCH VISITS
  // =========================
  const fetchVisits = async () => {
    try {
      const token = tokenRef.current;
      const doctorId = doctorRef.current?.id;
      if (!doctorId || !token) return;

      const res = await axios.get(
        `${BASE_URL}/api/doctor/visits/doctor/${doctorId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setAssignedVisits(res.data.visits || []);
    } catch (err) {
      console.log(err);
    }
  };

  // =========================
  // FETCH APPOINTMENTS
  // =========================
  const fetchAppointments = async () => {
    try {
      const token = tokenRef.current;
      const doctorId = doctorRef.current?.id;
      if (!doctorId || !token) return;

      const res = await axios.get(
        `${BASE_URL}/api/appointments/doctor/${doctorId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setAppointments(res.data.appointments || []);
    } catch (err) {
      console.log(err);
    }
  };

  // =========================
  // SOCKET
  // =========================
  useEffect(() => {
    if (!doctor) return;

    const doctorId = doctor.id;

    socket.on("connect", () => {
      socket.emit("joinDoctorRoom", doctorId);
    });

    socket.on("newAssignedPatient", async (data) => {
      if (data.doctorId === doctorId) {
        await fetchVisits();
        await fetchAppointments();
        toast.success(`🩺 New patient: ${data.patientName}`);
      }
    });

    fetchVisits();
    fetchAppointments();

    return () => {
      socket.off("newAssignedPatient");
      socket.off("connect");
    };
  }, [doctor]);

  const updateAppointmentStatus = async (appointmentId, status) => {
    try {
      const token = tokenRef.current;
      await axios.put(
        `${BASE_URL}/api/appointments/status/${appointmentId}`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success(`Appointment ${status}`);
      fetchAppointments();
      fetchVisits();
    } catch (err) {
      console.log(err);
      toast.error("Status update failed");
    }
  };

  // =========================
  // FILTERS
  // =========================
  const waitingVisits = assignedVisits.filter(
    (visit) => visit.status === "Waiting"
  );

  const pendingQueue = appointments.filter(
    (a) => a.status !== "Completed"
  );

  const completedCount = appointments.filter(
    (a) => a.status === "Completed"
  ).length;

  // Chip class helper - GREEN + AMBER ONLY
  const getChipClass = (status) => {
    if (status === "Confirmed") return "doctor-chip chip-confirmed";
    if (status === "Pending") return "doctor-chip chip-pending";
    if (status === "Waiting") return "doctor-chip chip-waiting";
    if (status === "Completed") return "doctor-chip chip-completed";
    return "doctor-chip chip-rejected";
  };

  return (
    <div className="doctor-dashboard-page">
      <Container maxWidth="lg">

        {/* ================= HEADER : #064E3B + AMBER BOTTOM BORDER ================= */}
        <div className="doctor-dashboard-header">
          <div className="doctor-dashboard-header-icon">
            <LocalHospitalIcon />
          </div>
          <div className="doctor-dashboard-header-text">
            <Typography variant="h4" className="doctor-dashboard-header-title">
              Welcome Dr. {doctor?.name}
            </Typography>
            <p>Today&apos;s Appointments &nbsp;•&nbsp; Live Queue &nbsp;•&nbsp; Assigned Patients</p>
          </div>
        </div>

        {/* ================= DASHBOARD CARDS ================= */}
        <Grid container spacing={3} className="doctor-stats-grid">

          {/* TODAY'S APPOINTMENTS */}
          <Grid item xs={12} sm={6} md={3}>
            <Card className="doctor-stat-card">
              <CardContent>
                <Typography className="doctor-stat-label">
                  <span className="stat-dot" /> <EventAvailableIcon fontSize="small" /> Today&apos;s Appointments
                </Typography>
                <Typography className="doctor-stat-value">{appointments.length}</Typography>
                <Typography className="doctor-stat-sub">Total scheduled today</Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* LIVE QUEUE */}
          <Grid item xs={12} sm={6} md={3}>
            <Card className="doctor-stat-card">
              <CardContent>
                <Typography className="doctor-stat-label">
                  <span className="stat-dot" /> <GroupsIcon fontSize="small" /> Live Queue
                </Typography>
                <Typography className="doctor-stat-value">{pendingQueue.length}</Typography>
                <Typography className="doctor-stat-sub">Waiting to be seen</Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* WAITING PATIENTS */}
          <Grid item xs={12} sm={6} md={3}>
            <Card className="doctor-stat-card">
              <CardContent>
                <Typography className="doctor-stat-label">
                  <span className="stat-dot" /> <HourglassTopIcon fontSize="small" /> Waiting Patients
                </Typography>
                <Typography className="doctor-stat-value">{waitingVisits.length}</Typography>
                <Typography className="doctor-stat-sub">Assigned &amp; waiting</Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* COMPLETED */}
          <Grid item xs={12} sm={6} md={3}>
            <Card className="doctor-stat-card">
              <CardContent>
                <Typography className="doctor-stat-label">
                  <span className="stat-dot" /> <CheckCircleIcon fontSize="small" /> Completed
                </Typography>
                <Typography className="doctor-stat-value">{completedCount}</Typography>
                <Typography className="doctor-stat-sub">Consultations done</Typography>
              </CardContent>
            </Card>
          </Grid>

        </Grid>

        {/* ================= TODAY APPOINTMENTS LIST ================= */}
        <Typography variant="h5" className="doctor-section-title">
          Today&apos;s Appointments <span className="doctor-section-count">{appointments.length}</span>
        </Typography>

        {appointments.length === 0 ? (
          <Typography className="doctor-empty">No appointments today.</Typography>
        ) : (
          appointments.map((appointment) => (
            <Accordion key={appointment._id} className="doctor-accordion">
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap">
                  <Typography className="doctor-accordion-title">
                    Token #{appointment.tokenNumber} - {appointment.patientId?.fullName}
                  </Typography>
                  <Chip label={appointment.status} className={getChipClass(appointment.status)} />
                  <Typography className="doctor-accordion-sub">{appointment.slotTime}</Typography>
                </Stack>
              </AccordionSummary>

              <AccordionDetails>
                <Paper className="doctor-details-paper">
                  <Typography className="doctor-detail-row"><strong>Patient:</strong> {appointment.patientId?.fullName}</Typography>
                  <Typography className="doctor-detail-row"><strong>Slot:</strong> {appointment.slotTime}</Typography>
                  <Typography className="doctor-detail-row"><strong>Status:</strong> {appointment.status}</Typography>

                  <Stack className="doctor-btn-row">
                    {appointment.status === "Pending" && (
                      <Button
                        className="doctor-btn-success"
                        variant="contained"
                        onClick={() => updateAppointmentStatus(appointment._id, "Confirmed")}
                      >
                        Confirm
                      </Button>
                    )}

                    {appointment.status !== "Rejected" && appointment.status !== "Completed" && (
                      <Button
                        className="doctor-btn-reject"
                        variant="outlined"
                        onClick={() => updateAppointmentStatus(appointment._id, "Rejected")}
                      >
                        Reject
                      </Button>
                    )}

                    {appointment.status === "Confirmed" && (
                      <Button
                        className="doctor-btn-primary"
                        variant="contained"
                        onClick={() => updateAppointmentStatus(appointment._id, "Completed")}
                      >
                        Complete
                      </Button>
                    )}

                    {appointment.status === "Confirmed" && (
                      <Button
                        className="doctor-btn-amber"
                        variant="contained"
                        onClick={() => navigate(`/doctor-dashboard/ConsultationForm/${appointment.visitId}`)}
                      >
                        Start Consultation
                      </Button>
                    )}
                  </Stack>
                </Paper>
              </AccordionDetails>
            </Accordion>
          ))
        )}

        {/* ================= ASSIGNED PATIENTS ================= */}
        <Typography variant="h5" className="doctor-section-title">
          Assigned Patients <span className="doctor-section-count">{waitingVisits.length}</span>
        </Typography>

        {waitingVisits.length === 0 ? (
          <Typography className="doctor-empty">No assigned patients.</Typography>
        ) : (
          waitingVisits.map((visit, index) => (
            <Accordion key={visit._id} className="doctor-accordion">
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap">
                  <Typography className="doctor-accordion-title">
                    {index + 1}. {visit.patientDbId?.fullName}
                  </Typography>
                  <Chip label={visit.status} className={getChipClass(visit.status)} />
                  <Typography className="doctor-accordion-sub">{visit.visitType}</Typography>
                </Stack>
              </AccordionSummary>

              <AccordionDetails>
                <Paper className="doctor-details-paper">
                  <Typography className="doctor-detail-row"><strong>Patient ID:</strong> {visit.patientId}</Typography>
                  <Typography className="doctor-detail-row"><strong>Visit Type:</strong> {visit.visitType}</Typography>
                  <Typography className="doctor-detail-row"><strong>Status:</strong> {visit.status}</Typography>

                  <Stack className="doctor-btn-row">
                    <Button
                      className="doctor-btn-primary"
                      variant="contained"
                      onClick={() =>
                        navigate(`/doctor-dashboard/ConsultationForm/${visit._id}`, { state: { visit } })
                      }
                    >
                      Start Consultation
                    </Button>

                    {visit.patientDbId?._id && (
                      <Button
                        className="doctor-btn-outline"
                        variant="outlined"
                        onClick={() =>
                          navigate(`/doctor-dashboard/PreviousConsultantPatient/${visit.patientDbId._id}`)
                        }
                      >
                        Previous Consultations
                      </Button>
                    )}
                  </Stack>
                </Paper>
              </AccordionDetails>
            </Accordion>
          ))
        )}

        <ToastContainer position="top-right" autoClose={3000} />
      </Container>
    </div>
  );
};

export default DoctorDashboardHome;
