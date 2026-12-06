



// import React, { useState } from 'react';
// import {
//   AppBar, Toolbar, Typography, Box, Drawer, List, ListItem, ListItemText,
//   CssBaseline, Divider, Avatar, ListItemIcon, IconButton, useMediaQuery
// } from '@mui/material';
// import {
//   Home as HomeIcon, Person as PersonIcon, Settings as SettingsIcon,
//   Logout as LogoutIcon, Menu as MenuIcon,
//   AssignmentInd as ReceptionIcon,
//   LocalPharmacy as PharmacyIcon,
//   Hotel as IpdIcon,
//   Science as LabIcon,
//   EventNote as OpdIcon,
//   ReceiptLong as BillingIcon,
//   BabyChangingStation as OtIcon
// } from '@mui/icons-material';
// import MedicalInformationIcon from '@mui/icons-material/MedicalInformation';
// import { useTheme } from '@mui/material/styles';
// import { useNavigate } from 'react-router-dom';
// import { Outlet } from 'react-router-dom';
// import { toast, ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import axios from "axios";

// const drawerWidth = 260;

// const menuItems = [
//   { text: 'Home', icon: <HomeIcon /> },
//   { text: 'Profile', icon: <PersonIcon /> },
//   { text: 'Settings', icon: <SettingsIcon /> },
//   { text: 'Logout', icon: <LogoutIcon /> },
// ];

// const DoctorDashboard = () => {
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const theme = useTheme();
//   const isMobile = useMediaQuery(theme.breakpoints.down('md'));
// const navigate = useNavigate();

// const handleNav = (path) => {
//   const token = localStorage.getItem('jwt');
//   if (token && token !== "null") {
//     navigate(path);
//     if (isMobile) setMobileOpen(false);
//   } else {
//     toast.error("Please login first.");
//   }
// };


// const drawerContent = (
//   <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
//     {/* Profile */}
//     <Box sx={{ textAlign: 'center', p: 2, pt: 3 }}>
//     </Box>

//     <Divider sx={{ my: 2 }} />

//     {/* Navigation Modules */}
//     <Box sx={{ flexGrow: 1 }}>
//       <List>
//         {/* Home */}
//         <ListItem button  sx={{ px: 3, cursor: 'pointer' }} onClick={() => handleNav("/doctor-dashboard/home")}>
//           <ListItemIcon sx={{ minWidth: 36 }}><HomeIcon /></ListItemIcon>
//           <ListItemText primary="Home" primaryTypographyProps={{ fontWeight: 500 }} />
//         </ListItem>
//         <ListItem
//   button
//   sx={{ px: 3, cursor: "pointer" }}
//   onClick={() =>
//     handleNav("/doctor-dashboard/radiology-review")
//   }
// >
//   <ListItemIcon sx={{ minWidth: 36 }}>
//     <MedicalInformationIcon />
//   </ListItemIcon>

//   <ListItemText
//     primary="Radiology Review"
//     primaryTypographyProps={{
//       fontWeight: 500
//     }}
//   />
// </ListItem>
     

//         {/* Profile */}
        

  



        



      

    

    


//         {/* Settings */}
        
//       </List>
//     </Box>

//     {/* Logout fixed at bottom */}
  
//   </Box>
// );
// const handleLogout = async () => {

//   try {

//     const token = localStorage.getItem("jwt");

//     await axios.post(
//       `${process.env.REACT_APP_BASE_URL}/api/auth/logout`,
//       {},
//       {
//         headers: {
//           Authorization: `Bearer ${token}`
//         }
//       }
//     );

//   } catch (err) {

//     console.log(err);

//   }

//   localStorage.removeItem("jwt");
//   localStorage.removeItem("user");

//   toast.success("Logout successful");

//   navigate("/");
// };

//   return (
//     <Box sx={{ display: 'flex', backgroundColor: '#f4f6f8', minHeight: '100vh' }}>
//       <CssBaseline />

//       {/* AppBar */}
//    <AppBar position="fixed" sx={{ zIndex: 1201, backgroundColor: 'purple' }}>
//   <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
//     <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//       {isMobile && (
//         <IconButton color="inherit" onClick={() => setMobileOpen(prev => !prev)} edge="start">
//           <MenuIcon />
//         </IconButton>
//       )}

