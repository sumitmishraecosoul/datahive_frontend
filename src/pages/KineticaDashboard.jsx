import React, { useState } from "react";
import KineticaSidebar from "../components/KineticaSidebar";
import KineticaNavbar from "../components/KineticaNavbar";
import InventoryDashboard from "./InventoryDashboard";
import MarketingDashboard from "./MarketingDashboard";
import SalesDashboard from "./SalesDashboard";
import DemandProjection from "./DemandProjection";

const KineticaDashboard = () => {
    const [activePage, setActivePage] = useState('inventory');

    const handlePageChange = (pageId) => {
        setActivePage(pageId);
    };

    const renderPageContent = () => {
        switch (activePage) {
            case 'inventory':
                return <InventoryDashboard />;
            case 'marketing':
                return <MarketingDashboard />;
            case 'sales':
                return <SalesDashboard />;
            case 'demand':
                return <DemandProjection />;
            default:
                return <InventoryDashboard />;
        }
    };

    return (
        <div className="flex h-screen overflow-hidden">
            <KineticaSidebar activePage={activePage} onPageChange={handlePageChange} />
            <div className="flex-1 flex flex-col overflow-hidden">
                <KineticaNavbar />
                <div className="flex-1 overflow-y-auto bg-gray-50 p-6">
                    {renderPageContent()}
                </div>
            </div>
        </div>
    );
};

export default KineticaDashboard;