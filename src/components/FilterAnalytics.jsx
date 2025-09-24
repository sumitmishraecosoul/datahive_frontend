import React, { useState } from 'react'
import { CiFilter } from "react-icons/ci";
import Dropdown from './Dropdown';

const FilterAnalytics = () => {
  const filterOptions = {
    sku: [
      { value: 'all', label: 'All SKUs' },
      { value: 'sku001', label: 'SKU-001' },
      { value: 'sku002', label: 'SKU-002' },
      { value: 'sku003', label: 'SKU-003' },
      { value: 'sku004', label: 'SKU-004' },
      { value: 'sku005', label: 'SKU-005' },
    ],
    category: [
      { value: 'all', label: 'All Categories' },
      { value: 'electronics', label: 'Electronics' },
      { value: 'clothing', label: 'Clothing' },
      { value: 'home', label: 'Home & Garden' },
      { value: 'sports', label: 'Sports & Outdoors' },
      { value: 'books', label: 'Books' },
    ],
    material: [
      { value: 'all', label: 'All Materials' },
      { value: 'plastic', label: 'Plastic' },
      { value: 'metal', label: 'Metal' },
      { value: 'fabric', label: 'Fabric' },
      { value: 'wood', label: 'Wood' },
      { value: 'glass', label: 'Glass' },
    ],
    platform: [
      { value: 'all', label: 'All Platforms' },
      { value: 'amazon', label: 'Amazon' },
      { value: 'flipkart', label: 'Flipkart' },
      { value: 'myntra', label: 'Myntra' },
      { value: 'nykaa', label: 'Nykaa' },
      { value: 'blinkit', label: 'Blinkit' },
    ],
    region: [
      { value: 'all', label: 'All Regions' },
      { value: 'north', label: 'Asia' },
      { value: 'south', label: 'Europe' },
      { value: 'east', label: 'North America' },
      { value: 'west', label: 'South America' },
      { value: 'central', label: 'Australia' },
    ],
    asin: [
      { value: 'all', label: 'All ASINs' },
      { value: 'asin001', label: 'BEIOPHFWNCVC' },
      { value: 'asin002', label: 'FHEOINCKWCFO' },
      { value: 'asin003', label: 'GEYWBYCJLUV' },
      { value: 'asin004', label: 'BNGIPMNDUOY' },
      { value: 'asin005', label: 'BKPRFQATMMW' },
    ],
  };

  const filterConfig = [
    { key: 'sku', label: 'SKU', placeholder: 'All SKUs' },
    { key: 'category', label: 'Category', placeholder: 'All Categories' },
    { key: 'material', label: 'Material', placeholder: 'All Materials' },
    { key: 'platform', label: 'Platform', placeholder: 'All Platforms' },
    { key: 'region', label: 'Region', placeholder: 'All Regions' },
    { key: 'asin', label: 'ASIN', placeholder: 'All ASINs' },
  ];

  const [selectedFilters, setSelectedFilters] = useState({});

  const handleFilterChange = (filterKey, selectedOption) => {
    setSelectedFilters(prev => ({
      ...prev,
      [filterKey]: selectedOption
    }));
  };

  return (
    <div className='bg-white p-6 rounded-lg shadow-lg border border-gray-200'>
      <div className='flex flex-row items-center gap-3 mb-6'>
        <div className='p-2 bg-blue-50 rounded-lg'>
          <CiFilter size={24} color='#3b82f6' />
        </div>
        <h1 className='text-xl font-bold text-gray-800'>Filters</h1>
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4'>
        {filterConfig.map((filter) => (
          <Dropdown
            key={filter.key}
            label={filter.label}
            options={filterOptions[filter.key]}
            placeholder={filter.placeholder}
            value={selectedFilters[filter.key] || null}
            onChange={(option) => handleFilterChange(filter.key, option)}
            className="min-w-0"
          />
        ))}
      </div>

      <div className='mt-6 pt-4 border-t border-gray-200'>
        <div className='flex justify-between items-center'>
          <div className='text-sm text-gray-500'>
            {Object.keys(selectedFilters).filter(key => selectedFilters[key]).length} filters applied
          </div>
          <button
            onClick={() => setSelectedFilters({})}
            className='text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors'
          >
            Clear All Filters
          </button>
        </div>
      </div>
    </div>
  )
}

export default FilterAnalytics