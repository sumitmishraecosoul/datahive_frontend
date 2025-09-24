import React, { useState } from "react";

const PermissionsForm = ({ isOpen, onClose, manager }) => {
  const [showModal, setShowModal] = useState(isOpen || false);
  
  const [permissions, setPermissions] = useState({
    canDownload: manager?.permissions?.canDownload || false,
    canViewInventoryDashboard: manager?.permissions?.canViewInventoryDashboard || false,
    canViewDemandProjection: manager?.permissions?.canViewDemandProjection || false,
    canViewMarketingDashboard: manager?.permissions?.canViewMarketingDashboard || false,
    canViewSalesDashboard: manager?.permissions?.canViewSalesDashboard || false,
  });

  React.useEffect(() => {
    setShowModal(isOpen || false);
  }, [isOpen]);

  const handleClose = () => {
    setShowModal(false);
    if (onClose) onClose();
  };

  const handlePermissionToggle = (permission) => {
    setPermissions(prev => ({
      ...prev,
      [permission]: !prev[permission]
    }));
  };

  const handleSave = () => {
    handleClose();
  };

  return (
    <>
      {showModal && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50"
        >
          <div className="relative bg-white rounded-xl shadow-lg p-8 w-full max-w-md mx-auto">
            <button
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-2xl font-bold"
              onClick={handleClose}
              aria-label="Close"
            >
              &times;
            </button>
            <h2 className="text-xl font-bold mb-4 text-gray-800">
              Permissions for {manager?.name || 'User'}
            </h2>
              
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  Permissions
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700 font-medium">Can Download</span>
                    <button
                      onClick={() => handlePermissionToggle('canDownload')}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                        permissions.canDownload ? 'bg-blue-600' : 'bg-gray-200'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          permissions.canDownload ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-gray-700 font-medium">Can View Inventory Dashboard</span>
                    <button
                      onClick={() => handlePermissionToggle('canViewInventoryDashboard')}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                        permissions.canViewInventoryDashboard ? 'bg-blue-600' : 'bg-gray-200'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          permissions.canViewInventoryDashboard ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-gray-700 font-medium">Can View Demand Projection</span>
                    <button
                      onClick={() => handlePermissionToggle('canViewDemandProjection')}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                        permissions.canViewDemandProjection ? 'bg-blue-600' : 'bg-gray-200'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          permissions.canViewDemandProjection ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-gray-700 font-medium">Can View Marketing Dashboard</span>
                    <button
                      onClick={() => handlePermissionToggle('canViewMarketingDashboard')}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                        permissions.canViewMarketingDashboard ? 'bg-blue-600' : 'bg-gray-200'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          permissions.canViewMarketingDashboard ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-gray-700 font-medium">Can View Sales Dashboard</span>
                    <button
                      onClick={() => handlePermissionToggle('canViewSalesDashboard')}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                        permissions.canViewSalesDashboard ? 'bg-blue-600' : 'bg-gray-200'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          permissions.canViewSalesDashboard ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>
              <button
                onClick={handleSave}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded w-full transition-colors"
              >
                Save Permissions
              </button>

          </div>
        </div>
      )}
    </>
  )
};

export default PermissionsForm;