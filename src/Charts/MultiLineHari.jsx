// import React from 'react';
import ReactApexChart from 'react-apexcharts';
import axios from 'axios';
import { useState, useEffect } from 'react';

const MultiAxisLineChart = () => {
    // D R I V E R
  const [Data, setData] = useState([]);

  // D R I V E R
  useEffect(() => {
    const token = sessionStorage.getItem("jwttoken");
     axios.get('https://apipatra.spero-lab.id/api/dashboard/ticket/daily', { headers: {"Authorization" : `Bearer ${token}`} })
      .then((result) => {
        console.log(result.data.data.days);
        setData(result.data.data.days);
        console.log(setData);
      })
      .catch((error) => console.log(error));
  }, []);

  // const d1 = 

  // const values = Object.value(Data);
  // console.log(values)

  const options = {
    colors : ['#1767B3', '#7AC241', '#EC2028'],
    stroke: {
      curve: 'smooth',
    },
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
      name: 'Low',
      type: 'line',
      data: [1, 2, 1, 2, 1, 1, 0, 0, 1, 1, 1, 0, 0, 1, 0, 2, 1, 0, 0, 1, 0, 1, 1, 0, 2, 0, 1, 0, 1, 1],
      yaxisIndex: 1, // Use the secondary Y-Axis
    },
    {
      name: 'Medium',
      type: 'line',
      data: [ 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 29, 0, 0, 0, 0, 0, 0, 0, 0],
      yaxisIndex: 2, // Use the secondary Y-Axis
    },
    {
      name: 'High',
      type: 'line',
      data: [2, 1, 0, 0, 1, 0, 1, 1, 0, 2, 0, 1, 0, 1, 1, 1, 2, 1, 2, 1, 1, 0, 0, 1, 1, 1, 0, 0, 1, 0],
      yaxisIndex: 3, // Use the secondary Y-Axis
    },
  ];

  return (
    <div className="multi-axis-line-chart mt-5">
      <ReactApexChart options={options} series={series} type="line" height={250} />
    </div>
  );
};

export default MultiAxisLineChart;
