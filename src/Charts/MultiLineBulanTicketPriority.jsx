// import React from 'react';
import ReactApexChart from 'react-apexcharts';
import axios from 'axios';
import { useState, useEffect } from 'react';
import Form from 'react-bootstrap/Form';


const MultiAxisLineChart = () => {
    // D R I V E R
  const [DataPerBulan, setDataPerBulan] = useState([]);

  // D R I V E R
  useEffect(() => {
    const token = sessionStorage.getItem("jwttoken");
     axios.get('https://apipatra.spero-lab.id/api/dashboard/ticket/monthly', { headers: {"Authorization" : `Bearer ${token}`} })
      .then((result) => {
        console.log(result.data.data.months);
        setDataPerBulan(result.data.data.months);
      })
      .catch((error) => console.log(error));
    }, []);

    console.log('data bulanan', DataPerBulan)

    let low = [];
    let medium = [];
    let high = [];
    DataPerBulan.map((el) => {
      low.push(el.priority[0].value);
      medium.push(el.priority[1].value);
      high.push(el.priority[2].value);
    });
    console.log('close : ',low);
    console.log('delete : ', medium);
    console.log('done : ',high);
    
    
  const options = {
    colors : ['#1767B3', '#7AC241', '#EC2028', 'FFB800', '00F9F9', 'AA00E6'],
    stroke: {
      curve: 'smooth',
      // width: 2
    },
    chart: {
      id: 'multi-axis-chart',
      toolbar: {
        show: false,
      },
    },
    xaxis: {
      categories: ['Jan', 'Feb', 'Mar', 'April', 'Mei', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Des'],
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
      data: low,
      yaxisIndex: 1, // Use the secondary Y-Axis
    },
    {
      name: 'Medium',
      type: 'line',
      data: medium,
      yaxisIndex: 2, // Use the secondary Y-Axis
    },
    {
      name: 'High',
      type: 'line',
      data: high,
      yaxisIndex: 3, // Use the secondary Y-Axis
    },
  ];

  return (
    <div className="multi-axis pt-4">
      <ReactApexChart options={options} series={series} type="line" height={250} />
      <div className='title-multi-axis px-5'>
                    <p>Grafik Status Ticket Per Bulan</p>
                    <Form.Select size="sm" aria-label="Default select example" className='select-multi-axis text-white'>
                      <option>Open this select menu</option>
                      <option value="Januari">Januari</option>
                      <option value="Februari">Februari</option>
                      <option value="Maret">Maret</option>
                      <option value="April">April</option>
                      <option value="Mei">Mei</option>
                      <option value="Juni">Juni</option>
                      <option value="Juli">Juli</option>
                      <option value="Agustus">Agustus</option>
                      <option value="September">September</option>
                      <option value="Oktober">Oktober</option>
                      <option value="November">November</option>
                      <option value="Desember">Desember</option>
                    </Form.Select>
                  </div>
    </div>
  );
};

export default MultiAxisLineChart;
