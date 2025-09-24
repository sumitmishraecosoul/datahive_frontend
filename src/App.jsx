import React from "react";
import { useLocation } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import SuperAdminLayout from "./layouts/SuperAdminLayout";
import AppRoutes from "./routes/AppRoutes";

function App() {
  const location = useLocation();

  const publicRoutes = ["/", "/login"];
  const isPublicRoute = publicRoutes.includes(location.pathname);

  const kineticaRoutes = ["/kinetica-dashboard"];
  const isKineticaRoute = kineticaRoutes.includes(location.pathname);

  const getUserType = () => {
    // return "superadmin"; 
    return "user";
    // return "admin";
  };

  const userType = getUserType();

  if (isPublicRoute) {
    return <AppRoutes />;
  }

  if (location.pathname === "/path-select") {
    return <AppRoutes />;
  }

  if (isKineticaRoute) {
    return <AppRoutes />;
  }

  if (userType === "superadmin") {
    return (
      <SuperAdminLayout>
        <AppRoutes />
      </SuperAdminLayout>
    );
  }

  return (
    <MainLayout>
      <AppRoutes />
    </MainLayout>
  );
}

export default App;
