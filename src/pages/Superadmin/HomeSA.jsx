import React from "react";
import { useLocation } from "react-router-dom";
import SidebarSA from "../../components/Superadmin/SidebarSA";
import ManagerTable from "../../components/Superadmin/ManagerTable";

const HomeSA = () => {
  const location = useLocation();
  
  // Extract the type from the URL path
  const getTypeFromPath = () => {
    const path = location.pathname;
    if (path.includes('/users')) return 'user';
    if (path.includes('/admins')) return 'admin';
    return null; // Show all managers for other paths
  };

  const currentType = getTypeFromPath();

  return (
    <div className="flex h-screen bg-white">
      {/* Sidebar on the left */}
      <SidebarSA />
      {/* Main content area */}
      <div className="flex-1 p-8">
        <h1 className="text-2xl font-bold mb-4">Superadmin Dashboard</h1>
        <ManagerTable type={currentType} />
      </div>
    </div>
  );
};

export default HomeSA;
