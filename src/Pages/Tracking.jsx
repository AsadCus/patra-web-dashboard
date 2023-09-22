import '../Css/Pages/Tracking.css';
// import Maps from '.././Parts/Maps.jsx';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Tabs from 'react-bootstrap/Tabs';
import Tab from 'react-bootstrap/Tab';
import Form from 'react-bootstrap/Form';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faSquareParking, faWifi, faMotorcycle, faCar } from '@fortawesome/free-solid-svg-icons';
import MotorDriver from '../../public/Images/motor-driver.png';

// import Maps from '../Parts/Maps'
import Maps from '../Parts/Marker2'
import { useEffect, useState } from 'react';
import axios from 'axios';
// import Maps from '../Parts/Marker2'


function Tracking ()  {

  // T I C K E T
  const [Ticket, setTicket,] = useState([]);
  const [ListTicket, setListTicket,] = useState([]);
  useEffect(() => {
    const token = sessionStorage.getItem("jwttoken");
     axios.get('https://apipatra.spero-lab.id/api/dashboard/ticket', { headers: {"Authorization" : `Bearer ${token}`} })
      .then((result) => {
        console.log(result.data.data);
        setTicket(result.data.data);
        setListTicket(result.data.data);
      })
      .catch((error) => console.log(error));
  }, []);
  const totalTicket = Ticket.length;
  // const statusTicket = ListTicket.activity.id;
  console.log(ListTicket)
  


  // D R I V E R
  const [Driver, setDriver,] = useState([]);
  const [DriverList, setDriverList] = useState([]);
  useEffect(() => {
    const token = sessionStorage.getItem("jwttoken");
     axios.get('https://apipatra.spero-lab.id/api/dashboard/driver', { headers: {"Authorization" : `Bearer ${token}`} })
      .then((result) => {
        console.log(result.data.data);
        setDriver(result.data.data);
        setDriverList(result.data.data);
      })
      .catch((error) => console.log(error));
  }, []);
  const totalDriver = Driver.count;

  // const TicketOpen = Ticket;
  // console.log(totalTicket)
  // console.log(totalDriver)
  // console.log(ListTicket)

    return (
      <div className='PageTracking '>
        <Row>
        <Col className='py-3 px-4' id='sidebar-maps' sm={3}>
        <div>
          <Tabs defaultActiveKey="first">
            
            <Tab eventKey="first" title="Ticket">
              <div className='tab-header'>
                <div className='my-2 d-flex gap-2 align-items-center fwb'>
                  <FontAwesomeIcon icon={faCar} />
                  <p>All</p>
                  {/* <p>({Ticket.data.length})</p> */}
                  <p>({totalTicket})</p>
                </div>
                {/* {Ticket.map((item, id) => (
                  <div key={id}>
                    <div className='my-2 d-flex gap-2 align-items-center text-grey'>
                      <FontAwesomeIcon icon={faCar} />
                      <p>{item.category.name}</p>
                      <p>(1234)</p>
                    </div>
                  </div>
                ))} */}
                    <div className='my-2 d-flex gap-2 align-items-center text-grey'>
                      <FontAwesomeIcon icon={faCar} />
                      <p>Kategori 1</p>
                      <p>(1234)</p>
                    </div>
                    <div className='my-2 d-flex gap-2 align-items-center text-grey'>
                      <FontAwesomeIcon icon={faCar} />
                      <p>Kategori 2</p>
                      <p>(2345)</p>
                    </div>
                    <div className='my-2 d-flex gap-2 align-items-center text-grey'>
                      <FontAwesomeIcon icon={faCar} />
                      <p>Kategori 3</p>
                      <p>(3456)</p>
                    </div>
              </div>
              <div className="search my-4">
                  <Form.Control type="text" class="searchTerm" placeholder="Search" />
                  <button type="submit" className="searchButton">
                    <FontAwesomeIcon icon={faSearch} />
                    <i className="fa fa-search"></i>
                </button>
              </div>
              <Tabs
                defaultActiveKey="all"
                transition={true}
                id="noanim-tab-example"
                className="mb-3 header-status"
              >
                <Tab eventKey="all" title="All">
                  <h3 className='text-blue'>Ticket</h3>
                  <div className='foreach-ticket'>
                    <div className='ticket-desc d-flex align-items-start gap-4 mt-3'>
                      <div className='icon-ticket-desc text-lime'>
                        <h1><FontAwesomeIcon icon={faCar} /></h1>
                      </div>
                      <div className='fdt-info'>
                        <h3 className='text-blue'>Driver Jakarta</h3>
                        <div className='tgl-waktu d-flex align-items-center justify-content-between gap-3 mb-1 text-grey'>
                          <p>11/09/2023</p>
                          <p>21:18:57</p>
                        </div>
                        <h3 className='text-lime'>Open</h3>
                      </div>
                    </div>
                  </div>
                </Tab>
                <Tab eventKey="open" title="Open">
                  <h3 className='text-blue'>Ticket</h3>
                  <div className='foreach-ticket'>
                    <div className='ticket-desc d-flex align-items-start gap-4 mt-3'>
                      <div className='icon-ticket-desc text-lime'>
                        <h1><FontAwesomeIcon icon={faCar} /></h1>
                      </div>
                      <div className='fdt-info'>
                        <h3 className='text-blue'>Driver Jakarta</h3>
                        <div className='tgl-waktu d-flex align-items-center justify-content-between gap-3 mb-1 text-grey'>
                          <p>11/09/2023</p>
                          <p>21:18:57</p>
                        </div>
                        <h3 className='text-lime'>Open</h3>
                      </div>
                    </div>
                  </div>
                </Tab>
                <Tab eventKey="closed" title="Closed">
                  Tab content for Profile
                </Tab>
                <Tab eventKey="proses" title="Proses">
                  Tab content for Contact
                </Tab>
                <Tab eventKey="forwarding" title="Forwarding">
                  Tab content for Contact
                </Tab>
                <Tab eventKey="done" title="Done">
                  Tab content for Contact
                </Tab>
                <Tab eventKey="reopen" title="Re-Open">
                  Tab content for Contact
                </Tab>
              </Tabs>
            </Tab>
            <Tab eventKey="second" title="Driver">
              <div className='tab-header'>
                <div className='my-2 d-flex gap-2 align-items-center fwb'>
                  <p>All</p>
                  <p>({totalDriver})</p>
                </div>
                <div className='my-2 d-flex gap-2 align-items-center'>
                  <div className='circle-status bg-lime'></div>
                  <p>Online</p>
                  <p>(1234)</p>
                </div>
                <div className='my-2 d-flex gap-2 align-items-center'>
                  <div className='circle-status bg-red'></div>
                  <p>Offline</p>
                  <p>(2345)</p>
                </div>
              </div>
              <div className="search my-4">
                  <Form.Control type="text" class="searchTerm" placeholder="Search" />
                  <button type="submit" className="searchButton">
                    <FontAwesomeIcon icon={faSearch} />
                    <i className="fa fa-search"></i>
                </button>
              </div>
              <div className='driver-tracking'>
                <h3 className='mb-3 text-blue'>Driver GPS</h3>
                <div className='for-driver-tracking d-flex align-items-center gap-4 mt-3'>
                  <img className='MotorDriver' src={MotorDriver} alt="MotorDriver" />
                  <div className='fdt-info'>
                    <h3 className='text-blue'>Driver Jakarta</h3>
                    <div className='tgl-waktu d-flex align-items-center justify-content-between gap-3 mb-2 text-grey'>
                      <p>11/09/2023</p>
                      <p>21:18:57</p>
                    </div>
                    <div className='online-speed d-flex align-items-center gap-3'>
                      <div className='circle-status bg-lime'></div>
                      <FontAwesomeIcon icon={faMotorcycle} />
                      <FontAwesomeIcon icon={faSquareParking} />
                      <FontAwesomeIcon icon={faWifi} />
                    </div>
                  </div>
                </div>
              </div>
            </Tab>
          </Tabs>
        </div>
        </Col>
        <Col sm={9}>
          <Maps />
        </Col>
      </Row>
      </div>
    )
  }
  
  export default Tracking