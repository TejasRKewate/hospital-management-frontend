// import React, { useState, useEffect } from "react";
// import "./AdminHome.css";
// import bgImage from "../../assets/admin.jpeg";
// import axios from 'axios'

// const AdminHome = () => {
//   const [doctors, setDoctores] = useState([])
//   const [staff, setStaffs] = useState([])
//   const [department, setDepartments] = useState([])
//   const [patientsAdmitted, setpatientsAdmitted] = useState([])

//   const URL = process.env.REACT_APP_BASE_URL
//   useEffect(() => {
//     getDepartments()
//   }, [])

//   const getDepartments = async () => {
//     try {
//       const response = await axios.get(`${URL}/api/doctor/all-doctors`)
//       console.log(response, "all doctors")
//     } catch (error) {
//       console.log(error)
//     }
//   }
//   return (
//     <div
//       className="admin-home"
//       style={ {
//         backgroundImage: `url(${bgImage})`,
//       } }
//     >
//       <div className="admin-overlay"></div>

//       <div className="dashboard-content">

//         {/* Header */ }
//         <div className="dashboard-header">

//           <div>
//             <h1 className="dashboard-title">
//               Welcome, Admin
//             </h1>

//             <p className="dashboard-subtitle">
//               Hospital Management Overview
//             </p>
//           </div>

//           <div className="admin-profile">
//             <div className="admin-avatar">
//               A
//             </div>
//             <span>Admin</span>
//           </div>

//         </div>

//         {/* Banner */ }

//         <div className="analytics-banner">

//           <div className="banner-left">
//             <h2>Hospital Analytics</h2>

//             <p>
//               Manage patients, doctors,
//               billing and hospital
//               activities from one smart
//               dashboard.
//             </p>
//           </div>

//           <div className="banner-graphic">

//             <div className="circle big"></div>

//             <div className="circle mid"></div>

//             <div className="circle small"></div>

//           </div>

//         </div>

//         {/* Cards */ }

//         <div className="cards-container">

//           <div className="card">
//             <h3>👨‍⚕️ Doctors</h3>
//             <p>Total: <strong>18</strong></p>
//           </div>

//           <div className="card">
//             <h3>👩‍💼 Staff</h3>
//             <p>Active: <strong>25</strong></p>
//           </div>

//           <div className="card">
//             <h3>🏥 Departments</h3>
//             <p>Count: <strong>12</strong></p>
//           </div>

//           <div className="card">
//             <h3>📅 Appointments Today</h3>
//             <p><strong>34</strong> Scheduled</p>
//           </div>

//           <div className="card">
//             <h3>💰 Billing</h3>
//             <p>Today: <strong>₹48,000</strong></p>
//           </div>

//           <div className="card">
//             <h3>🧍 Patients Admitted</h3>
//             <p><strong>58</strong> Currently</p>
//           </div>

//           <div className="card">
//             <h3>🛏 Available Beds</h3>
//             <p><strong>22</strong> Free</p>
//           </div>

//           <div className="card">
//             <h3>🚑 Emergency Cases</h3>
//             <p><strong>6</strong> Today</p>
//           </div>

//           <div className="card">
//             <h3>💊 Medicine Stock</h3>
//             <p><strong>154</strong> Items</p>
//           </div>

//           <div className="card">
//             <h3>📈 Revenue</h3>
//             <p><strong>₹12.4L</strong></p>
//           </div>

//           <div className="card">
//             <h3>👶 Births</h3>
//             <p><strong>11</strong> This Week</p>
//           </div>

//           <div className="card">
//             <h3>⚰ Deaths</h3>
//             <p><strong>2</strong> Reported</p>
//           </div>

//         </div>

//       </div>
//     </div>
//   );
// };

// export default AdminHome;



import React, { useState, useEffect } from "react";
import "./AdminHome.css";
import axios from "axios";

