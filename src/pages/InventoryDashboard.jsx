import React from "react";
import FilterAnalytics from "../components/FilterAnalytics";
import MetricCard from "../components/MetricCard";
import { MdOutlineInventory2 } from "react-icons/md";
import LineGraph from "../components/LineGraph";
import BarGraph from "../components/Bargraph";
import MetricTable from "../components/MetricTable";

const inventoryColumns = [
    { label: 'SKU', renderCell: (item) => item.sku },
    { label: 'CATEGORY', renderCell: (item) => item.category },
    { label: 'MATERIAL', renderCell: (item) => item.material },
    { label: 'PLATFORM', renderCell: (item) => item.platform },
    { label: 'REGION', renderCell: (item) => item.region },
    { label: 'ASIN', renderCell: (item) => item.asin },
    { 
      label: 'AVAILABLE', 
      renderCell: (item) => (
        <span className="text-green-600 font-medium">
          {item.available.toLocaleString()}
        </span>
      )
    },
    { label: '30D SALES', renderCell: (item) => item.sales30d.toLocaleString() },
    { label: '7D SALES', renderCell: (item) => item.sales7d.toLocaleString() },
    { 
      label: 'DOS', 
      renderCell: (item) => (
        <span className="text-blue-600 font-medium">
          {item.dos}
        </span>
      )
    },
  ];
  
  const inventoryData = [
    {
      id: '0',
      sku: 'SKU-001',
      category: 'Electronics',
      material: 'Plastic',
      platform: 'Amazon',
      region: 'North America',
      asin: 'B08N5WRWNW',
      available: 1250,
      sales30d: 890,
      sales7d: 210,
      dos: 18.5,
    },
    // ... more inventory data
  ];

const InventoryDashboard = () => {
    return (
        <div>
            <FilterAnalytics />
            <div className="mt-6 flex flex-col gap-4">
                <h1 className="text-2xl font-bold mb-4">Inventory Management</h1>
            </div>
            <div className="flex flex-row gap-4 mb-[4rem]">
                <MetricCard title="Available Inventory" value="12,847" profitLoss={5.2} profitLossText="from last month" icon={<MdOutlineInventory2 />} />
                <MetricCard title="Total Stock Value" value="$2.4M" profitLoss={3.1} profitLossText="from last month" icon={<MdOutlineInventory2 />} />
                <MetricCard title="Low Stock Items" value="47" profitLoss={-2.3} profitLossText="from last month" icon={<MdOutlineInventory2 />} />
                <MetricCard title="Reorder Points" value="23" profitLoss={1.8} profitLossText="from last month" icon={<MdOutlineInventory2 />} />
            </div>
            <div className="mb-[4rem]">
                <LineGraph title="Inventory Levels & Sales Trends" />
            </div>
            <div className="mt-6 flex flex-col gap-4">
                <h1 className="text-2xl font-bold mb-4">Shipment Planning</h1>
                <div className="flex flex-row gap-4 mb-[4rem]">
                    <MetricCard title="Pending Shipments" value="156" profitLoss={8.5} profitLossText="from last month" icon={<MdOutlineInventory2 />} />
                    <MetricCard title="Delivered Today" value="89" profitLoss={12.3} profitLossText="from last month" icon={<MdOutlineInventory2 />} />
                    <MetricCard title="Avg Delivery Time" value="2.4h" profitLoss={-0.5} profitLossText="from last month" icon={<MdOutlineInventory2 />} />
                    <MetricCard title="On-Time Rate" value="94.2%" profitLoss={2.1} profitLossText="from last month" icon={<MdOutlineInventory2 />} />
                </div>
            </div>
            <div className="mb-[4rem]">
                <BarGraph title="Inventory Levels & Sales Trends" />
            </div>
            <div className="mb-[4rem]">
                <MetricTable title="Shipment Optimization Comparison" />
            </div>
        </div>
    );
};

export default InventoryDashboard;