//       {!isMobile && (
//         <>
//           <img
//             src="https://cdn-icons-png.flaticon.com/512/2967/2967350.png"
//             alt="Hospital Logo"
//             style={{ width: 40, height: 40 }}
//           />
//           <Typography variant="h6" noWrap>
//             Hospital Management System
            
//           </Typography>
//         </>
//       )}
//     </Box>
// <Box sx={{ display: 'flex', alignItems: 'center' }}>

//   <IconButton
//     color="inherit"
//     onClick={handleLogout}
//     edge="end"
//     title="Logout"
//   >
//     <LogoutIcon />
//   </IconButton>

// </Box>
//   </Toolbar>
// </AppBar>



//       {/* Sidebar - Responsive */}
//       <Box component="nav">
//         <Drawer
//           variant={isMobile ? 'temporary' : 'permanent'}
//           open={isMobile ? mobileOpen : true}
//           onClose={() => setMobileOpen(false)}
//           ModalProps={{ keepMounted: true }}
//           sx={{
//             display: { xs: 'block', md: 'block', textAlign: 'center', p: 2, pt: 6  },
//             '& .MuiDrawer-paper': {
//               width: drawerWidth,
//               boxSizing: 'border-box',
//               background: 'rgba(255,255,255,0.95)',
//               backdropFilter: 'blur(10px)',
//               borderRight: '1px solid #e0e0e0',
//                 paddingTop: '64px',
//             },
//           }}
//         >
//           {drawerContent}
//         </Drawer>
//       </Box>

//       {/* Main Content */}
//       <Box
//   component="main"
//   sx={{
//     flexGrow: 1,
//     p: 3,
//     ml: { md: `${drawerWidth}px` }, // Add this
//   }}
// >

//         <Toolbar />
       
//         <Typography variant="body1" sx={{ mb: 2 }}>
//          Hospital Management System
//         </Typography>

//          <Outlet />
//       </Box>
//       <ToastContainer position="top-right" autoClose={3000} />
//     </Box>
//   );
// };

// export default  DoctorDashboard;


import React, { useState } from 'react';
import {
  AppBar, Toolbar, Typography, Box, Drawer, List, ListItem, ListItemButton, ListItemText,
  CssBaseline, Divider, Avatar, ListItemIcon, IconButton, useMediaQuery, Button
} from '@mui/material';
import {
  Home as HomeIcon, Person as PersonIcon, Settings as SettingsIcon,
  Logout as LogoutIcon, Menu as MenuIcon
} from '@mui/icons-material';
import MedicalInformationIcon from '@mui/icons-material/MedicalInformation';
import { useTheme } from '@mui/material/styles';
import { useNavigate, useLocation } from 'react-router-dom';
import { Outlet } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from "axios";
import "./DoctorDashboard.css";

const drawerWidth = 260;

