
import React, { useState, useEffect } from "react";
import {
  Outlet,
  NavLink,
  useLocation,
  useNavigate
} from "react-router-dom";

import {
  LocalHospitalRounded,
  DashboardRounded,
  AssessmentRounded,
  PeopleAltRounded,
  MedicalServicesRounded,
  BusinessRounded,
  MeetingRoomRounded,
  BedRounded,
  ScienceRounded,
  CurrencyRupeeRounded,
  HandshakeRounded,
  MedicalInformationRounded,
  NotificationsNoneRounded,
  MenuRounded,
  CloseRounded,
  LogoutRounded,
  KeyboardArrowDownRounded,
  AccountCircleRounded,
  SettingsRounded,
  Inventory2Rounded
} from "@mui/icons-material";

import "./AdminLayout.css";

const AdminDashboard = () => {

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [openMenu, setOpenMenu] = useState("");

  const location = useLocation();
  const navigate = useNavigate();

  // Hospital sidebar modules
  const modules = [
    {
      label: "Reports",
      icon: AssessmentRounded,
      children: [
        { label: "Central OPD Register", to: "reports/opd-register" },
        { label: "Central IPD Register", to: "reports/ipd-register" },
        { label: "Monthly Lab Report", to: "reports/monthly-lab-report" }
      ]
    },
    {
      label: "User Management",
      icon: PeopleAltRounded,
      children: [
        { label: "Add User", to: "add-user" },
        { label: "Doctor", to: "view-user/doctor" },
        { label: "Staff", to: "view-user/staff" }
      ]
    },
    {
      label: "Specialty",
      icon: MedicalServicesRounded,
      children: [
        { label: "Add Specialty", to: "specialty" },
        { label: "View Specialty", to: "viewSpecialty" }
      ]
    },
    {
      label: "Department",
      icon: BusinessRounded,
      children: [
        { label: "Add Department", to: "department" },
        { label: "View Department", to: "viewDepartment" }
      ]
    },
    {
      label: "Labour Room",
      icon: LocalHospitalRounded,
      children: [
        { label: "Add Labour Room", to: "labourRoom" },
        { label: "View Labour Room", to: "visit-room" }
      ]
    },
    {
      label: "Room Category",
      icon: MeetingRoomRounded,
      children: [
        { label: "Add Room", to: "Room-Category" },
        { label: "View Room", to: "visitRoom" }
      ]
    },
    {
      label: "Ward Management",
      icon: BedRounded,
      children: [
        { label: "Add Ward", to: "ward" },
        { label: "View Ward", to: "visitWard" }
      ]
    },
    {
      label: "Procedure",
      icon: ScienceRounded,
      children: [
        { label: "Add Procedure", to: "procedure" },
        { label: "View Procedure", to: "view-procedure" }
      ]
    },
    {
      label: "Manual Charges",
      icon: CurrencyRupeeRounded,
      children: [
        { label: "Add Charges", to: "manualCharge" },
        { label: "View Charges", to: "view-manualCharge" }
      ]
    },
    {
      label: "Referral Partner",
      icon: HandshakeRounded,
      children: [
        { label: "Add Partner", to: "partner" },
        { label: "View Partners", to: "view-partners" }
      ]
    },
    {
      label: "Operation Theatre",
      icon: MedicalInformationRounded,
      children: [
        { label: "Add Operation Theatre", to: "operation-theatre" },
        { label: "View Operation Theatre", to: "view-operation-theatre" }
      ]
    },
    {
      label: "Inventory",
      icon: Inventory2Rounded,
      children: [
        { label: "Inventory Form", to: "inventory/InventoryForm" },
        { label: "Inventory List", to: "inventory/InventoryList" },
        { label: "Record Transaction", to: "inventory/RecordTransactionForm" },
        { label: "Transaction History", to: "inventory/TransactionHistoryForm" }
      ]
    }
  ];

  // Close dropdowns when navigating
  useEffect(() => {
    setOpenMenu("");

    if (window.innerWidth < 768) {
      setSidebarOpen(false);
    }
  }, [location.pathname]);

  // Automatically open active module
  useEffect(() => {
    const activeModule = modules.find(module =>
      module.children.some(child =>
        location.pathname.endsWith("/" + child.to)
      )
    );

    if (activeModule) {
      setOpenMenu(activeModule.label);
    }
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("jwt");
    navigate("/");
  };

  return (
    <div className="hospital-layout">

      {/* SIDEBAR */ }

      <aside className={ `hospital-sidebar ${sidebarOpen ? "sidebar-open" : "sidebar-closed"}` }>

        {/* Hospital Logo */ }

        <div className="hospital-brand">

          <div className="hospital-logo">
            <LocalHospitalRounded />
          </div>

          <div className="hospital-brand-text">
            <h2>CarePlus</h2>
            <span>HOSPITAL MANAGEMENT</span>
          </div>

        </div>

        {/* Sidebar Navigation */ }

        <div className="sidebar-scroll">

          <p className="sidebar-heading">MAIN MENU</p>

          <nav className="sidebar-nav">

            <NavLink
              to=""
              end
              className={ ({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
            >
              <DashboardRounded className="nav-icon" />
              <span>Dashboard</span>
            </NavLink>

            <p className="sidebar-heading module-heading">
              HOSPITAL MODULES
            </p>

            {/* Dynamic Sidebar Modules */ }

            { modules.map((module, index) => {

              const Icon = module.icon;

              const isOpen = openMenu === module.label;

              const isActive = module.children.some(child =>
                location.pathname.endsWith("/" + child.to)
              );

              return (
                <div className="sidebar-module" key={ index }>

                  <button
                    className={ `sidebar-link module-button ${isActive || isOpen ? "active" : ""
                      }` }
                    onClick={ () =>
                      setOpenMenu(isOpen ? "" : module.label)
                    }
                  >

                    <Icon className="nav-icon" />

                    <span>{ module.label }</span>

                    <KeyboardArrowDownRounded
                      className={ `dropdown-arrow ${isOpen ? "arrow-open" : ""
                        }` }
                    />

                  </button>

                  {/* Dropdown Links */ }

                  <div className={ `sidebar-submenu ${isOpen ? "submenu-open" : ""
                    }` }>

                    { module.children.map((item, i) => (

                      <NavLink
                        key={ i }
                        to={ item.to }
                        className={ ({ isActive }) =>
                          `submenu-link ${isActive ? "submenu-active" : ""}`
                        }
                      >
                        <span className="submenu-dot"></span>
                        { item.label }
                      </NavLink>

                    )) }

                  </div>

                </div>
              );
            }) }

          </nav>

        </div>

        {/* Sidebar Bottom */ }

        <div className="sidebar-bottom">

          <button className="sidebar-link">
            <SettingsRounded className="nav-icon" />
            <span>Settings</span>
          </button>

          <button
            className="sidebar-link logout-link"
            onClick={ handleLogout }
          >
            <LogoutRounded className="nav-icon" />
            <span>Logout</span>
          </button>

        </div>

      </aside>

      {/* MAIN SECTION */ }

      <main className={ `hospital-main ${sidebarOpen ? "main-expanded" : "main-full"
        }` }>

        {/* TOPBAR */ }

        <header className="hospital-topbar">

          <div className="topbar-left">

            <button
              className="sidebar-toggle"
              onClick={ () => setSidebarOpen(!sidebarOpen) }
              aria-label="Toggle sidebar"
            >
              { sidebarOpen ? <CloseRounded /> : <MenuRounded /> }
            </button>

            <div className="topbar-title">
              <h3>Hospital Dashboard</h3>
              <p>Welcome to CarePlus Hospital</p>
            </div>

          </div>

          <div className="topbar-right">

            <button className="notification-btn" aria-label="Notifications">
              <NotificationsNoneRounded />
              <span className="notification-dot"></span>
            </button>

            <div className="topbar-profile">

              <div className="profile-avatar">
                <AccountCircleRounded />
              </div>

              <div className="profile-details">
                <h4>Admin User</h4>
                <span>Super Admin</span>
              </div>

              <KeyboardArrowDownRounded className="profile-arrow" />

            </div>

          </div>

        </header>

        {/* PAGE CONTENT */ }

        <section className="hospital-content">
          <Outlet />
        </section>

      </main>

      {/* MOBILE OVERLAY */ }

      { sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={ () => setSidebarOpen(false) }
        />
      ) }

    </div>
  );
};

export default AdminDashboard;
