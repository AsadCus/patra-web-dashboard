// import React from 'react';
import ReactApexChart from 'react-apexcharts';

const MultiAxisLineChart = () => {


  const options = {
    chart: {
      id: 'multi-axis-chart',
      toolbar: {
        show: false,
      },
    },
    xaxis: {
      categories: ['1', '2', '3', '4', '5', '6', '7','8','9','10','11','12','13','14','15','16','17','18','19','20','21','22','23','24','25','26','27','28','29','30'],
    },
    yaxis: [
      {
        title: {
          text: 'Primary Y-Axis',
        },
      },
      {
        opposite: true,
        title: {
          text: 'Secondary Y-Axis',
        },
      },
    ],
  };

  const series = [
    {
      name: 'Data',
      type: 'line',
      data: [30, 40, 45, 50, 49, 60, 70, 45,65,34,56,45,85,23,90,11,3,45,67,89,45,76,23,98,12,56,78,34,56,67],
      // data: [{Data}],
    },
    {
      name: 'Series 2',
      type: 'line',
      data: [25, 20, 30, 40, 35, 42, 50],
      yaxisIndex: 1, // Use the secondary Y-Axis
    },
  ];

  return (
    <div className="multi-axis-line-chart">
      <ReactApexChart options={options} series={series} type="line" height={250} />
    </div>
  );
};

export default MultiAxisLineChart;
