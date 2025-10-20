// src/pages/admin/AdminLayout.jsx
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { api as carbonApi } from "state/api"; // your RTK Query API slice
import { setCredentials } from "state/authSlice";
import { setMode } from "state"; // dark/light mode
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemText,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  CssBaseline,
  Button,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ArticleIcon from "@mui/icons-material/Article";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import { LightModeOutlined, DarkModeOutlined } from "@mui/icons-material";
import { useTheme } from "@mui/material";

const drawerWidth = 240;

const AdminLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const theme = useTheme();
  const mode = useSelector((state) => state.global.mode);

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("userInfoEcoTrack");
    dispatch(carbonApi.util.resetApiState());
    dispatch(setCredentials(null));
    navigate("/login");
  };

  const drawerItems = [
    { text: "Dashboard", path: "dashboard", icon: <DashboardIcon /> },
    { text: "Users", path: "manage-users", icon: <PeopleIcon /> },
    { text: "EcoTips", path: "manage-eco-tips", icon: <FavoriteIcon /> },
    { text: "WHO Standards", path: "manage-who-standards", icon: <ArticleIcon /> },
    { text: "Badges", path: "manage-badges", icon: <EmojiEventsIcon /> },
  ];

  const drawer = (
    <div>
      <Toolbar>
        <Typography variant="h6">Admin Panel</Typography>
      </Toolbar>
      <List>
        {drawerItems.map((item) => (
          <ListItem
            key={item.text}
            button
            component={NavLink}
            to={item.path}
            style={({ isActive }) => ({
              backgroundColor: isActive ? "#1976d2" : "transparent",
              color: isActive ? "white" : "inherit",
            })}
            sx={{
              "&:hover": { backgroundColor: "#1565c0", color: "white" },
              mb: 0.5,
              borderRadius: 1,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              {item.icon}
              <ListItemText primary={item.text} />
            </Box>
          </ListItem>
        ))}
      </List>
    </div>
  );

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />

      {/* Top App Bar */}
      <AppBar
        position="fixed"
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
        }}
      >
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <IconButton
              color="inherit"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2, display: { sm: "none" } }}
            >
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" noWrap component="div">
              EcoTrack Admin
            </Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            {/* Dark/Light Mode Toggle */}
            <IconButton onClick={() => dispatch(setMode())} color="inherit">
              {theme.palette.mode === "dark" ? <DarkModeOutlined /> : <LightModeOutlined />}
            </IconButton>

            {/* Logout Button */}
            <Button color="inherit" onClick={handleLogout}>
              Logout
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Sidebar Drawer */}
      <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}>
        {/* Mobile drawer */}
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: "block", sm: "none" },
            "& .MuiDrawer-paper": { width: drawerWidth },
          }}
        >
          {drawer}
        </Drawer>

        {/* Permanent drawer */}
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: "none", sm: "block" },
            "& .MuiDrawer-paper": { width: drawerWidth, boxSizing: "border-box" },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          mt: 8, // offset for AppBar
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
};

export default AdminLayout;
