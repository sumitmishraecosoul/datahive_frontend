import React from 'react';
import { CompactTable } from '@table-library/react-table-library/compact';

const nodes = [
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
  {
    id: '1',
    sku: 'SKU-002',
    category: 'Clothing',
    material: 'Cotton',
    platform: 'Shopify',
    region: 'Europe',
    asin: 'B07FZ8S74R',
    available: 2100,
    sales30d: 1420,
    sales7d: 315,
    dos: 24.8,
  },
  {
    id: '2',
    sku: 'SKU-003',
    category: 'Home & Garden',
    material: 'Metal',
    platform: 'eBay',
    region: 'Asia-Pacific',
    asin: 'B09G9FPHP1',
    available: 850,
    sales30d: 620,
    sales7d: 145,
    dos: 19.2,
  },
  {
    id: '3',
    sku: 'SKU-004',
    category: 'Sports',
    material: 'Plastic',
    platform: 'Amazon',
    region: 'North America',
    asin: 'B08L5Y4Q2N',
    available: 1680,
    sales30d: 980,
    sales7d: 230,
    dos: 26.1,
  },
  {
    id: '4',
    sku: 'SKU-005',
    category: 'Books',
    material: 'Paper',
    platform: 'Amazon',
    region: 'Europe',
    asin: 'B07H8K9XYZ',
    available: 3200,
    sales30d: 2100,
    sales7d: 485,
    dos: 21.7,
  },
];
 
const COLUMNS = [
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

const MetricTable = ({ title }) => {
  const data = { nodes };
  
  const theme = {
    Table: `
      --data-table-library_grid-template-columns: repeat(10, 1fr);
      border: 1px solid #e5e7eb;
      border-radius: 12px;
      overflow: hidden;
      font-family: 'Inter', sans-serif;
    `,
    HeaderCell: `
      background-color: #e5e7eb;
      color: #000000;
      text-align: centre;
      font-weight: 700;
      font-size: 15px;
      padding: 16px;
      border-bottom: 2px solid #e5e7eb;
      letter-spacing: 0.01em;
    `,
    Body: `
      .tr {
        background-color: #fff;
        &:nth-of-type(even) {
          background-color: #f9fafb;
        }
        &:hover {
          background-color: #f1f5f9;
        }
      }
      .td {
        padding: 16px;
        font-size: 15px;
        color: #374151;
        border-bottom: 1px solid #f3f4f6;
        text-align: left;
        vertical-align: middle;
      }
    `,
  };

  return (
    <div className="flex flex-col gap-4 bg-white rounded-xl shadow-md p-4 w-full">
      <div>
        <h1 className="text-2xl font-bold mb-2">{title}</h1>
      </div>
      <div>
        <CompactTable columns={COLUMNS} data={data} theme={theme} />
      </div>
    </div>
  );
};

export default MetricTable;
