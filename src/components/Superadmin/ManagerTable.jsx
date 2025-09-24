import React, { useState } from "react";
import PermissionsForm from "./PermissionsForm";
import AddForm from "./Addform";

const dummyManagers = [
  {
    id: 1,
    type: "admin",
    name: "Alice Johnson",
    email: "alice.admin@example.com",
    phone: "+1 555-123-4567",
    password: "********",
  },
  {
    id: 2,
    type: "user",
    name: "Bob Smith",
    email: "bob.user@example.com",
    phone: "+1 555-987-6543",
    password: "********",
  },
  {
    id: 3,
    type: "admin",
    name: "Carol Lee",
    email: "carol.admin@example.com",
    phone: "+1 555-222-3333",
    password: "********",
  },
  {
    id: 4,
    type: "user",
    name: "David Kim",
    email: "david.user@example.com",
    phone: "+1 555-444-5555",
    password: "********",
  },
];

const typeLabel = {
  admin: "Admin",
  user: "User",
};

const ManagerTable = ({ type }) => {
  const [selectedManager, setSelectedManager] = useState(null);
  const [showPermissionsModal, setShowPermissionsModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  
  const managers = type
    ? dummyManagers.filter((m) => m.type === type)
    : dummyManagers;

  const handleManagePermissions = (manager) => {
    setSelectedManager(manager);
    setShowPermissionsModal(true);
  };

  const handleAddManager = () => {
    setShowAddModal(true);
  };

  const handleClosePermissionsModal = () => {
    setShowPermissionsModal(false);
    setSelectedManager(null);
  };

  const handleCloseAddModal = () => {
    setShowAddModal(false);
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 w-full max-w-4xl mx-auto mt-8">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-gray-800">
          {type ? `${typeLabel[type]}s` : "Managers"}
        </h2>
        <button 
          onClick={handleAddManager}
          className="bg-white-600 hover:bg-gray-200 border border-gray-300 text-black font-semibold px-4 py-2 pr-2 rounded-lg transition-colors duration-150 flex items-center gap-2"
        >
          Add
          <span className="text-lg text-black">+</span>
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 rounded-tl-lg">
                Name
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                Email
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                Phone Number
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                Password
              </th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700 rounded-tr-lg">
                Manage Permissions
              </th>
            </tr>
          </thead>
          <tbody>
            {managers.map((manager, idx) => (
              <tr
                key={manager.id}
                className={
                  idx % 2 === 0
                    ? "bg-white"
                    : "bg-gray-50"
                }
              >
                <td className="px-4 py-3 text-gray-800 font-medium">
                  {manager.name}
                  <span className="ml-2 px-2 py-0.5 text-xs rounded bg-gray-200 text-gray-600">
                    {typeLabel[manager.type]}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-700">{manager.email}</td>
                <td className="px-4 py-3 text-gray-700">{manager.phone}</td>
                <td className="px-4 py-3 text-gray-700">{manager.password}</td>
                <td className="px-4 py-3 text-center">
                  <button
                    className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2 rounded transition-colors duration-150"
                    onClick={() => handleManagePermissions(manager)}
                  >
                    View Permissions
                  </button>
                </td>
              </tr>
            ))}
            {managers.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="px-4 py-6 text-center text-gray-400"
                >
                  No managers found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
      {/* Permissions Form Modal */}
      <PermissionsForm 
        isOpen={showPermissionsModal}
        onClose={handleClosePermissionsModal}
        manager={selectedManager}
      />
      
      {/* Add Form Modal */}
      <AddForm 
        isOpen={showAddModal}
        onClose={handleCloseAddModal}
        manager={null}
      />
    </div>
  );
};

export default ManagerTable;