const DoctorDashboard = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const location = useLocation();

  const user = JSON.parse(localStorage.getItem("user")) || {};
  const doctorName = user?.name || "Doctor";
  const doctorInitial = doctorName?.charAt(0)?.toUpperCase() || "D";

  const handleNav = (path) => {
    const token = localStorage.getItem('jwt');
    if (token && token !== "null") {
      navigate(path);
      if (isMobile) setMobileOpen(false);
    } else {
      toast.error("Please login first.");
    }
  };

  const handleLogout = async () => {
    try {
      const token = localStorage.getItem("jwt");
      await axios.post(
        `${process.env.REACT_APP_BASE_URL}/api/auth/logout`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
    } catch (err) {
      console.log(err);
    }
    localStorage.removeItem("jwt");
    localStorage.removeItem("user");
    toast.success("Logout successful");
    navigate("/");
  };

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + "/");

  const drawerContent = (
    <Box className="doctor-drawer-content">
      {/* Profile - GREEN + AMBER */}
      <Box className="doctor-sidebar-profile">
        <Avatar className="doctor-sidebar-avatar">{doctorInitial}</Avatar>
        <Typography className="doctor-sidebar-name">Dr. {doctorName}</Typography>
        <Typography className="doctor-sidebar-role">Doctor • Hospital</Typography>
      </Box>

      <Divider className="doctor-sidebar-divider" />

      {/* Navigation Modules */}
      <Box sx={{ flexGrow: 1 }}>
        <Typography className="doctor-sidebar-label">Menu</Typography>
        <List className="doctor-nav-list">

          <ListItem
            className={`doctor-nav-item ${isActive("/doctor-dashboard/home") ? "active" : ""}`}
            disablePadding
            onClick={() => handleNav("/doctor-dashboard/home")}
          >
            <ListItemButton>
              <ListItemIcon><HomeIcon /></ListItemIcon>
              <ListItemText primary="Home" />
            </ListItemButton>
          </ListItem>

          <ListItem
            className={`doctor-nav-item ${isActive("/doctor-dashboard/radiology-review") ? "active" : ""}`}
            disablePadding
            onClick={() => handleNav("/doctor-dashboard/radiology-review")}
          >
            <ListItemButton>
              <ListItemIcon><MedicalInformationIcon /></ListItemIcon>
              <ListItemText primary="Radiology Review" />
            </ListItemButton>
          </ListItem>

          <ListItem
            className={`doctor-nav-item ${isActive("/doctor-dashboard/profile") ? "active" : ""}`}
            disablePadding
            onClick={() => handleNav("/doctor-dashboard/profile")}
          >
            <ListItemButton>
              <ListItemIcon><PersonIcon /></ListItemIcon>
              <ListItemText primary="Profile" />
            </ListItemButton>
          </ListItem>

          <ListItem
            className={`doctor-nav-item ${isActive("/doctor-dashboard/settings") ? "active" : ""}`}
            disablePadding
            onClick={() => handleNav("/doctor-dashboard/settings")}
          >
            <ListItemButton>
              <ListItemIcon><SettingsIcon /></ListItemIcon>
              <ListItemText primary="Settings" />
            </ListItemButton>
          </ListItem>

        </List>
      </Box>

      {/* Logout fixed at bottom */}
      <Box className="doctor-sidebar-footer">
        <Button className="doctor-sidebar-logout" onClick={handleLogout} startIcon={<LogoutIcon />}>
          Logout
        </Button>
      </Box>
    </Box>
  );

  return (
    <Box className="doctor-layout">
      <CssBaseline />

      {/* AppBar - GREEN + AMBER BOTTOM BORDER */}
      <AppBar position="fixed" className="doctor-appbar">
        <Toolbar>
          <Box className="doctor-appbar-brand">
            {isMobile && (
              <IconButton color="inherit" className="doctor-appbar-menu" onClick={() => setMobileOpen(prev => !prev)} edge="start">
                <MenuIcon />
              </IconButton>
            )}
            <Box className="doctor-appbar-logo">
              <img
                src="https://cdn-icons-png.flaticon.com/512/2967/2967350.png"
                alt="Hospital Logo"
              />
            </Box>
            {!isMobile && (
              <Box>
                <Typography variant="h6" className="doctor-appbar-title" noWrap>
                  Hospital Management System
                </Typography>
                <Typography className="doctor-appbar-subtitle">Doctor Dashboard</Typography>
              </Box>
            )}
          </Box>

          <Box className="doctor-appbar-actions">
            <Box className="doctor-appbar-doctor">
              <Avatar className="doctor-appbar-avatar">{doctorInitial}</Avatar>
              <Box>
                <Typography className="doctor-appbar-doctor-name">Dr. {doctorName}</Typography>
                <Typography className="doctor-appbar-doctor-role">Doctor</Typography>
              </Box>
            </Box>
            <IconButton className="doctor-appbar-logout" onClick={handleLogout} title="Logout">
              <LogoutIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Sidebar - Responsive */}
      <Box component="nav">
        <Drawer
          variant={isMobile ? 'temporary' : 'permanent'}
          open={isMobile ? mobileOpen : true}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          className="doctor-drawer"
          sx={{
            display: { xs: 'block', md: 'block' },
            '& .MuiDrawer-paper': { width: drawerWidth, boxSizing: 'border-box' },
          }}
        >
          {drawerContent}
        </Drawer>
      </Box>

      {/* Main Content */}
      <Box component="main" className="doctor-main">
        <Toolbar />
        <Typography variant="body1" className="doctor-main-welcome">
          Hospital Management System
        </Typography>
        <Outlet />
      </Box>

      <ToastContainer position="top-right" autoClose={3000} />
    </Box>
  );
};

export default DoctorDashboard;
