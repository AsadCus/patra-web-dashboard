// import React from 'react';
import { GoogleMap, LoadScript } from '@react-google-maps/api';
import {MarkerF} from '@react-google-maps/api';
import MarkerHelm from '../../public/Images/markerHelm.png';
import MarkerCar from '../../public/Images/markerCar.png';
// import MarkerMotor from '../../public/Images/markerMotor.png';
// import MarkerObeng from '../../public/Images/markerObeng.png';


const MapContainer = () => {
  const mapStyles = {
    height: '89vh',
    width: '100%'
  };

  // Koordinat Default
  // const defaultCenter = [
  //   {lat: -6.384, lng: 106.86993193923462 },
  //   {lat: -6.4394803706606325, lng: 106.8258733220427  },
  //   {lat: -6.397638665027262,  lng: 106.8684640434783},
  // ];
  const defaultCenter = {lat: -6.384, lng: 106.86993193923462 };
  const anotherMarker = {lat: -6.398572039568236, lng: 106.88613027971365 };

  return (
    <LoadScript
      googleMapsApiKey="AIzaSyBoIAb25f1-LUjLVkl6hRl8S_iBeaAEmxU"
    >
      <GoogleMap
        mapContainerStyle={mapStyles}
        zoom={10}
        center={defaultCenter}
      >
        {/* Add a Marker */}
        <MarkerF
          position={defaultCenter}
          icon={{
            url: MarkerHelm,
          }}
          title="SMK Taruna Bhakti"
        />
        <MarkerF
          position={anotherMarker}
          icon={{
            url: MarkerCar,
          }}
          title="Taman Sukatani"
        />
      </GoogleMap>
    </LoadScript>
  );

};

export default MapContainer;
