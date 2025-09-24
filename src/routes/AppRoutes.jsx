// src/routes/AppRoutes.jsx
import { Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "../pages/Dashboard";
import Inventory from "../pages/Inventory";
import Reports from "../pages/Reports";
import Suppliers from "../pages/Suppliers";
import Orders from "../pages/Orders";
import ManageStore from "../pages/ManageStore";
import Login from "../pages/Login";
import InventorySnapshot from "../pages/InventorySnapshot";
import Retail from "../pages/Retail";
import QuickCommerce from "../pages/QuickCommerce";
import ChannelDashboard from "../pages/ChannelPerformance";
import Channel from "../pages/Channel";
import PathSelect from "../pages/PathSelect";
import KineticaDashboard from "../pages/KineticaDashboard";
import HomeSA from "../pages/Superadmin/HomeSA";

const isAuthenticated = () => {
  return localStorage.getItem("isLoggedIn") === "true";
};

// Hardcoded user type for development - should match App.jsx
const getUserType = () => {
  return "admin";  // Change this to test different routes
  // return "user";      // Regular user routes
  // return "superadmin"; // Superadmin routes  
};

const AppRoutes = () => {
  const userType = getUserType();

  return (
    <Routes>
      {/* Public Route */}
      <Route path="/" element={<Login />} />

      {/* Protected Routes */}
      <Route
        path="/path-select"
        element={
          isAuthenticated() ? <PathSelect /> : <Navigate to="/" replace />
        }
      />
      <Route
        path="/inventory"
        element={
          isAuthenticated() ? <Inventory /> : <Navigate to="/" replace />
        }
      />
      <Route
        path="/retail"
        element={
          isAuthenticated() ? <Retail /> : <Navigate to="/" replace />
        }
      />
      <Route
        path="/quick-commerce"
        element={
          isAuthenticated() ? <QuickCommerce /> : <Navigate to="/" replace />
        }
      />
      <Route
        path="/quick-commerce/channel-performance"
        element={
          isAuthenticated() ? <Channel /> : <Navigate to="/" replace />
        }
      />
      <Route
        path="/quick-commerce/channel/:channelName"
        element={
          isAuthenticated() ? <ChannelDashboard /> : <Navigate to="/" replace />
        }
      />
      <Route
        path="/orders"
        element={
          isAuthenticated() ? <Orders /> : <Navigate to="/" replace />
        }
      />
      <Route
        path="/reports"
        element={
          isAuthenticated() ? <Reports /> : <Navigate to="/" replace />
        }
      />
      <Route
        path="/suppliers"
        element={
          isAuthenticated() ? <Suppliers /> : <Navigate to="/" replace />
        }
      />
      <Route
        path="/manage-store"
        element={
          isAuthenticated() ? <ManageStore /> : <Navigate to="/" replace />
        }
      />

      {/* Admin Routes */}
      {(userType === "admin" || userType === "superadmin") && (
        <>
          <Route
            path="/kinetica-dashboard"
            element={
              isAuthenticated() ? <KineticaDashboard /> : <Navigate to="/" replace />
            }
          />
          <Route
            path="/dashboard"
            element={
              isAuthenticated() ? <Dashboard /> : <Navigate to="/" replace />
            }
          />
        </>
      )}

      {/* User Routes */}
      {(userType === "user" || userType === "admin" || userType === "superadmin") && (
        <>
          <Route
            path="/kinetica-dashboard"
            element={
              isAuthenticated() ? <KineticaDashboard /> : <Navigate to="/" replace />
            }
          />
          <Route
            path="/dashboard"
            element={
              isAuthenticated() ? <Dashboard /> : <Navigate to="/" replace />
            }
          />
        </>
      )}

      {/* SuperAdmin Routes Only */}
      {userType === "superadmin" && (
        <>
          <Route
            path="/superadmin"
            element={isAuthenticated() ? <HomeSA /> : <Navigate to="/" replace />}
          />
          <Route
            path="/superadmin/users"
            element={isAuthenticated() ? <HomeSA /> : <Navigate to="/" replace />}
          />
          <Route
            path="/superadmin/admins"
            element={isAuthenticated() ? <HomeSA /> : <Navigate to="/" replace />}
          />
        </>
      )}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;