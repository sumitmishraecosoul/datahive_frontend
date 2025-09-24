import React, { useEffect } from 'react';
import ApexCharts from 'apexcharts';

const BarGraph = ({ title }) => {
  useEffect(() => {
    let options = {
      chart: {
        type: 'bar',
        height: 350,
        toolbar: { show: false }
      },
      plotOptions: {
        bar: {
          horizontal: false,
          borderRadius: 10,
          distributed: true,
          columnWidth: '45%'
        }
      },
      colors: ['#F54927', '#F5FF00', '#11EE3D', '#0FAAF2'],
      dataLabels: {
        enabled: true,
        position: 'top',
        formatter: (val) => val.toLocaleString(),
        style: {
          fontSize: '12px',
          colors: ['#333']
        }
      },
      xaxis: {
        categories: ['Calculated', 'Case Opt.', 'Pallet Opt.', 'Proposed'],
        labels: { style: { fontSize: '15px' } }
      },
      series: [{
        data: [3890, 4200, 4800, 4500]
      }],
      legend: { show: false },
      grid: { show: false }
    };

    const chart = new ApexCharts(document.querySelector('#chart'), options);
    chart.render();

    return () => chart.destroy();
  }, []);

  return (
    <div className="flex flex-col gap-4 bg-white rounded-xl shadow-md p-4 w-full">
      <div>
        <h1 className="text-2xl font-bold">{title}</h1>
      </div>
      <div>
        <div id="chart"></div>
      </div>
    </div>
  );
};

export default BarGraph;
