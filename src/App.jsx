// import the required react libraries
// import { useState } from 'react';
// import { BrowserRouter as Router, Switch, Route, Link } from 'react-router-dom';
import { Route, Routes } from 'react-router-dom';
import './App.css'

import Navbar from './Parts/Navbar';
import Login from './Pages/Login';
import Main from './Pages/MainNew';
import Tracking from './Pages/Tracking';
import Ticket from './Pages/Ticket';
import Kategori from './Pages/Kategori';
import Driver from './Pages/Driver';
import Teknisi from './Pages/Teknisi';
import Operator from './Pages/Operator';

import Test from './Charts/MultiLineHari';


import Report from './Pages/Report';

function App() {
  // const variable array to save the users location
  // const [userLocation, setUserLocation] = useState(null);
  // define the function that finds the users geolocation
  // const getUserLocation = () => {
  //   // if geolocation is supported by the users browser
  //   if (navigator.geolocation) {
  //     // get the current users location
  //     navigator.geolocation.getCurrentPosition(
  //       (position) => {
  //         // save the geolocation coordinates in two variables
  //         const { latitude, longitude } = position.coords;
  //         // update the value of userlocation variable
  //         setUserLocation({ latitude, longitude });
  //       },
  //       // if there was an error getting the users location
  //       (error) => {
  //         console.error('Error getting user location:', error);
  //       }
  //     );
  //   }
  //   // if geolocation is not supported by the users browser
  //   else {
  //     console.error('Geolocation is not supported by this browser.');
  //   }
  // };

  // return an HTML page for the user to check their location
  return (
    <div id='body'>
      <Navbar />
       <Routes>
        <Route path='/' element={<Login />}/>
        <Route path='/main' element={<Main />}/>
        <Route path='/tracking' element={<Tracking />}/>
        <Route path='/ticket' element={<Ticket />}/>
        <Route path='/kategori' element={<Kategori />}/>
        <Route path='/driver' element={<Driver />}/>
        <Route path='/teknisi' element={<Teknisi />}/>
        <Route path='/operator' element={<Operator />}/>
        <Route path='/report' element={<Report />}/>

        <Route path='/test' element={<Test />}/>
      </Routes>
      {/* create a button that is mapped to the function which retrieves the users location */}
      {/* <button onClick={getUserLocation}>Get User Location</button> */}
      {/* if the user location variable has a value, print the users location */}
      {/* {userLocation && (
        <div>
          <h2>User Location</h2>
          <p>Latitude: {userLocation.latitude}</p>
          <p>Longitude: {userLocation.longitude}</p>
        </div>
      )} */}
    </div>
  );
}

export default App;