import React from "react";
import { Navigate } from "react-router-dom";

const PrivateAdminRoute = ({ children }) => {
  const userInfo = JSON.parse(localStorage.getItem("userInfoEcoTrack"));

  if (!userInfo || !userInfo.isAdmin) {
    // Redirect non-admins to login page
    return <Navigate to="/login" />;
  }

  return children;
};

export default PrivateAdminRoute;