import {
  PeopleAltRounded,
  MedicalServicesRounded,
  BusinessRounded,
  EventAvailableRounded,
  CurrencyRupeeRounded,
  LocalHospitalRounded,
  BedRounded,
  EmergencyRounded,
  MedicationRounded,
  TrendingUpRounded,
  ChildCareRounded,
  FavoriteRounded,
  ArrowUpwardRounded,
  ArrowForwardRounded,
  CalendarMonthRounded,
  AccessTimeRounded,
  DashboardRounded
} from "@mui/icons-material";

const AdminHome = () => {

  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  const URL = process.env.REACT_APP_BASE_URL;

  useEffect(() => {
    getDoctors();
  }, []);

  // Fetch doctors
  const getDoctors = async () => {
    try {
      const response = await axios.get(
        `http://localhost:900/api/admin/doctors`
      );

      const data = response.data;

      console.log(data)

      const doctorList = Array.isArray(data)
        ? data
        : data?.doctors || data?.data || [];

      setDoctors(doctorList);

    } catch (error) {
      console.error("Doctor fetching error:", error);
    } finally {
      setLoading(false);
    }
  };

  // Dashboard statistics
  const statistics = [
    {
      title: "Total Doctors",
      value: loading ? "..." : doctors.length,
      description: "Registered medical professionals",
      icon: <MedicalServicesRounded />,
      color: "green",
      trend: "Medical team"
    },
    {
      title: "Total Staff",
      value: "25",
      description: "Active hospital employees",
      icon: <PeopleAltRounded />,
      color: "blue",
      trend: "Active staff"
    },
    {
      title: "Departments",
      value: "12",
      description: "Hospital departments",
      icon: <BusinessRounded />,
      color: "purple",
      trend: "Departments"
    },
    {
      title: "Appointments",
      value: "34",
      description: "Appointments scheduled today",
      icon: <EventAvailableRounded />,
      color: "orange",
      trend: "Today's schedule"
    },
    {
      title: "Today's Billing",
      value: "₹48,000",
      description: "Total billing collected today",
      icon: <CurrencyRupeeRounded />,
      color: "green",
      trend: "Daily collection"
    },
    {
      title: "Admitted Patients",
      value: "58",
      description: "Currently admitted patients",
      icon: <LocalHospitalRounded />,
      color: "blue",
      trend: "Current admissions"
    },
    {
      title: "Available Beds",
      value: "22",
      description: "Beds available for admission",
      icon: <BedRounded />,
      color: "purple",
      trend: "Bed availability"
    },
    {
      title: "Emergency Cases",
      value: "6",
      description: "Emergency cases today",
      icon: <EmergencyRounded />,
      color: "red",
      trend: "Emergency"
    },
    {
      title: "Medicine Stock",
      value: "154",
      description: "Available medicine items",
      icon: <MedicationRounded />,
      color: "orange",
      trend: "Inventory"
    },
    {
      title: "Total Revenue",
      value: "₹12.4L",
      description: "Hospital revenue overview",
      icon: <TrendingUpRounded />,
      color: "green",
      trend: "Revenue"
    },
    {
      title: "Births",
      value: "11",
      description: "Births recorded this week",
      icon: <ChildCareRounded />,
      color: "purple",
      trend: "This week"
    },
    {
      title: "Deaths",
      value: "2",
      description: "Reported cases",
      icon: <FavoriteRounded />,
      color: "red",
      trend: "This week"
    }
  ];

  const quickActions = [
    {
      title: "Manage Doctors",
      description: "View and manage hospital doctors",
      icon: <MedicalServicesRounded />,
      path: "/admin-dashboard/view-user/doctor"
    },
    {
      title: "Manage Staff",
      description: "Manage hospital staff members",
      icon: <PeopleAltRounded />,
      path: "/admin-dashboard/view-user/staff"
    },
    {
      title: "Departments",
      description: "Manage hospital departments",
      icon: <BusinessRounded />,
      path: "/admin-dashboard/viewDepartment"
    },
    {
      title: "Hospital Reports",
      description: "View hospital reports and records",
      icon: <DashboardRounded />,
      path: "/admin-dashboard/reports/opd-register"
    }
  ];

  return (
    <div className="admin-home">

      {/* PAGE HEADER */ }

      <div className="dashboard-header">

        <div className="dashboard-heading">

          <div className="heading-icon">
            <DashboardRounded />
          </div>

          <div>
            <h1>Dashboard Overview</h1>
            <p>
              Welcome back! Here's what's happening at your hospital today.
            </p>
          </div>

        </div>

        <div className="dashboard-date">
          <CalendarMonthRounded />

          <span>
            { new Date().toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "short",
              year: "numeric"
            }) }
          </span>
        </div>

      </div>

      {/* WELCOME BANNER */ }

      <div className="analytics-banner">

        <div className="banner-content">

          <span className="banner-label">
            <span className="banner-dot"></span>
            HOSPITAL MANAGEMENT SYSTEM
          </span>

          <h2>
            Welcome Back, <span>Admin!</span>
          </h2>

          <p>
            Manage your hospital operations, monitor patient activities,
            track revenue and keep everything running smoothly.
          </p>

          <div className="banner-info">
            <span>
              <AccessTimeRounded />
              Hospital Overview
            </span>

            <span>
              <FavoriteRounded />
              Your healthcare management center
            </span>
          </div>

        </div>

        <div className="banner-illustration">

          <div className="illustration-circle circle-one"></div>
          <div className="illustration-circle circle-two"></div>

          <div className="hospital-symbol">
            <LocalHospitalRounded />
          </div>

          <div className="floating-icon floating-one">
            <MedicalServicesRounded />
          </div>

          <div className="floating-icon floating-two">
            <FavoriteRounded />
          </div>

          <div className="floating-icon floating-three">
            <BedRounded />
          </div>

        </div>

      </div>

      {/* STATISTICS HEADER */ }

      <div className="section-heading">

        <div>
          <h2>Hospital Statistics</h2>
          <p>Quick overview of your hospital performance</p>
        </div>

        <span className="live-status">
          <span></span>
          Overview
        </span>

      </div>

      {/* STATISTICS CARDS */ }

      <div className="statistics-grid">

        { statistics.map((item, index) => (

          <div
            className="stat-card"
            key={ index }
          >

            <div className="stat-card-top">

              <div className={ `stat-icon ${item.color}` }>
                { item.icon }
              </div>

              <span className="stat-trend">
                { item.trend }
              </span>

            </div>

            <div className="stat-info">

              <p>{ item.title }</p>

              <h3>{ item.value }</h3>

              <span>{ item.description }</span>

            </div>

          </div>

        )) }

      </div>

      {/* BOTTOM SECTION */ }

      <div className="dashboard-bottom">

        {/* QUICK ACTIONS */ }

        <div className="quick-actions-section">

          <div className="section-heading bottom-heading">
            <div>
              <h2>Quick Actions</h2>
              <p>Access your frequently used modules</p>
            </div>
          </div>

          <div className="quick-actions-grid">

            { quickActions.map((action, index) => (

              <div
                className="quick-action-card"
                key={ index }
                onClick={ () => window.location.href = action.path }
                role="link"
                tabIndex={ 0 }
                onKeyDown={ (e) => {
                  if (e.key === "Enter") {
                    window.location.href = action.path;
                  }
                } }
              >

                <div className="quick-action-icon">
                  { action.icon }
                </div>

                <div className="quick-action-info">
                  <h4>{ action.title }</h4>
                  <p>{ action.description }</p>
                </div>

                <ArrowForwardRounded className="quick-arrow" />

              </div>

            )) }

          </div>

        </div>

        {/* HOSPITAL INFORMATION */ }

        <div className="hospital-info-card">

          <div className="hospital-info-icon">
            <LocalHospitalRounded />
          </div>

          <h3>CarePlus Hospital</h3>

          <p>
            Your centralized hospital management dashboard.
            Monitor and manage all your healthcare activities
            from one place.
          </p>

          <div className="hospital-info-divider"></div>

          <div className="hospital-info-footer">
            <span>Management System</span>
            <span className="system-status">
              <span></span>
              Active
            </span>
          </div>

        </div>

      </div>

    </div>
  );
};

export default AdminHome;
