// import React, { Component } from 'react';

import Row from 'react-bootstrap/Row';
// import Button from 'react-bootstrap/Button';

// import { componentDidMount } from "react"
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
// import Container from 'react-bootstrap/Container';
import '../Css/Pages/Main.css';
import '../Css/Font.css'; 

import PieChartMasuk from '../Charts/PieChartMasuk';
import PieChartForwarding from '../Charts/PieChartForwarding';
import PieChartProses from '../Charts/PieChartProses';
import PieChartReopen from '../Charts/PieChartReopen';
import PieChartDone from '../Charts/PieChartDone';
import PieChartClosed from '../Charts/PieChartClosed';

import MultiLineChart from '../Charts/MultiLineHari';

// import AutoRefreshPage from '../Pages/AutoRefresh';

// Font Awesome
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRightToBracket} from '@fortawesome/free-solid-svg-icons';
// import { faArrowRightToBracket, faShare, faCheck, faShield } from '@fortawesome/free-solid-svg-icons';

import TotalLaporan from '../../public/Images/total-laporan.png';
import TotalDivisi from '../../public/Images/total-divisi.png';
import TotalDriver from '../../public/Images/helm-icon.png';
import TotalTeknisi from '../../public/Images/total-teknisi.png';

// import FlatList from 'flatlist-react';


import { useEffect, useState } from 'react';
import axios from 'axios';
// import { Data } from '@react-google-maps/api';


// import {PieChartMasuk} from 'chart.js';
// import { Doughnut } from 'react-chartjs-2';



