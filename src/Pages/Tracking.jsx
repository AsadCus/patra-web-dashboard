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
  const [Svg, setSvg,] = useState([]);

  // K A T E G O R I
  const [Kategori, setKategori,] = useState([]);

  // D R I V E R
  const [Driver, setDriver,] = useState([]);
  const [DriverList, setDriverList] = useState([]);
  
  // L I S T  D R I V E R
  const [ListDriver, setListDriver,] = useState([]);

  useEffect(() => {
    const token = sessionStorage.getItem("jwttoken");
    axios.get('https://apipatra.spero-lab.id/api/dashboard/ticket', { headers: {"Authorization" : `Bearer ${token}`} })
    .then((result) => {
      console.log('TICKETT WOIIIIIIIIIII', result.data.data);
      setTicket(result.data.data);
      setListTicket(result.data.data);
      setSvg(result.data.data);
    })
    .catch((error) => console.log(error));

    axios.get('https://apipatra.spero-lab.id/api/dashboard/ticket/category', { headers: {"Authorization" : `Bearer ${token}`} })
     .then((result) => {
       console.log('KATEGORIIIIII', result.data.data);
       setKategori(result.data.data);
     })
     .catch((error) => console.log(error));

     axios.get('https://apipatra.spero-lab.id/api/dashboard/driver', { headers: {"Authorization" : `Bearer ${token}`} })
      .then((result) => {
        console.log('driverrrrrrrrrrrrrrrrrrrrrrrrrrrrr', result.data.data);
        setDriver(result.data.data);
        setDriverList(result.data.data.drivers);
      })
      .catch((error) => console.log(error));
      
     axios.get('https://apipatra.spero-lab.id/api/dashboard/driver/log-today', { headers: {"Authorization" : `Bearer ${token}`} })
      .then((result) => {
        // console.log('DATA DRIVERRRRRR', result.data.data);
        setListDriver(result.data.data);
      })
      .catch((error) => console.log(error));
  }, []);
  const totalTicket = Ticket.length;
  // console.log('TICKETTTTTTTTTTTTTTTTT', Ticket)
  let dataOpen = Ticket.filter(item => item.activity.name === 'open');
  let dataProcess = Ticket.filter(item => item.activity.name === 'process');
  let dataforwarding = Ticket.filter(item => item.activity.name === 'forwarding');
  let datadone = Ticket.filter(item => item.activity.name === 'done');
  let dataclosed = Ticket.filter(item => item.activity.name === 'closed');
  let datareopen = Ticket.filter(item => item.activity.name === 'reopen');

  const totalDriver = Driver.count;

  // let listDriverShow = DriverList.drivers;
  // console.log('SHOWWWWWWWWWWWWWWWWW', listDriverShow)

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
                {Kategori.map((item) => (
                  <div className='my-2 d-flex gap-2 align-items-center text-grey' key={item.id}>
                  <FontAwesomeIcon icon={faCar} />
                  <p>{item.name}</p>
                  <p>({item.value})</p>
                </div>
                ))}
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
                <Tab id='listTicket' eventKey="all" title="All">
                  <h3 className='text-blue'>Ticket</h3>
                  {Ticket.map((item, id) => (
                  <div key={id}>
                    <div className='foreach-ticket'>
                      <div className='ticket-desc d-flex align-items-start gap-4 mt-3'>
                        <div className='icon-ticket-desc text-lime'>
                          {/* <h1><FontAwesomeIcon icon={faCar} /></h1> */}
                          {/* {item.category.icon_url} */}
                           <h1 dangerouslySetInnerHTML={{ __html: item.category.icon_url }} />
                          {/* dangerouslySetInnerHTML={{ __html: item.category.icon_url }}  */}
                        </div>
                        <div className='fdt-info'>
                          <h3 className='text-blue'>{item.ticket_code}</h3>
                          <div className='tgl-waktu d-flex align-items-center justify-content-between gap-3 mb-1 text-grey'>
                            <p>11/09/2023</p>
                            <p>21:18:57</p>
                          </div>
                          <h3 style={{color:item.activity.color}}>{item.activity.name}</h3>
                        </div>
                      </div>
                    </div>
                  </div>
                  ))}
                </Tab>
                <Tab id='listTicket' eventKey="open" title="Open">
                  <h3 className='text-blue'>Ticket</h3>
                      {dataOpen.map((item, id) => (
                        <div className='foreach-ticket' key={id}>
                        <div className='ticket-desc d-flex align-items-start gap-4 mt-3'>
                          <div className='icon-ticket-desc text-lime'>
                            {/* <h1><FontAwesomeIcon icon={faCar} /></h1> */}
                            <h1 dangerouslySetInnerHTML={{ __html: item.category.icon_url }} />
                          </div>
                          <div className='fdt-info'>
                            <h3 className='text-blue'>{item.ticket_code}</h3>
                            <div className='tgl-waktu d-flex align-items-center justify-content-between gap-3 mb-1 text-grey'>
                              <p>11/09/2023</p>
                              <p>21:18:57</p>
                            </div>
                            <h3 style={{color:item.activity.color}}>Open</h3>
                          </div>
                        </div>
                      </div>
                      ))}
                </Tab>
                <Tab id='listTicket' eventKey="closed" title="Closed">
                <h3 className='text-blue'>Ticket</h3>
                      {dataclosed.map((item, id) => (
                        <div className='foreach-ticket' key={id}>
                        <div className='ticket-desc d-flex align-items-start gap-4 mt-3'>
                          <div className='icon-ticket-desc text-lime'>
                            {/* <h1><FontAwesomeIcon icon={faCar} /></h1> */}
                            <h1 dangerouslySetInnerHTML={{ __html: item.category.icon_url }} />
                          </div>
                          <div className='fdt-info'>
                            <h3 className='text-blue'>{item.ticket_code}</h3>
                            <div className='tgl-waktu d-flex align-items-center justify-content-between gap-3 mb-1 text-grey'>
                              <p>11/09/2023</p>
                              <p>21:18:57</p>
                            </div>
                            <h3 style={{color:item.activity.color}}>Closed</h3>
                          </div>
                        </div>
                      </div>
                      ))}
                </Tab>
                <Tab id='listTicket' eventKey="proses" title="Proses">
                <h3 className='text-blue'>Ticket</h3>
                      {dataProcess.map((item, id) => (
                        <div className='foreach-ticket' key={id}>
                        <div className='ticket-desc d-flex align-items-start gap-4 mt-3'>
                          <div className='icon-ticket-desc text-lime'>
                            {/* <h1><FontAwesomeIcon icon={faCar} /></h1> */}
                            <h1 dangerouslySetInnerHTML={{ __html: item.category.icon_url }} />
                          </div>
                          <div className='fdt-info'>
                            <h3 className='text-blue'>{item.ticket_code}</h3>
                            <div className='tgl-waktu d-flex align-items-center justify-content-between gap-3 mb-1 text-grey'>
                              <p>11/09/2023</p>
                              <p>21:18:57</p>
                            </div>
                            <h3 style={{color:item.activity.color}}>Proses</h3>
                          </div>
                        </div>
                      </div>
                      ))}
                </Tab>
                <Tab id='listTicket' eventKey="forwarding" title="Forwarding">
                <h3 className='text-blue'>Ticket</h3>
                      {dataforwarding.map((item, id) => (
                        <div className='foreach-ticket' key={id}>
                        <div className='ticket-desc d-flex align-items-start gap-4 mt-3'>
                          <div className='icon-ticket-desc text-lime'>
                            {/* <h1><FontAwesomeIcon icon={faCar} /></h1> */}
                            <h1 dangerouslySetInnerHTML={{ __html: item.category.icon_url }} />
                          </div>
                          <div className='fdt-info'>
                            <h3 className='text-blue'>{item.ticket_code}</h3>
                            <div className='tgl-waktu d-flex align-items-center justify-content-between gap-3 mb-1 text-grey'>
                              <p>11/09/2023</p>
                              <p>21:18:57</p>
                            </div>
                            <h3 style={{color:item.activity.color}}>Forwarding</h3>
                          </div>
                        </div>
                      </div>
                      ))}
                </Tab>
                <Tab id='listTicket' eventKey="done" title="Done">
                <h3 className='text-blue'>Ticket</h3>
                      {datadone.map((item, id) => (
                        <div className='foreach-ticket' key={id}>
                        <div className='ticket-desc d-flex align-items-start gap-4 mt-3'>
                          <div className='icon-ticket-desc text-lime'>
                            {/* <h1><FontAwesomeIcon icon={faCar} /></h1> */}
                            <h1 dangerouslySetInnerHTML={{ __html: item.category.icon_url }} />
                          </div>
                          <div className='fdt-info'>
                            <h3 className='text-blue'>{item.ticket_code}</h3>
                            <div className='tgl-waktu d-flex align-items-center justify-content-between gap-3 mb-1 text-grey'>
                              <p>11/09/2023</p>
                              <p>21:18:57</p>
                            </div>
                            <h3 style={{color:item.activity.color}}>Done</h3>
                          </div>
                        </div>
                      </div>
                      ))}
                </Tab>
                <Tab id='listTicket' eventKey="reopen" title="Re-Open">
                <h3 className='text-blue'>Ticket</h3>
                      {datareopen.map((item, id) => (
                        <div className='foreach-ticket' key={id}>
                        <div className='ticket-desc d-flex align-items-start gap-4 mt-3'>
                          <div className='icon-ticket-desc text-lime'>
                            {/* <h1><FontAwesomeIcon icon={faCar} /></h1> */}
                            <h1 dangerouslySetInnerHTML={{ __html: item.category.icon_url }} />
                          </div>
                          <div className='fdt-info'>
                            <h3 className='text-blue'>{item.ticket_code}</h3>
                            <div className='tgl-waktu d-flex align-items-center justify-content-between gap-3 mb-1 text-grey'>
                              <p>11/09/2023</p>
                              <p>21:18:57</p>
                            </div>
                            <h3 style={{color:item.activity.color}}>Re-Open</h3>
                          </div>
                        </div>
                      </div>
                      ))}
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
                  <p>(3)</p>
                </div>
                <div className='my-2 d-flex gap-2 align-items-center'>
                  <div className='circle-status bg-red'></div>
                  <p>Offline</p>
                  <p>(0)</p>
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
                {DriverList.map((item, id) => (
                  <div className='for-driver-tracking d-flex align-items-center gap-4 mt-3' key={id}>
                    <img className='MotorDriver' src={MotorDriver} alt="MotorDriver" />
                    <div className='fdt-info'>
                      <h3 className='text-blue'>{item.name}</h3>
                      <div className='tgl-waktu d-flex align-items-center justify-content-between gap-3 mb-2 text-grey'>
                        <p>{item.created_at}</p>
                      </div>
                      <div className='online-speed d-flex align-items-center gap-3'>
                        <div className='circle-status bg-lime'></div>
                        <FontAwesomeIcon icon={faMotorcycle} />
                        <FontAwesomeIcon icon={faSquareParking} />
                        <FontAwesomeIcon icon={faWifi} />
                      </div>
                    </div>
                  </div>
                ))}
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