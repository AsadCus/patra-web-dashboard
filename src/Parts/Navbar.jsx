// import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { NavLink } from 'react-router-dom';
import '../Css/Parts/Navbar.css';
// Font Awesome
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBell } from '@fortawesome/free-solid-svg-icons';

import Profile from '../../public/Images/siluet.png';
import Logo from '../../public/Images/Logo-Prima.png';

import Logout from './LogoutButton';

import Dropdown from 'react-bootstrap/Dropdown';




function ColorSchemesExample() {
  return (
    <>
    <Navbar fixed='top' expand="lg" className="px-5 py-0" id='Navbar'>
        <Navbar.Brand href="#home">
          <img className='Logo' src={Logo} alt="Logo" />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto list-navbar gap-3">
            {/* <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#link">Link</Nav.Link> */}
              <NavLink className='menu' activeClassName="active" to={'/main'}>Main</NavLink>
              <NavLink className='menu' activeClassName="active" to={'/tracking'}>Tracking</NavLink>
              <NavLink className='menu' activeClassName="active" to={'/ticket'}>Ticket</NavLink>
              <NavLink className='menu' activeClassName="active" to={'/kategori'}>Kategori</NavLink>
              {/* <NavLink className='menu' activeClassName="active" to={'/Test'}>Test</NavLink> */}
              {/* <Link className='menu' to={'/Driver'}>Driver</Link>
              <Link className='menu' to={'/Teknisi'}>Teknisi</Link>
              <Link className='menu' to={'/Operator'}>Operator</Link>
              <Link className='menu' to={'/Report'}>Report</Link> */}
          </Nav>
          {/* <div className='Nav-Profile gap-3'>
            <FontAwesomeIcon icon={faBell} />
            <img className='Profile' src={Profile} alt="Profile" />
            <p className='mb-0'>Galih Aldio Putra</p>
          </div> */}
          <Dropdown className='d-flex align-items-center'>
            <FontAwesomeIcon icon={faBell} />
              <Dropdown.Toggle id="dropdown-basic" className='Nav-Profile gap-3'>
                    <img className='Profile' src={Profile} alt="Profile" />
                    <p className='mb-0'>Galih Aldio Putra</p>
              </Dropdown.Toggle>

              <Dropdown.Menu>
                {/* <Dropdown.Item><Logout/></Dropdown.Item> */}
                <Logout/>
              </Dropdown.Menu>
    </Dropdown>
        </Navbar.Collapse>
    </Navbar>

      {/* <Navbar className='p-0' id='Navbar'>
        <div className='Nav-Menu px-5'>
          <Navbar.Brand href="#home">
          <img className='Logo' src={Logo} alt="Logo" />
          </Navbar.Brand>
          <Navbar.Collapse>
            <Nav className="list-navbar me-auto gap-3">
              <Link className='menu' to={'/Main'}>Main</Link>
              <Link className='menu' to={'/Tracking'}>Tracking</Link>
              <Link className='menu' to={'/Ticket'}>Ticket</Link>
              <Link className='menu' to={'/Devisi'}>Devisi</Link>
              <Link className='menu' to={'/Driver'}>Driver</Link>
              <Link className='menu' to={'/Teknisi'}>Teknisi</Link>
              <Link className='menu' to={'/Operator'}>Operator</Link>
              <Link className='menu' to={'/Report'}>Report</Link>
            </Nav>
          </Navbar.Collapse>
          <div className='Nav-Profile gap-3'>
            <FontAwesomeIcon icon={faBell} />
            <img className='Profile' src={Profile} alt="Profile" />
            <p className='mb-0'>Galih Aldio Putra</p>
          </div>
        </div>
      </Navbar> */}
    </>
  );
}

export default ColorSchemesExample;