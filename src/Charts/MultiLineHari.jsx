// import React from 'react';
import ReactApexChart from 'react-apexcharts';
import axios from 'axios';
import { useState, useEffect } from 'react';
import Form from 'react-bootstrap/Form';


const MultiAxisLineChart = () => {
    // D R I V E R
  const [Data, setData] = useState([]);

  // D R I V E R
  useEffect(() => {
    const token = sessionStorage.getItem("jwttoken");
     axios.get('https://apipatra.spero-lab.id/api/dashboard/ticket/daily', { headers: {"Authorization" : `Bearer ${token}`} })
      .then((result) => {
        // console.log(result.data.data.days);
        setData(result.data.data.days);
      })
      .catch((error) => console.log(error));
    }, []);

    
    // for(const i in Data){
    //   Data.day = Data[i].map((index) => {
    //       return index + 1;
    //   })
    // }
  // console.log('Data Terbaru', Data);
  let closed = [];
  let deleted = [];
  let done = [];
  let forwarding = [];
  let open = [];
  let process = [];
  let reopen = [];
  Data.map((el) => {
    closed.push(el.status[4].value);
    deleted.push(el.status[6].value);
    done.push(el.status[3].value);
    forwarding.push(el.status[1].value);
    open.push(el.status[0].value);
    process.push(el.status[2].value);
    reopen.push(el.status[5].value);
  });
  // console.log('close : ',closed);
  // console.log('delete : ', deleted);
  // console.log('done : ',done);
  // console.log('forwarding : ',forwarding);
  // console.log('open : ',open);
  // console.log('process : ',process);
  // console.log('reopen : ',reopen);

  // var options = {
  //   series: [{
  //   name: 'series1',
  //   data: [31, 40, 28, 51, 42, 109, 100]
  // }, {
  //   name: 'series2',
  //   data: [11, 32, 45, 32, 34, 52, 41]
  // }],
  //   chart: {
  //   height: 350,
  //   type: 'area'
  // },
  // dataLabels: {
  //   enabled: false
  // },
  // stroke: {
  //   curve: 'smooth'
  // },
  // xaxis: {
  //   type: 'datetime',
  //   categories: ["2018-09-19T00:00:00.000Z", "2018-09-19T01:30:00.000Z", "2018-09-19T02:30:00.000Z", "2018-09-19T03:30:00.000Z", "2018-09-19T04:30:00.000Z", "2018-09-19T05:30:00.000Z", "2018-09-19T06:30:00.000Z"]
  // },
  // tooltip: {
  //   x: {
  //     format: 'dd/MM/yy HH:mm'
  //   },
  // },
  // };
  
  // var options = {
  //   series: [
  //   {
  //     name: "High - 2013",
  //     data: [28, 29, 33, 36, 32, 32, 33]
  //   },
  //   {
  //     name: "Low - 2013",
  //     data: [12, 11, 14, 18, 17, 13, 13]
  //   }
  // ],
  //   chart: {
  //   height: 350,
  //   type: 'line',
  //   dropShadow: {
  //     enabled: true,
  //     color: '#000',
  //     top: 18,
  //     left: 7,
  //     blur: 10,
  //     opacity: 0.2
  //   },
  //   toolbar: {
  //     show: false
  //   }
  // },
  // colors: ['#77B6EA', '#545454'],
  // dataLabels: {
  //   enabled: true,
  // },
  // stroke: {
  //   curve: 'smooth'
  // },
  // title: {
  //   text: 'Average High & Low Temperature',
  //   align: 'left'
  // },
  // grid: {
  //   borderColor: '#e7e7e7',
  //   row: {
  //     colors: ['#f3f3f3', 'transparent'], // takes an array which will be repeated on columns
  //     opacity: 0.5
  //   },
  // },
  // markers: {
  //   size: 1
  // },
  // xaxis: {
  //   categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
  //   title: {
  //     text: 'Month'
  //   }
  // },
  // yaxis: {
  //   title: {
  //     text: 'Temperature'
  //   },
  //   min: 5,
  //   max: 40
  // },
  // legend: {
  //   position: 'top',
  //   horizontalAlign: 'right',
  //   floating: true,
  //   offsetY: -25,
  //   offsetX: -5
  // }
  // };

    const options = {
      colors : ['#1767B3', '#7AC241', '#EC2028', '#FFB800', '#00F9F9', '#AA00E6'],
      stroke: {
        // curve: 'smooth',
        width: 3,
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
      ],
    };

  const series = [
    {
      name: 'Masuk',
      type: 'line',
      data: open,
      yaxisIndex: 1, // Use the secondary Y-Axis
    },
    {
      name: 'Proses',
      type: 'line',
      data: process,
      yaxisIndex: 2, // Use the secondary Y-Axis
    },
    {
      name: 'Closed',
      type: 'line',
      data: closed,
      yaxisIndex: 3, // Use the secondary Y-Axis
    },
    {
      name: 'Forwarding',
      type: 'line',
      data: forwarding,
      yaxisIndex: 4, // Use the secondary Y-Axis
    },
    {
      name: 'Done',
      type: 'line',
      data: done,
      yaxisIndex: 5, // Use the secondary Y-Axis
    },
    {
      name: 'Re-Open',
      type: 'line',
      data: reopen,
      yaxisIndex: 6, // Use the secondary Y-Axis
    },
  ];

  return (
    <div className="multi-axis pt-4">
      <ReactApexChart options={options} series={series} type="line" height={250} />
      <div className='title-multi-axis px-5'>
                    <p>Grafik Per Hari</p>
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
