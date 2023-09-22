import '../Css/Pages/Ticket.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClipboardList, faArrowRightToBracket, faCar } from '@fortawesome/free-solid-svg-icons';
import ReactApexChart from "react-apexcharts";
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Table from 'react-bootstrap/Table';
import MultiAxisLineChart from '../Charts/MultiLineHari';
import Form from 'react-bootstrap/Form';
import { useState } from 'react';
import { useEffect } from 'react';
import axios from 'axios';
// import ApexCharts from 'apexcharts';
// import Chart from 'apexcharts';





function Ticket ()  {

   // T I C K E T   S U M M A R Y
   const [Priority, setPriority] = useState([]);
   const [Low, setLow] = useState([]);
   const [Medium, setMedium] = useState([]);
   const [High, setHigh] = useState([]);
  //  M A S U K
   const [MasukLow, setMasukLow] = useState([]);
   const [MasukMedium, setMasukMedium] = useState([]);
   const [MasukHigh, setMasukHigh] = useState([]);
   const [TotalMasuk, setTotalMasuk] = useState([]);
  //  F O R W A R D
   const [ForwardLow, setForwardLow] = useState([]);
   const [ForwardMedium, setForwardMedium] = useState([]);
   const [ForwardHigh, setForwardHigh] = useState([]);
   const [TotalForward, setTotalForward] = useState([]);
  //  P R O C E S S
   const [ProcessLow, setProcessLow] = useState([]);
   const [ProcessMedium, setProcessMedium] = useState([]);
   const [ProcessHigh, setProcessHigh] = useState([]);
   const [TotalProcess, setTotalProcess] = useState([]);
  //  R E O P E N
   const [ReopenLow, setReopenLow] = useState([]);
   const [ReopenMedium, setReopenMedium] = useState([]);
   const [ReopenHigh, setReopenHigh] = useState([]);
   const [TotalReopen, setTotalReopen] = useState([]);
  //  D O N E
   const [DoneLow, setDoneLow] = useState([]);
   const [DoneMedium, setDoneMedium] = useState([]);
   const [DoneHigh, setDoneHigh] = useState([]);
   const [TotalDone, setTotalDone] = useState([]);
  //  C L O S E
   const [CloseLow, setCloseLow] = useState([]);
   const [CloseMedium, setCloseMedium] = useState([]);
   const [CloseHigh, setCloseHigh] = useState([]);
   const [TotalClose, setTotalClose] = useState([]);

   useEffect(() => {
    const token = sessionStorage.getItem("jwttoken");
     axios.get('https://apipatra.spero-lab.id/api/dashboard/ticket/summary', { headers: {"Authorization" : `Bearer ${token}`} })
      .then((result) => {
        console.log(result.data.data);  
        setPriority(result.data.data);
        setLow(result.data.data.total_priority.low);
        setMedium(result.data.data.total_priority.medium);
        setHigh(result.data.data.total_priority.high);
        
        // M A S U K
        setMasukLow(result.data.data.status.open.priority[0].value);
        setMasukMedium(result.data.data.status.open.priority[1].value);
        setMasukHigh(result.data.data.status.open.priority[2].value);
        setTotalMasuk(result.data.data.status.open.value);
        // F O R W A R D
        setForwardLow(result.data.data.status.forwarding.priority[0].value);
        setForwardMedium(result.data.data.status.forwarding.priority[1].value);
        setForwardHigh(result.data.data.status.forwarding.priority[2].value);
        setTotalForward(result.data.data.status.forwarding.value);
        // P R O C E S S
        setProcessLow(result.data.data.status.process.priority[0].value);
        setProcessMedium(result.data.data.status.process.priority[1].value);
        setProcessHigh(result.data.data.status.process.priority[2].value);
        setTotalProcess(result.data.data.status.process.value);
        // R E O P E N
        setReopenLow(result.data.data.status.reopen.priority[0].value);
        setReopenMedium(result.data.data.status.reopen.priority[1].value);
        setReopenHigh(result.data.data.status.reopen.priority[2].value);
        setTotalReopen(result.data.data.status.reopen.value);
        // D O N E
        setDoneLow(result.data.data.status.done.priority[0].value);
        setDoneMedium(result.data.data.status.done.priority[1].value);
        setDoneHigh(result.data.data.status.done.priority[2].value);
        setTotalDone(result.data.data.status.done.value);
        // C L O S E
        setCloseLow(result.data.data.status.close.priority[0].value);
        setCloseMedium(result.data.data.status.close.priority[1].value);
        setCloseHigh(result.data.data.status.close.priority[2].value);
        setTotalClose(result.data.data.status.close.value);


        // console.log(setLow - setMedium - setHigh)
      })
      .catch((error) => console.log(error));
  }, []);

  // alert(Priority.length)
  // JQUERY HEADER DONUT
  const chartMasuk = {
    series: [MasukLow, MasukMedium, MasukHigh],
  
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
  const chartForward = {
    series: [ForwardLow, ForwardMedium, ForwardHigh],
  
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
  const chartProcess = {
    series: [ProcessLow, ProcessMedium, ProcessHigh],
  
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
  const chartReopen = {
    series: [ReopenLow, ReopenMedium, ReopenHigh],
  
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
  const chartDone = {
    series: [DoneLow, DoneMedium, DoneHigh],
  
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
  const chartClose = {
    series: [CloseLow, CloseMedium, CloseHigh],
  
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

  // const variable = 2;

  console.log(TotalMasuk)

    return (
      <div className='PageTicket px-5'>
          <div className='page-ticket-header'>
            <div className='ticket-header py-3 px-5 d-flex align-items-center'>
              <div className='d-flex align-items-center gap-3'>
                <div className='count-ticket d-flex align-items-center gap-3'>
                  <FontAwesomeIcon icon={faClipboardList} size='2xl'/>
                  <div>
                    <h1 className='text-blue fwb'>{Priority.total_ticket}</h1>
                    <h1 className='text-blue'>Ticket</h1>
                  </div>
                </div>
                <div className='vr' />
                <div className='ticket-chart d-flex gap-3'>
                  <div className='parent-ticket-border'>
                    <div className='ticket-border' style={{border: "10px solid #1767B3"}}>
                      <h2 className='fwb text-blue'>{Low}</h2>
                    </div>
                    <p className='text-center text-blue'>Low</p>
                  </div>
                  <div className='parent-ticket-border'>
                    <div className='ticket-border' style={{border: "10px solid #7AC241"}}>
                      <h2 className='fwb text-lime'>{Medium}</h2>
                    </div>
                    <p className='text-center text-lime'>Medium</p>
                  </div>
                  <div className='parent-ticket-border'>
                    <div className='ticket-border' style={{border: "10px solid #EC2028"}}>
                      <h2 className='fwb text-red'>{High}</h2>
                    </div>
                    <p className='text-center text-red'>High</p>
                  </div>
                </div>
              </div>
            </div>
            <div className='ticket-header py-3 px-2'>
              <div className='ticket-header-top'>
                {/* <Chart options={options} series={series} type="pie" width="380" /> */}
                <div className='chart-multiple'>
                {TotalMasuk > 1 ? (
                  <ReactApexChart
                  options={chartMasuk.options}
                  series={chartMasuk.series}
                  type="donut"
                />
      ) : (
        <div className='ticket-border' style={{border: "15px solid #1767B3"}}>
                      <h2 className='fwb text-blue'>0</h2>
                    </div>
      )}
                    <div className='hr'/>
                    <div className='status d-flex justify-content-between'>
                      <div className='text-center text-blue'>
                        <h3 className='fwb'>{MasukLow}</h3>
                        <p>Low</p>
                      </div>
                      <div className='text-center text-lime'>
                        <h3 className='fwb'>{MasukMedium}</h3>
                        <p>Medium</p>
                      </div>
                      <div className='text-center text-red'>
                        <h3 className='fwb'>{MasukHigh}</h3>
                        <p>High</p>
                      </div>
                    </div>
                </div>
                <div className='icon-abs text-center text-blue'>
                  <FontAwesomeIcon icon={faArrowRightToBracket} size='xs'/>
                  <p className='sm'>Masuk</p>
                </div>
              </div>
            </div>
            <div className='ticket-header py-3 px-2'>
              <div className='ticket-header-top'>
                {/* <Chart options={options} series={series} type="pie" width="380" /> */}
                <div className='chart-multiple'>
                {TotalForward > 1 ? (
                  <ReactApexChart
                  options={chartForward.options}
                  series={chartForward.series}
                  type="donut"
                />
      ) : (
                    <div className='d-flex justify-content-center py-2'>
                      <div className='ticket-chart-null' style={{border: "15px solid #1767B3"}}>
                        <h2 className='fwb text-blue'>0</h2>
                      </div>
                    </div>
      )}
                    <div className='hr'/>
                    <div className='status d-flex justify-content-between'>
                      <div className='text-center text-blue'>
                        <h3 className='fwb'>{ForwardLow}</h3>
                        <p>Low</p>
                      </div>
                      <div className='text-center text-lime'>
                        <h3 className='fwb'>{ForwardMedium}</h3>
                        <p>Medium</p>
                      </div>
                      <div className='text-center text-red'>
                        <h3 className='fwb'>{ForwardHigh}</h3>
                        <p>High</p>
                      </div>
                    </div>
                </div>
                <div className='icon-abs text-center text-blue'>
                  <FontAwesomeIcon icon={faArrowRightToBracket} size='xs'/>
                  <p className='sm'>Forward</p>
                </div>
              </div>
            </div>
            <div className='ticket-header py-3 px-2'>
              <div className='ticket-header-top'>
                {/* <Chart options={options} series={series} type="pie" width="380" /> */}
                <div className='chart-multiple'>
                {TotalProcess > 1 ? (
                  <ReactApexChart
                  options={chartProcess.options}
                  series={chartProcess.series}
                  type="donut"
                />
      ) : (
                    <div className='d-flex justify-content-center py-2'>
                      <div className='ticket-chart-null' style={{border: "15px solid #1767B3"}}>
                        <h2 className='fwb text-blue'>0</h2>
                      </div>
                    </div>
      )}
                    <div className='hr'/>
                    <div className='status d-flex justify-content-between'>
                      <div className='text-center text-blue'>
                        <h3 className='fwb'>{ProcessLow}</h3>
                        <p>Low</p>
                      </div>
                      <div className='text-center text-lime'>
                        <h3 className='fwb'>{ProcessMedium}</h3>
                        <p>Medium</p>
                      </div>
                      <div className='text-center text-red'>
                        <h3 className='fwb'>{ProcessHigh}</h3>
                        <p>High</p>
                      </div>
                    </div>
                </div>
                <div className='icon-abs text-center text-blue'>
                  <FontAwesomeIcon icon={faArrowRightToBracket} size='xs'/>
                  <p className='sm'>Process</p>
                </div>
              </div>
            </div>
            <div className='ticket-header py-3 px-2'>
              <div className='ticket-header-top'>
                {/* <Chart options={options} series={series} type="pie" width="380" /> */}
                <div className='chart-multiple'>
                {TotalReopen > 1 ? (
                  <ReactApexChart
                  options={chartProcess.options}
                  series={chartProcess.series}
                  type="donut"
                />
      ) : (
                    <div className='d-flex justify-content-center py-2'>
                      <div className='ticket-chart-null' style={{border: "15px solid #1767B3"}}>
                        <h2 className='fwb text-blue'>0</h2>
                      </div>
                    </div>
      )}
                    <div className='hr'/>
                    <div className='status d-flex justify-content-between'>
                      <div className='text-center text-blue'>
                        <h3 className='fwb'>{ReopenLow}</h3>
                        <p>Low</p>
                      </div>
                      <div className='text-center text-lime'>
                        <h3 className='fwb'>{ReopenMedium}</h3>
                        <p>Medium</p>
                      </div>
                      <div className='text-center text-red'>
                        <h3 className='fwb'>{ReopenHigh}</h3>
                        <p>High</p>
                      </div>
                    </div>
                </div>
                <div className='icon-abs text-center text-blue'>
                  <FontAwesomeIcon icon={faArrowRightToBracket} size='xs'/>
                  <p className='sm'>Reopen</p>
                </div>
              </div>
            </div>
            <div className='ticket-header py-3 px-2'>
              <div className='ticket-header-top'>
                {/* <Chart options={options} series={series} type="pie" width="380" /> */}
                <div className='chart-multiple'>
                  {TotalDone > 1 ? (
                  <ReactApexChart
                  options={chartDone.options}
                  series={chartDone.series}
                  type="donut"
                />
      ) : (
                    <div className='d-flex justify-content-center py-2'>
                      <div className='ticket-chart-null' style={{border: "15px solid #1767B3"}}>
                        <h2 className='fwb text-blue'>0</h2>
                      </div>
                    </div>
      )}
                    <div className='hr'/>
                    <div className='status d-flex justify-content-between'>
                      <div className='text-center text-blue'>
                        <h3 className='fwb'>{DoneLow}</h3>
                        <p>Low</p>
                      </div>
                      <div className='text-center text-lime'>
                        <h3 className='fwb'>{DoneMedium}</h3>
                        <p>Medium</p>
                      </div>
                      <div className='text-center text-red'>
                        <h3 className='fwb'>{DoneHigh}</h3>
                        <p>High</p>
                      </div>
                    </div>
                </div>
                <div className='icon-abs text-center text-blue'>
                  <FontAwesomeIcon icon={faArrowRightToBracket} size='xs'/>
                  <p className='sm'>Done</p>
                </div>
              </div>
            </div>
            <div className='ticket-header py-3 px-2'>
              <div className='ticket-header-top'>
                {/* <Chart options={options} series={series} type="pie" width="380" /> */}
                <div className='chart-multiple'>
                {TotalClose > 1 ? (
                  <ReactApexChart
                  options={chartClose.options}
                  series={chartClose.series}
                  type="donut"
                />
      ) : (
                    <div className='d-flex justify-content-center py-2'>
                      <div className='ticket-chart-null' style={{border: "15px solid #1767B3"}}>
                        <h2 className='fwb text-blue'>0</h2>
                      </div>
                    </div>
      )}
                    <div className='hr'/>
                    <div className='status d-flex justify-content-between'>
                      <div className='text-center text-blue'>
                        <h3 className='fwb'>{CloseLow}</h3>
                        <p>Low</p>
                      </div>
                      <div className='text-center text-lime'>
                        <h3 className='fwb'>{CloseMedium}</h3>
                        <p>Medium</p>
                      </div>
                      <div className='text-center text-red'>
                        <h3 className='fwb'>{CloseHigh}</h3>
                        <p>High</p>
                      </div>
                    </div>
                </div>
                <div className='icon-abs text-center text-blue'>
                  <FontAwesomeIcon icon={faArrowRightToBracket} size='xs'/>
                  <p className='sm'>Close</p>
                </div>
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

          <div className='page-ticket-bottom mt-4'>
          <Table responsive>
            <thead className='bg-blue w-100' id='page-ticket-bottom-thead'>
              <tr className='text-center'>
                <th className='text-center'>NO</th>
                <th>ID Ticket</th>
                <th>Title</th>
                <th>Ticket Masuk</th>
                <th>Dateline Ticket</th>
                <th>Kategori</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr className='text-center'>
                <td>1</td>
                <td>5658265</td>
                <td>Tukar Armada</td>
                <td>
                  <p>12 Sept’ 2023</p>
                  <p className='text-red'>11 : 14 WIB</p>
                </td>
                <td>
                  <p>12 Sept’ 2023</p>
                  <p className='text-red'>11 : 14 WIB</p>
                </td>
                <td className='text-blue'>
                  <FontAwesomeIcon icon={faCar} />
                  <p>Kategori 1</p>
                </td>
                <td className='text-blue'>
                  <FontAwesomeIcon icon={faArrowRightToBracket} />
                  <p>Forwarding</p>
                </td>
              </tr>
            </tbody>
          </Table>
          </div>
      </div>
    )
  }
  
  export default Ticket