function Main ()  {
  // T I C K E T   S U M M A R Y
  const [posts, setPosts] = useState([]);
  const [priority, setPriority] = useState([]);
  const [open, setOpen] = useState([]);
  const [Forwarding, setForwarding] = useState([]);
  const [Proses, setProses] = useState([]);
  const [Reopen, setReopen] = useState([]);
  const [Done, setDone] = useState([]);
  const [Close, setClose] = useState([]);

  // D R I V E R
  const [Driver, setDriver] = useState([]);
  const [DriverList, setDriverList] = useState([]);
  
  // P R O C E S S   O W N E R
  const [Po, setPo] = useState([]);
  const [PoList, setPoList] = useState([]);


  // T I C K E T   S U M M A R Y
  useEffect(() => {
    const token = sessionStorage.getItem("jwttoken");
     axios.get('https://apipatra.spero-lab.id/api/dashboard/ticket/summary', { headers: {"Authorization" : `Bearer ${token}`} })
      .then((result) => {
        console.log(result.data.data);
        setPosts(result.data.data);
        setPriority(result.data.data.total_priority);
        setOpen(result.data.data.status.open);
        setForwarding(result.data.data.status.forwarding);
        setProses(result.data.data.status.process);
        setReopen(result.data.data.status.reopen);
        setDone(result.data.data.status.done);
        setClose(result.data.data.status.closed);
      })
      .catch((error) => console.log(error));
  }, []);

  // D R I V E R
  useEffect(() => {
    const token = sessionStorage.getItem("jwttoken");
     axios.get('https://apipatra.spero-lab.id/api/dashboard/driver', { headers: {"Authorization" : `Bearer ${token}`} })
      .then((result) => {
        console.log(result.data.data);
        setDriver(result.data.data);
        setDriverList(result.data.data.drivers)
        console.log(setDriverList);
      })
      .catch((error) => console.log(error));
  }, []);

  // P R O C E S S   O W N E R
  useEffect(() => {
    const token = sessionStorage.getItem("jwttoken");
     axios.get('https://apipatra.spero-lab.id/api/dashboard/process-owner', { headers: {"Authorization" : `Bearer ${token}`} })
      .then((result) => {
        console.log(result.data.data);
        setPo(result.data.data);
        setPoList(result.data.data.process_owner)
      })
      .catch((error) => console.log(error));
  }, []);



    return (    
      <div className='PageMain px-5'>
        {/* <AutoRefreshPage /> */}
         <div id='row-main'>
          <div className='grid-top-main py-3 px-2'>
            <div className='total-laporan p-3'>
              <div className='header-tl d-flex align-items-center gap-1 py-2'>
                <img className='TotalLaporan' src={TotalLaporan} alt="TotalLaporan" />
                <div className='htl-desc'>
                  <h3 className='mb-0 fwb'>
                    {posts.total_ticket}
                  </h3>
                  <p className='mb-0'>Ticket</p>
                </div>
              </div>
              <Row className='laporan text-center'>
                <Col className='px-1 mt-3' sm={4}>
                <h2 className='text-blue'>{priority.low}</h2>
                {/* <h2 className='text-blue'>{JSON.stringify(posts.total_priority.low)}</h2> */}
                  <p>Low</p>
                </Col>
                <Col className='px-1 mt-3' sm={4}>
                  <h2 className='text-blue'>{priority.medium}</h2>
                  <p>Medium</p>
                </Col>
                <Col className='px-1 mt-3' sm={4}>
                  <h2 className='text-blue'>{priority.high}</h2>
                  <p>High</p>
                </Col>
              </Row>
            </div>
          </div>
          <div className='grid-top-main py-3 px-2'>
            <div className='total-laporan p-3'>
              <div className='header-tl d-flex align-items-center gap-1 py-2' id='total-divisi'>
                <img className='TotalDivisi' src={TotalDivisi} alt="TotalDivisi" />
                <div className='htl-desc'>
                  <h3 className='mb-0'>{Po.count}</h3>
                  <p className='mb-0'>Proses Owner</p>
                </div>
              </div>
              <div className='laporan text-center d-flex justify-content-center gap-3 mt-3'>
                <div className='px-1 '>
                  <p>Online</p>
                  <h2 className='text-lime'>546</h2>
                </div>
                <div className="vl"></div>
                <div className='px-1 '>
                  <p>Offline</p>
                  <h2 className='text-lime'>546</h2>
                </div>
              </div>
            </div>
          </div>
          <div className='grid-top-main py-3 px-2'>
            <div className='total-laporan p-3'>
              <div className='header-tl d-flex align-items-center gap-1 py-2' id='total-driver'>
                <img className='TotalDriver' src={TotalDriver} alt="TotalDriver" />
                <div className='htl-desc'>
                  <h3 className='mb-0'>{Driver.count}</h3>
                  <p className='mb-0'>Total Driver</p>
                </div>
              </div>
              <div className='laporan text-center d-flex justify-content-center gap-3 mt-3'>
                <div className='px-1 '>
                  <p>Online</p>
                  <h2 className='text-lime'>546</h2>
                </div>
                <div className="vl"></div>
                <div className='px-1 '>
                  <p>Offline</p>
                  <h2 className='text-lime'>546</h2>
                </div>
              </div>
            </div>
          </div>
          <div className='grid-top-main py-3 px-2'>
            <div className='total-laporan p-3'>
              <div className='header-tl d-flex align-items-center gap-1 py-2' id='total-teknisi'>
                <img className='TotalTeknisi' src={TotalTeknisi} alt="TotalTeknisi" />
                <div className='htl-desc'>
                  <h3 className='mb-0'>2345</h3>
                  <p className='mb-0'>Customer</p>
                </div>
              </div>
              <div className='laporan text-center d-flex justify-content-center gap-3 mt-3'>
                <div className='px-1 '>
                  <p>Aktif</p>
                  <h2 className='text-lime'>546</h2>
                </div>
                <div className="vl"></div>
                <div className='px-1 '>
                  <p>Tidak Aktif</p>
                  <h2 className='text-lime'>546</h2>
                </div>
              </div>
            </div>
          </div>
          <div className='grid-top-main py-3 px-2'>
            <div className='circle-masuk py-3 px-5'>
              <div className='foreach-chart'>
                <div className='chart-doughnut'>
                <PieChartMasuk />
                <FontAwesomeIcon className='icon-doughnut' icon={faArrowRightToBracket} />
                </div>
                <div className='circle-desc'>
                  <p><span className='fwb'>{open.value}</span> <br/>Masuk</p>
                  <p></p>
                </div>
              </div>
              <div className='foreach-chart'>
                <div className='chart-doughnut'>
                <PieChartForwarding />
                <FontAwesomeIcon className='icon-doughnut' icon={faArrowRightToBracket} />
                </div>
                <div className='circle-desc'>
                  <p><span className='fwb'>{Forwarding.value}</span> <br/>Forwarding</p>
                  <p></p>
                </div>
              </div>
              <div className='foreach-chart'>
                <div className='chart-doughnut'>
                <PieChartProses />
                <FontAwesomeIcon className='icon-doughnut' icon={faArrowRightToBracket} />
                </div>
                <div className='circle-desc'>
                  <p><span className='fwb'>{Proses.value}</span> <br/>Process</p>
                  <p></p>
                </div>
              </div>
              <div className='foreach-chart'>
                <div className='chart-doughnut'>
                <PieChartReopen />
                <FontAwesomeIcon className='icon-doughnut' icon={faArrowRightToBracket} />
                </div>
                <div className='circle-desc'>
                  <p><span className='fwb'>{Reopen.value}</span> <br/>Re-Open</p>
                  <p></p>
                </div>
              </div>
              <div className='foreach-chart'>
                <div className='chart-doughnut'>
                <PieChartDone />
                <FontAwesomeIcon className='icon-doughnut' icon={faArrowRightToBracket} />
                </div>
                <div className='circle-desc'>
                  <p><span className='fwb'>{Done.value}</span> <br/>Done</p>
                  <p></p>
                </div>
              </div>
              <div className='foreach-chart'>
                <div className='chart-doughnut'>
                <PieChartClosed />
                <FontAwesomeIcon className='icon-doughnut' icon={faArrowRightToBracket} />
                </div>
                <div className='circle-desc'>
                  <p><span className='fwb'>{Close.value}</span> <br/>Closed</p>
                  <p></p>
                </div>
              </div>
            </div>
          </div>
          <div className='grid-top-main py-3 px-2'>
            <div className='total-laporan p-3'>
              <div className='header-main-bottom py-3 bg-lime fw-bold mb-2'>
                <p className='md'>Process Owner</p>
                <p className='md text-center'>Date</p>
              </div>
              <ol className='list-detail'>
              {/* {PoList.map((item, id) => (
                  <li key={id}>
                    <div className='foreach-header-main-bottom py-3 px-3 text-black fw-normal'>
                      <div className='status-parent d-flex justify-content-start align-items-center mb-2'>
                        <div className='d-flex align-items-center gap-3'>
                          <div className='circle-status bg-lime text-center'></div>
                          </div>
                          <div>
                            <p className='sm text-start ms-1'>{item.name}</p>
                          </div>
                        </div>
                        <div className='text-end'>
                          <p className='sm fw-bolder'>{item.email}</p>
                          <p className='sm'>13:23 WIB</p>
                        </div>
                    </div>
                  </li>
                ))} */}
                    <li>
                      <div className='foreach-header-main-bottom py-3 px-3 text-black fw-normal'>
                        <div className='status-parent d-flex justify-content-start align-items-center mb-2'>
                          <div className='d-flex align-items-center gap-3'>
                            <div className='circle-status bg-lime text-center'></div>
                            </div>
                            <div>
                              <p className='sm text-start ms-1'>Divisi Lorem Ipsum</p>
                            </div>
                          </div>
                          <div className='text-end'>
                            <p className='sm fw-bolder'>15-09-2023</p>
                            <p className='sm'>13:23 WIB</p>
                          </div>
                      </div>
                    </li>
                    <li>
                      <div className='foreach-header-main-bottom py-3 px-3 text-black fw-normal'>
                        <div className='status-parent d-flex justify-content-start align-items-center mb-2'>
                          <div className='d-flex align-items-center gap-3'>
                            <div className='circle-status bg-red text-center'></div>
                            </div>
                            <div>
                              <p className='sm text-start ms-1'>Divisi Lorem Ipsum Dolor Sit Amet</p>
                            </div>
                          </div>
                          <div className='text-end'>
                            <p className='sm fw-bolder'>15-09-2023</p>
                            <p className='sm'>13:23 WIB</p>
                          </div>
                      </div>
                    </li>
                    <li>
                      <div className='foreach-header-main-bottom py-3 px-3 text-black fw-normal'>
                        <div className='status-parent d-flex justify-content-start align-items-center mb-2'>
                          <div className='d-flex align-items-center gap-3'>
                            <div className='circle-status bg-lime text-center'></div>
                            </div>
                            <div>
                              <p className='sm text-start ms-1'>Divisi Lorem Ipsum</p>
                            </div>
                          </div>
                          <div className='text-end'>
                            <p className='sm fw-bolder'>15-09-2023</p>
                            <p className='sm'>13:23 WIB</p>
                          </div>
                      </div>
                    </li>
                    <li>
                      <div className='foreach-header-main-bottom py-3 px-3 text-black fw-normal'>
                        <div className='status-parent d-flex justify-content-start align-items-center mb-2'>
                          <div className='d-flex align-items-center gap-3'>
                            <div className='circle-status bg-lime text-center'></div>
                            </div>
                            <div>
                              <p className='sm text-start ms-1'>Divisi Lorem Ipsum</p>
                            </div>
                          </div>
                          <div className='text-end'>
                            <p className='sm fw-bolder'>15-09-2023</p>
                            <p className='sm'>13:23 WIB</p>
                          </div>
                      </div>
                    </li>
                    <li>
                      <div className='foreach-header-main-bottom py-3 px-3 text-black fw-normal'>
                        <div className='status-parent d-flex justify-content-start align-items-center mb-2'>
                          <div className='d-flex align-items-center gap-3'>
                            <div className='circle-status bg-red text-center'></div>
                            </div>
                            <div>
                              <p className='sm text-start ms-1'>Divisi Lorem Ipsum</p>
                            </div>
                          </div>
                          <div className='text-end'>
                            <p className='sm fw-bolder'>15-09-2023</p>
                            <p className='sm'>13:23 WIB</p>
                          </div>
                      </div>
                    </li>
                    <li>
                      <div className='foreach-header-main-bottom py-3 px-3 text-black fw-normal'>
                        <div className='status-parent d-flex justify-content-start align-items-center mb-2'>
                          <div className='d-flex align-items-center gap-3'>
                            <div className='circle-status bg-lime text-center'></div>
                            </div>
                            <div>
                              <p className='sm text-start ms-1'>Divisi Lorem Ipsum</p>
                            </div>
                          </div>
                          <div className='text-end'>
                            <p className='sm fw-bolder'>15-09-2023</p>
                            <p className='sm'>13:23 WIB</p>
                          </div>
                      </div>
                    </li>
                    <li>
                      <div className='foreach-header-main-bottom py-3 px-3 text-black fw-normal'>
                        <div className='status-parent d-flex justify-content-start align-items-center mb-2'>
                          <div className='d-flex align-items-center gap-3'>
                            <div className='circle-status bg-lime text-center'></div>
                            </div>
                            <div>
                              <p className='sm text-start ms-1'>Divisi Lorem Ipsum</p>
                            </div>
                          </div>
                          <div className='text-end'>
                            <p className='sm fw-bolder'>15-09-2023</p>
                            <p className='sm'>13:23 WIB</p>
                          </div>
                      </div>
                    </li>
                    <li>
                      <div className='foreach-header-main-bottom py-3 px-3 text-black fw-normal'>
                        <div className='status-parent d-flex justify-content-start align-items-center mb-2'>
                          <div className='d-flex align-items-center gap-3'>
                            <div className='circle-status bg-lime text-center'></div>
                            </div>
                            <div>
                              <p className='sm text-start ms-1'>Divisi Lorem Ipsum</p>
                            </div>
                          </div>
                          <div className='text-end'>
                            <p className='sm fw-bolder'>15-09-2023</p>
                            <p className='sm'>13:23 WIB</p>
                          </div>
                      </div>
                    </li>
                    <li>
                      <div className='foreach-header-main-bottom py-3 px-3 text-black fw-normal'>
                        <div className='status-parent d-flex justify-content-start align-items-center mb-2'>
                          <div className='d-flex align-items-center gap-3'>
                            <div className='circle-status bg-lime text-center'></div>
                            </div>
                            <div>
                              <p className='sm text-start ms-1'>Divisi Lorem Ipsum</p>
                            </div>
                          </div>
                          <div className='text-end'>
                            <p className='sm fw-bolder'>15-09-2023</p>
                            <p className='sm'>13:23 WIB</p>
                          </div>
                      </div>
                    </li>
                    <li>
                      <div className='foreach-header-main-bottom py-3 px-3 text-black fw-normal'>
                        <div className='status-parent d-flex justify-content-start align-items-center mb-2'>
                          <div className='d-flex align-items-center gap-3'>
                            <div className='circle-status bg-lime text-center'></div>
                            </div>
                            <div>
                              <p className='sm text-start ms-1'>Divisi Lorem Ipsum</p>
                            </div>
                          </div>
                          <div className='text-end'>
                            <p className='sm fw-bolder'>15-09-2023</p>
                            <p className='sm'>13:23 WIB</p>
                          </div>
                      </div>
                    </li>
              </ol>
            </div>
          </div>
          <div className='grid-top-main py-3 px-2'>
            <div className='total-laporan p-3'>
              <div className='header-main-bottom py-3 bg-red fw-bold mb-2'>
                <p className='md'>Driver</p>
                <p className='md text-center'>Date</p>
              </div>
              <ol className='list-detail'>
                {/* {DriverList.map((item, id) => (
                  <li key={id}>
                    <div className='foreach-header-main-bottom py-3 px-3 text-black fw-normal'>
                        <div className='status-parent d-flex justify-content-start align-items-center mb-2'>
                          <div className='d-flex align-items-center gap-3'>
                            <div className='circle-status bg-lime text-center'></div>
                            </div>
                            <div>
                              <p className='sm text-start ms-1'>{item.name}</p>
                            </div>
                          </div>
                          <div className='text-end'>
                            <p className='sm fw-bolder'>{item.phone_number}</p>
                            <p className='sm'>13:23 WIB</p>
                          </div>
                    </div>  
                  </li>
                ))} */}
                <li>
                      <div className='foreach-header-main-bottom py-3 px-3 text-black fw-normal'>
                        <div className='status-parent d-flex justify-content-start align-items-center mb-2'>
                          <div className='d-flex align-items-center gap-3'>
                            <div className='circle-status bg-lime text-center'></div>
                            </div>
                            <div>
                              <p className='sm text-start ms-1'>Divisi Lorem Ipsum</p>
                            </div>
                          </div>
                          <div className='text-end'>
                            <p className='sm fw-bolder'>15-09-2023</p>
                            <p className='sm'>13:23 WIB</p>
                          </div>
                      </div>
                    </li>
                    <li>
                      <div className='foreach-header-main-bottom py-3 px-3 text-black fw-normal'>
                        <div className='status-parent d-flex justify-content-start align-items-center mb-2'>
                          <div className='d-flex align-items-center gap-3'>
                            <div className='circle-status bg-red text-center'></div>
                            </div>
                            <div>
                              <p className='sm text-start ms-1'>Divisi Lorem Ipsum Dolor Sit Amet</p>
                            </div>
                          </div>
                          <div className='text-end'>
                            <p className='sm fw-bolder'>15-09-2023</p>
                            <p className='sm'>13:23 WIB</p>
                          </div>
                      </div>
                    </li>
                    <li>
                      <div className='foreach-header-main-bottom py-3 px-3 text-black fw-normal'>
                        <div className='status-parent d-flex justify-content-start align-items-center mb-2'>
                          <div className='d-flex align-items-center gap-3'>
                            <div className='circle-status bg-lime text-center'></div>
                            </div>
                            <div>
                              <p className='sm text-start ms-1'>Divisi Lorem Ipsum</p>
                            </div>
                          </div>
                          <div className='text-end'>
                            <p className='sm fw-bolder'>15-09-2023</p>
                            <p className='sm'>13:23 WIB</p>
                          </div>
                      </div>
                    </li>
                    <li>
                      <div className='foreach-header-main-bottom py-3 px-3 text-black fw-normal'>
                        <div className='status-parent d-flex justify-content-start align-items-center mb-2'>
                          <div className='d-flex align-items-center gap-3'>
                            <div className='circle-status bg-lime text-center'></div>
                            </div>
                            <div>
                              <p className='sm text-start ms-1'>Divisi Lorem Ipsum</p>
                            </div>
                          </div>
                          <div className='text-end'>
                            <p className='sm fw-bolder'>15-09-2023</p>
                            <p className='sm'>13:23 WIB</p>
                          </div>
                      </div>
                    </li>
                    <li>
                      <div className='foreach-header-main-bottom py-3 px-3 text-black fw-normal'>
                        <div className='status-parent d-flex justify-content-start align-items-center mb-2'>
                          <div className='d-flex align-items-center gap-3'>
                            <div className='circle-status bg-red text-center'></div>
                            </div>
                            <div>
                              <p className='sm text-start ms-1'>Divisi Lorem Ipsum</p>
                            </div>
                          </div>
                          <div className='text-end'>
                            <p className='sm fw-bolder'>15-09-2023</p>
                            <p className='sm'>13:23 WIB</p>
                          </div>
                      </div>
                    </li>
                    <li>
                      <div className='foreach-header-main-bottom py-3 px-3 text-black fw-normal'>
                        <div className='status-parent d-flex justify-content-start align-items-center mb-2'>
                          <div className='d-flex align-items-center gap-3'>
                            <div className='circle-status bg-lime text-center'></div>
                            </div>
                            <div>
                              <p className='sm text-start ms-1'>Divisi Lorem Ipsum</p>
                            </div>
                          </div>
                          <div className='text-end'>
                            <p className='sm fw-bolder'>15-09-2023</p>
                            <p className='sm'>13:23 WIB</p>
                          </div>
                      </div>
                    </li>
                    <li>
                      <div className='foreach-header-main-bottom py-3 px-3 text-black fw-normal'>
                        <div className='status-parent d-flex justify-content-start align-items-center mb-2'>
                          <div className='d-flex align-items-center gap-3'>
                            <div className='circle-status bg-lime text-center'></div>
                            </div>
                            <div>
                              <p className='sm text-start ms-1'>Divisi Lorem Ipsum</p>
                            </div>
                          </div>
                          <div className='text-end'>
                            <p className='sm fw-bolder'>15-09-2023</p>
                            <p className='sm'>13:23 WIB</p>
                          </div>
                      </div>
                    </li>
                    <li>
                      <div className='foreach-header-main-bottom py-3 px-3 text-black fw-normal'>
                        <div className='status-parent d-flex justify-content-start align-items-center mb-2'>
                          <div className='d-flex align-items-center gap-3'>
                            <div className='circle-status bg-lime text-center'></div>
                            </div>
                            <div>
                              <p className='sm text-start ms-1'>Divisi Lorem Ipsum</p>
                            </div>
                          </div>
                          <div className='text-end'>
                            <p className='sm fw-bolder'>15-09-2023</p>
                            <p className='sm'>13:23 WIB</p>
                          </div>
                      </div>
                    </li>
                    <li>
                      <div className='foreach-header-main-bottom py-3 px-3 text-black fw-normal'>
                        <div className='status-parent d-flex justify-content-start align-items-center mb-2'>
                          <div className='d-flex align-items-center gap-3'>
                            <div className='circle-status bg-lime text-center'></div>
                            </div>
                            <div>
                              <p className='sm text-start ms-1'>Divisi Lorem Ipsum</p>
                            </div>
                          </div>
                          <div className='text-end'>
                            <p className='sm fw-bolder'>15-09-2023</p>
                            <p className='sm'>13:23 WIB</p>
                          </div>
                      </div>
                    </li>
                    <li>
                      <div className='foreach-header-main-bottom py-3 px-3 text-black fw-normal'>
                        <div className='status-parent d-flex justify-content-start align-items-center mb-2'>
                          <div className='d-flex align-items-center gap-3'>
                            <div className='circle-status bg-lime text-center'></div>
                            </div>
                            <div>
                              <p className='sm text-start ms-1'>Divisi Lorem Ipsum</p>
                            </div>
                          </div>
                          <div className='text-end'>
                            <p className='sm fw-bolder'>15-09-2023</p>
                            <p className='sm'>13:23 WIB</p>
                          </div>
                      </div>
                    </li>
              </ol>
            </div>
          </div>
          <div className='grid-top-main py-3 px-2'>
            <div className='total-laporan p-3'>
              <div className='header-main-bottom py-3 bg-orange fw-bold mb-2'>
                <p className='md'>Customer</p>
                <p className='md text-center'>Date</p>
              </div>
              <ol className='list-detail'>
              <li>
                      <div className='foreach-header-main-bottom py-3 px-3 text-black fw-normal'>
                        <div className='status-parent d-flex justify-content-start align-items-center mb-2'>
                          <div className='d-flex align-items-center gap-3'>
                            <div className='circle-status bg-lime text-center'></div>
                            </div>
                            <div>
                              <p className='sm text-start ms-1'>Divisi Lorem Ipsum</p>
                            </div>
                          </div>
                          <div className='text-end'>
                            <p className='sm fw-bolder'>15-09-2023</p>
                            <p className='sm'>13:23 WIB</p>
                          </div>
                      </div>
                    </li>
                    <li>
                      <div className='foreach-header-main-bottom py-3 px-3 text-black fw-normal'>
                        <div className='status-parent d-flex justify-content-start align-items-center mb-2'>
                          <div className='d-flex align-items-center gap-3'>
                            <div className='circle-status bg-red text-center'></div>
                            </div>
                            <div>
                              <p className='sm text-start ms-1'>Divisi Lorem Ipsum Dolor Sit Amet</p>
                            </div>
                          </div>
                          <div className='text-end'>
                            <p className='sm fw-bolder'>15-09-2023</p>
                            <p className='sm'>13:23 WIB</p>
                          </div>
                      </div>
                    </li>
                    <li>
                      <div className='foreach-header-main-bottom py-3 px-3 text-black fw-normal'>
                        <div className='status-parent d-flex justify-content-start align-items-center mb-2'>
                          <div className='d-flex align-items-center gap-3'>
                            <div className='circle-status bg-lime text-center'></div>
                            </div>
                            <div>
                              <p className='sm text-start ms-1'>Divisi Lorem Ipsum</p>
                            </div>
                          </div>
                          <div className='text-end'>
                            <p className='sm fw-bolder'>15-09-2023</p>
                            <p className='sm'>13:23 WIB</p>
                          </div>
                      </div>
                    </li>
                    <li>
                      <div className='foreach-header-main-bottom py-3 px-3 text-black fw-normal'>
                        <div className='status-parent d-flex justify-content-start align-items-center mb-2'>
                          <div className='d-flex align-items-center gap-3'>
                            <div className='circle-status bg-lime text-center'></div>
                            </div>
                            <div>
                              <p className='sm text-start ms-1'>Divisi Lorem Ipsum</p>
                            </div>
                          </div>
                          <div className='text-end'>
                            <p className='sm fw-bolder'>15-09-2023</p>
                            <p className='sm'>13:23 WIB</p>
                          </div>
                      </div>
                    </li>
                    <li>
                      <div className='foreach-header-main-bottom py-3 px-3 text-black fw-normal'>
                        <div className='status-parent d-flex justify-content-start align-items-center mb-2'>
                          <div className='d-flex align-items-center gap-3'>
                            <div className='circle-status bg-red text-center'></div>
                            </div>
                            <div>
                              <p className='sm text-start ms-1'>Divisi Lorem Ipsum</p>
                            </div>
                          </div>
                          <div className='text-end'>
                            <p className='sm fw-bolder'>15-09-2023</p>
                            <p className='sm'>13:23 WIB</p>
                          </div>
                      </div>
                    </li>
                    <li>
                      <div className='foreach-header-main-bottom py-3 px-3 text-black fw-normal'>
                        <div className='status-parent d-flex justify-content-start align-items-center mb-2'>
                          <div className='d-flex align-items-center gap-3'>
                            <div className='circle-status bg-lime text-center'></div>
                            </div>
                            <div>
                              <p className='sm text-start ms-1'>Divisi Lorem Ipsum</p>
                            </div>
                          </div>
                          <div className='text-end'>
                            <p className='sm fw-bolder'>15-09-2023</p>
                            <p className='sm'>13:23 WIB</p>
                          </div>
                      </div>
                    </li>
                    <li>
                      <div className='foreach-header-main-bottom py-3 px-3 text-black fw-normal'>
                        <div className='status-parent d-flex justify-content-start align-items-center mb-2'>
                          <div className='d-flex align-items-center gap-3'>
                            <div className='circle-status bg-lime text-center'></div>
                            </div>
                            <div>
                              <p className='sm text-start ms-1'>Divisi Lorem Ipsum</p>
                            </div>
                          </div>
                          <div className='text-end'>
                            <p className='sm fw-bolder'>15-09-2023</p>
                            <p className='sm'>13:23 WIB</p>
                          </div>
                      </div>
                    </li>
                    <li>
                      <div className='foreach-header-main-bottom py-3 px-3 text-black fw-normal'>
                        <div className='status-parent d-flex justify-content-start align-items-center mb-2'>
                          <div className='d-flex align-items-center gap-3'>
                            <div className='circle-status bg-lime text-center'></div>
                            </div>
                            <div>
                              <p className='sm text-start ms-1'>Divisi Lorem Ipsum</p>
                            </div>
                          </div>
                          <div className='text-end'>
                            <p className='sm fw-bolder'>15-09-2023</p>
                            <p className='sm'>13:23 WIB</p>
                          </div>
                      </div>
                    </li>
                    <li>
                      <div className='foreach-header-main-bottom py-3 px-3 text-black fw-normal'>
                        <div className='status-parent d-flex justify-content-start align-items-center mb-2'>
                          <div className='d-flex align-items-center gap-3'>
                            <div className='circle-status bg-lime text-center'></div>
                            </div>
                            <div>
                              <p className='sm text-start ms-1'>Divisi Lorem Ipsum</p>
                            </div>
                          </div>
                          <div className='text-end'>
                            <p className='sm fw-bolder'>15-09-2023</p>
                            <p className='sm'>13:23 WIB</p>
                          </div>
                      </div>
                    </li>
                    <li>
                      <div className='foreach-header-main-bottom py-3 px-3 text-black fw-normal'>
                        <div className='status-parent d-flex justify-content-start align-items-center mb-2'>
                          <div className='d-flex align-items-center gap-3'>
                            <div className='circle-status bg-lime text-center'></div>
                            </div>
                            <div>
                              <p className='sm text-start ms-1'>Divisi Lorem Ipsum</p>
                            </div>
                          </div>
                          <div className='text-end'>
                            <p className='sm fw-bolder'>15-09-2023</p>
                            <p className='sm'>13:23 WIB</p>
                          </div>
                      </div>
                    </li>
              </ol>
            </div>
          </div>
        </div>

          <Row>
            <Col sm={6}>
              <div className='total-laporan-ticket'>
                <div className='multi-axis pt-4'>
                  <MultiLineChart/>
                  <div className='title-multi-axis px-5'>
                    <p>Grafik Per Hari</p>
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
                  <MultiLineChart/>
                  <div className='title-multi-axis px-5'>
                    <p>Grafik Per Hari</p>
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
            {/* <Col sm={12} className='mt-3 total-laporan py-3 px-5' id='col-list-status'>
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
            </Col> */}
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
    )
  }
  
  export default Main;