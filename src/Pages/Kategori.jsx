import '../Css/Pages/Kategori.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCar } from '@fortawesome/free-solid-svg-icons';
import ReactApexChart from "react-apexcharts";
import { Bar } from "react-chartjs-2";

import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
// import Table from 'react-bootstrap/Table';
import Form from 'react-bootstrap/Form';

import MultiAxisLineChart from '../Charts/MultiLineHari';


import { useEffect, useState } from 'react';
import axios from 'axios';


function Kategori ()  {
  const [data, setdata] = useState([]);
  const grafik = data.priority; 

  const [dataPerHari, setdataPerHari] = useState([]);
     // Kategori
  useEffect(() => {
    const token = sessionStorage.getItem("jwttoken");
     axios.get('https://apipatra.spero-lab.id/api/dashboard/ticket/category', { headers: {"Authorization" : `Bearer ${token}`} })
      .then((result) => {
        console.log(result.data.data);
        setdata(result.data.data);
      })
      .catch((error) => console.log(error));
  }, []);
    // D A T A   P E R H A R I
  useEffect(() => {
    const token = sessionStorage.getItem("jwttoken");
     axios.get('https://apipatra.spero-lab.id/api/dashboard/ticket/category-today', { headers: {"Authorization" : `Bearer ${token}`} })
      .then((result) => {
        console.log(result.data.data);
        setdataPerHari(result.data.data);
      })
      .catch((error) => console.log(error));
  }, []);

  // T I C K E T
  const [Ticket, setTicket] = useState([]);
  useEffect(() => {
    const token = sessionStorage.getItem("jwttoken");
     axios.get('https://apipatra.spero-lab.id/api/dashboard/ticket', { headers: {"Authorization" : `Bearer ${token}`} })
      .then((result) => {
        console.log(result.data.data);
        setTicket(result.data.data);
      })
      .catch((error) => console.log(error));
  }, []);

// console.log(data)

//   {data.map((item, index) => (
//     <div className='list-chart-top' key={index}>
//     </div>
// ))}
//   var dataLabel = setdataPerHari
  // console.log()


    // JQUERY HEADER DONUT
  const chartData = {
    // series: [data[0].priority.low,data[0].priority.medium,data[0].priority.high],
    series: [28,32,26],
  
    options: {
      chart: { type: "donut" },
      legend: { show: false },
      dataLabels: { enabled: false },
      tooltip: { enabled: false },
      fill: { colors: [ "#1767B3", "#7AC241", "#EC2028"] },
      states: {
        hover: { filter: { type: "darken", value: 0.75 } },
        active: { filter: { type: "none", value: 0 } }
      },
      stroke: { width: 0 },
      plotOptions: {
        pie: {
          expandOnClick: true,
          donut: {
            size: "65%",
            labels: {
              show: true,
              name: { show: false },
              total: {
                show: true,
                showAlways: true,
                formatter: function (w) {
                  const totals = w.globals.seriesTotals;
  
                  const result = totals.reduce((a, b) => a + b);
  
                  return (result);
                }
              }
            }
          }
        }
      }
    }
  };

  // Sample data values
//   const dataConsole = data;
//   console.log(dataConsole)
//   const dataChart = [data.priority.low, data.priority.medium, data.priority.high];

//   // Generate dataChart labels using a variable
//   const labels = dataChart.map((value, index) => `Data Point ${index + 1}: ${value}`);

//   // ApexCharts options
//   const options = {
//     labels: labels,
//   };
  
    return (
      <div className='PageKategori px-5'>
        <div className='parent-chart-kategori'>
        {data.map((item, index) => (
            <div className='list-chart-top' key={index}>
                <div className='px-3 py-2 kategori-status-chart d-flex align-items-center gap-2 text-blue'>
                    <FontAwesomeIcon icon={faCar} />
                    <p>{item.name}</p>
                </div>
                <div className='px-3 py-2 chart-multiple-kategori d-flex align-items-center mt-2'>
                    {/* <ReactApexChart options={options} series={series} type="donut" /> */}
                    <ReactApexChart options={chartData.options} series={chartData.series} type="donut" />
                    <div className='text-nowrap'>
                        <h2 className='text-blue'><span className='fwb'>{item.priority.low}</span> Low</h2>
                        <h2 className='text-lime'><span className='fwb'>{item.priority.medium}</span> Medium</h2>
                        <h2 className='text-red'><span className='fwb'>{item.priority.high}</span> High</h2>
                    </div>
                </div>
                    <div className='hr' />
                <div>
                <div className='px-3 py-2 '>
                    <Bar
                    data={{
                        // Name of the variables on x-axies for each bar
                        labels: ["Open", "Forward", "Proses", "Reopen", "Done", "Closed"],
                        datasets: [
                        {
                            // Label for bars
                            // label: "total count/value",
                            // Data or value of your each variable
                            data: [
                                item.status.open,
                                item.status.forwarding,
                                item.status.process,
                                item.status.reopen,
                                item.status.done,
                                item.status.closed,
                            ],
                            // Color of each bar
                            // backgroundColor: ["aqua", "green", "red", "yellow"],
                            backgroundColor: ["blue"],
                            // Border color of each bar
                            // borderColor: ["aqua", "green", "red", "yellow"],
                            // borderWidth: 0.25,
                        },
                        ],
                    }}
                    // Height of graph
                    height={175}
                    options={{
                        maintainAspectRatio: false,
                        scales: {
                        yAxes: [
                            {
                            ticks: {
                                // The y-axis value will start from zero
                                beginAtZero: true,
                            },
                            },
                        ],
                        },
                        legend: {
                        labels: {
                            fontSize: 2,
                        },
                        },
                    }}
                    />
                </div>
                </div>
            </div>
        ))}
        </div>

        <div className='chart-middle-kategori mt-4'>
            <div className='list-chart-top'>
            <div className='px-3 py-2 '>
                    <Bar
                    data={{
                        // Name of the variables on x-axies for each bar
                        labels: ["Kategori-1", "Kategori-2", "Kategori-3", "Kategori-4", "Kategori-5", "Kategori-6", "Kategori-7", "Kategori-8", "Kategori-9", "Kategori-10",],
                        datasets: [
                        {
                            // Label for bars
                            // label: "total count/value",
                            // Data or value of your each variable
                            data: [210, 150, 150, 500, 450, 350, 300, 600, 260, 430],
                            // Color of each bar
                            // backgroundColor: ["aqua", "green", "red", "yellow"],
                            backgroundColor: ["blue"],
                            // Border color of each bar
                            // borderColor: ["aqua", "green", "red", "yellow"],
                            // borderWidth: 0.25,
                        },
                        ],
                    }}
                    // Height of graph
                    height={175}
                    options={{
                        maintainAspectRatio: false,
                        scales: {
                        yAxes: [
                            {
                            ticks: {
                                // The y-axis value will start from zero
                                beginAtZero: true,
                            },
                            },
                        ],
                        },
                        legend: {
                        labels: {
                            fontSize: 2,
                        },
                        },
                    }}
                    />
                </div>
            </div>
        </div>

        <div className='page-ticket-middle mt-4'>
            <Row>
            <Col sm={6}>
              <div className='total-laporan-ticket'>
                <div className='multi-axis pt-4'>
                  <MultiAxisLineChart/>
                  <div className='title-multi-axis px-5'>
                    <p>Grafik Priority Ticket Per Bulan</p>
                    <Form.Select size="sm" aria-label="Default select example" className='select-multi-axis text-white'>
                      <option>Open this select menu</option>
                      <option value="1">One</option>
                      <option value="2">Two</option>
                      <option value="3">Three</option>
                    </Form.Select>
                  </div>
                </div>
              </div>
              </Col>
              <Col sm={6}>
              <div className='total-laporan-ticket'>
                <div className='multi-axis pt-4'>
                  <MultiAxisLineChart/>
                  <div className='title-multi-axis px-5'>
                    <p>Grafik Priority Ticket Per Bulan</p>
                    <Form.Select size="sm" aria-label="Default select example" className='select-multi-axis text-white'>
                      <option>Open this select menu</option>
                      <option value="1">One</option>
                      <option value="2">Two</option>
                      <option value="3">Three</option>
                    </Form.Select>
                  </div>
                </div>
              </div>
              </Col>
              <Col sm={12} className='mt-3 total-laporan py-3 px-5' id='col-list-status'>
                <div className='list-status gap-1'>
                  <div className='rectangle bg-blue'></div>
                  <p>Masuk</p>
                </div>
                <div className='list-status gap-1'>
                  <div className='rectangle bg-lime'></div>
                  <p>Proses</p>
                </div>
                <div className='list-status gap-1'>
                  <div className='rectangle bg-red'></div>
                  <p>Closed</p>
                </div>
                <div className='list-status gap-1'>
                  <div className='rectangle bg-orange'></div>
                  <p>Forwarding</p>
                </div>
                <div className='list-status gap-1'>
                  <div className='rectangle bg-cyan'></div>
                  <p>Done</p>
                </div>
                <div className='list-status gap-1'>
                  <div className='rectangle bg-purple'></div>
                  <p>Reopen</p>
                </div>
              </Col>
            </Row>
            <Row className='mt-4'>
            <Col sm={6}>
              <div className='total-laporan-ticket'>
                <div className='multi-axis pt-4'>
                  <MultiAxisLineChart/>
                  <div className='title-multi-axis px-5'>
                    <p>Grafik Priority Ticket Per Bulan</p>
                    <Form.Select size="sm" aria-label="Default select example" className='select-multi-axis text-white'>
                      <option>Open this select menu</option>
                      <option value="1">One</option>
                      <option value="2">Two</option>
                      <option value="3">Three</option>
                    </Form.Select>
                  </div>
                </div>
              </div>
              </Col>
              <Col sm={6}>
              <div className='total-laporan-ticket'>
                <div className='multi-axis pt-4'>
                  <MultiAxisLineChart/>
                  <div className='title-multi-axis px-5'>
                    <p>Grafik Priority Ticket Per Bulan</p>
                    <Form.Select size="sm" aria-label="Default select example" className='select-multi-axis text-white'>
                      <option>Open this select menu</option>
                      <option value="1">One</option>
                      <option value="2">Two</option>
                      <option value="3">Three</option>
                    </Form.Select>
                  </div>
                </div>
              </div>
              </Col>
              <Col sm={12} className='mt-3 total-laporan py-3 px-5' id='col-list-status'>
                <div className='list-status gap-1'>
                  <div className='rectangle bg-blue'></div>
                  <p>Low</p>
                </div>
                <div className='list-status gap-1'>
                  <div className='rectangle bg-lime'></div>
                  <p>Medium</p>
                </div>
                <div className='list-status gap-1'>
                  <div className='rectangle bg-red'></div>
                  <p>High</p>
                </div>
              </Col>
            </Row>
          </div>
      </div>
    )
  }
  
  export default Kategori