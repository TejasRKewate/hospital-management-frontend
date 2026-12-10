// import React, { useState } from "react";
// import {
//   AppBar, Toolbar, Box, Drawer, List, ListItem, ListItemText,
//   ListItemIcon, IconButton, Typography, useMediaQuery
// } from "@mui/material";

// import {
//   Menu as MenuIcon,
//   Logout as LogoutIcon,
//   Science as LabIcon,
//   Assignment as TestIcon,
//   UploadFile as UploadIcon,
//   Payment as PaymentIcon,
//   Dashboard as DashboardIcon
// } from "@mui/icons-material";

// import { useTheme } from "@mui/material/styles";
// import { useNavigate, Outlet } from "react-router-dom";
// import { toast, ToastContainer } from "react-toastify";

// const drawerWidth = 260;

// const LabDashboard = () => {
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [activeMenu, setActiveMenu] = useState("");

//   const theme = useTheme();
//   const isMobile = useMediaQuery(theme.breakpoints.down("md"));
//   const navigate = useNavigate();

//   const handleNav = (path, label) => {
//     const token = localStorage.getItem("jwt");

//     if (token) {
//       setActiveMenu(label);
//       navigate(path);
//       if (isMobile) setMobileOpen(false);
//     } else {
//       toast.error("Please login first");
//     }
//   };

//   // ✅ Sidebar Menu
//   const drawerContent = (
//     <Box sx={{ height: "100%" }}>
//       <List>
//         {[
//           { label: "Dashboard", path: "/lab-dashboard", icon: <DashboardIcon /> },
//           { label: "All Tests", path: "/lab-dashboard/tests", icon: <TestIcon /> },
//           { label: "Add Test", path: "/lab-dashboard/add-test", icon: <LabIcon /> },
//           {
//   label: "Pending Tests",
//   path: "/lab-dashboard/pending-tests",
//   icon: <UploadIcon />
// },
//           { label: "Payments", path: "/lab-dashboard/payments", icon: <PaymentIcon /> },
//         ].map(({ label, path, icon }) => (
//           <ListItem
//             key={label}
//             onClick={() => handleNav(path, label)}
//             sx={{
//               cursor: "pointer",
//               px: 3,
//               py: 1,
//               backgroundColor: activeMenu === label ? "#e3f2fd" : "transparent",
//               borderLeft: activeMenu === label ? "4px solid #1976d2" : "none",
//               "&:hover": { backgroundColor: "#f5f5f5" }
//             }}
//           >
//             <ListItemIcon sx={{ minWidth: 36 }}>
//               {icon}
//             </ListItemIcon>
//             <ListItemText primary={label} />
//           </ListItem>
//         ))}
//       </List>
//     </Box>
//   );

//   return (
//     <Box>
//       {/* 🔵 AppBar */}
//       <AppBar position="fixed" sx={{ backgroundColor: "purple" }}>
//         <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          
//           {/* Menu Button */}
//           <IconButton
//             color="inherit"
//             onClick={() => setMobileOpen(!mobileOpen)}
//           >
//             <MenuIcon />
//           </IconButton>

//           {/* Logout */}
//           <IconButton
//             color="inherit"
//             onClick={() => {
//               localStorage.removeItem("jwt");
//               window.location.href = "/";
//             }}
//           >
//             <LogoutIcon />
//           </IconButton>

//         </Toolbar>
//       </AppBar>

//       {/* 🟣 Sidebar */}
//       <Drawer
//         variant="temporary"
//         open={mobileOpen}
//         onClose={() => setMobileOpen(false)}
//         sx={{
//           "& .MuiDrawer-paper": {
//             width: drawerWidth,
//             paddingTop: "64px",
//           },
//         }}
//       >
//         {drawerContent}
//       </Drawer>

//       {/* 🟢 Main Content */}
//       <Box sx={{ p: 3 }}>
//         <Toolbar />

//         <Typography variant="h6">
//           Lab Management System
//         </Typography>

//         <Outlet />

//         <ToastContainer />
//       </Box>
//     </Box>
//   );
// };

// export default LabDashboard;

import React, { useState, useEffect } from "react";
import { NavLink, Outlet, useNavigate, useLocation } from "react-router-dom";
import "./LabDashboard.css";

const MENU = [
  { label: "Dashboard", path: "/lab-dashboard", icon: "📊", end: true },
  { label: "All Tests", path: "/lab-dashboard/tests", icon: "🧪" },
  { label: "Add Test", path: "/lab-dashboard/add-test", icon: "➕" },
  { label: "Pending Tests", path: "/lab-dashboard/pending-tests", icon: "⏳", badge: "24" },
  { label: "Payments", path: "/lab-dashboard/payments", icon: "💳" },
];

// LAYOUT ONLY - no KPI, no page content, no cards here.
// Sidebar (aside) + Topbar + <Outlet /> only.
export default function LabDashboard() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [toast, setToast] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location.pathname]);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2500);
    return () => clearTimeout(t);
  }, [toast]);

  const toggleSidebar = () => {
    if (isMobile) setMobileOpen((v) => !v);
    else setCollapsed((v) => !v);
  };

  const logout = () => {
    localStorage.removeItem("jwt");
    window.location.href = "/";
  };

  // Guard: if no token, still render layout but block nav via NavLink onClick
  const guardNav = (e) => {
    if (!localStorage.getItem("jwt")) {
      e.preventDefault();
      setToast("Please login first");
    }
  };

  const sidebarClass = `lab-sidebar ${collapsed && !isMobile ? "collapsed" : ""} ${mobileOpen ? "open" : ""}`;

  return (
    <div className="lab-layout">
      <div className={`overlay ${mobileOpen && isMobile ? "show" : ""}`} onClick={() => setMobileOpen(false)} />

      {/* ASIDE / SIDEBAR */}
      <aside className={sidebarClass}>
        <div className="sidebar-brand">
          <div className="brand-mark">🔬</div>
          <div className="brand-text"><b>PathoLab Pro</b><span>Pathologist Suite</span></div>
        </div>

        <nav className="sidebar-nav">
          {MENU.map((m) => (
            <NavLink
              key={m.label}
              to={m.path}
              end={m.end}
              onClick={guardNav}
              className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
            >
              <span className="nav-icon">{m.icon}</span>
              <span className="nav-label">{m.label}</span>
              {m.badge && <span className="nav-badge">{m.badge}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-foot">
          <div className="foot-avatar">DR</div>
          <div className="sidebar-foot-text"><b>Dr. Sharma</b><br /><span>Pathologist</span></div>
        </div>
      </aside>

      {/* MAIN = TOPBAR + OUTLET ONLY */}
      <main className={`lab-main ${collapsed && !isMobile ? "collapsed" : ""}`}>
        <header className="topbar">
          <button className="icon-btn" onClick={toggleSidebar} aria-label="Toggle sidebar">☰</button>
          <div className="top-title">Lab Management System</div>
          <div className="top-spacer" />
          {/* <label className="search-box hide-m">🔍<input placeholder="Search patient, test, report..." /></label> */}
          <span className="pill pill-green hide-m">● Lab Online</span>
          <button className="icon-btn" onClick={() => setToast("No new notifications")}>🔔</button>
          <button className="btn btn-ghost logout-btn hide-m" onClick={logout}>Logout</button>
          <div className="avatar">DR</div>
        </header>

        <div className="content">
          <Outlet />
        </div>
      </main>

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
