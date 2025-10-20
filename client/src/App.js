import { CssBaseline, ThemeProvider } from "@mui/material";
import { createTheme } from "@mui/material/styles";
import { useMemo } from "react";
import { useSelector } from "react-redux";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { themeSettings } from "theme";
import Layout from "scenes/layout";
import Login from "scenes/login";
import Register from "scenes/register";
import PrivateRoute from "components/PrivateRoute";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Dashboard from "scenes/dashboard";
import EnvironmentMetrics from "scenes/environmentMetrics";
import AdminRoute from "components/AdminRoute";
import PrivateAdminRoute from "components/admin/PrivateAdminRoute";
import EcofriendlyTips from "scenes/forYou/ecofriendlyTips";
import WHOstandards from "scenes/forYou/whoStandards";
import CarbonFootprint from "scenes/forYou/carbonFootprint";
import TopHeadlines from "scenes/newsAndEvents/topHeadlines";
import LocalNews from "scenes/newsAndEvents/local";
import GlobalNews from "scenes/newsAndEvents/global";
import MyBadges from "scenes/forYou/myBadges/MyBadges";
//import Leaderboard from "scenes/forYou/leaderboard/Leaderboard";



import AdminLayout from "pages/admin/AdminLayout";
import AdminDashboard from "pages/admin/Dashboard";
import Users from "pages/admin/Users";
import Ecotips from "pages/admin/EcoTips";
import WhoStandards from "pages/admin/WhoStandards";
import BadgeManagement from "./pages/admin/BadgeManagement";




function App() {
  const mode = useSelector((state) => state.global.mode);
  const theme = useMemo(() => createTheme(themeSettings(mode)), [mode]);

  return (
    <BrowserRouter>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <ToastContainer />
        <Routes>
          {/* Private routes for logged-in users */}
          <Route path="" element={<PrivateRoute />}>
            <Route element={<Layout />}>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              {/* general */}
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/envmetrics" element={<EnvironmentMetrics />} />

              {/* For You */}
              <Route path="/ecofriendly-tips" element={<EcofriendlyTips />} />
              <Route path="/who-standards" element={<WHOstandards />} />
              <Route path="/carbon-footprint" element={<CarbonFootprint />} />
              <Route path="/my-badges" element={<MyBadges />} />
              
            
              {/* news and events */}
              <Route path="/top-headlines" element={<TopHeadlines />} />
              <Route path="/local-news" element={<LocalNews />} />
              <Route path="/global-news" element={<GlobalNews />} />
            </Route>
          </Route>

          {/* Public routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

 {/* Adminroutes */}
  <Route path="/admin" element={<PrivateAdminRoute><AdminLayout /></PrivateAdminRoute>}>
  <Route path="dashboard" element={<AdminDashboard />} />
  <Route path="manage-users" element={<Users />} />
  <Route path="manage-eco-tips" element={<Ecotips />} />
  <Route path="manage-who-standards" element={<WhoStandards />} />
  <Route path="manage-badges" element={<BadgeManagement />} />

  <Route path="" element={<Navigate to="dashboard" replace />} />
</Route>


        </Routes>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
