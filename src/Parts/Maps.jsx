import { useMemo } from "react";
import {GoogleMap, useLoadScript, MarkerF} from "@react-google-maps/api";
import "../Css/Pages/Maps.css";



export default function Maps() {
  const{ isLoaded } = useLoadScript({
    googleMapsApiKey: "AIzaSyBoIAb25f1-LUjLVkl6hRl8S_iBeaAEmxU",
    // googleMapsApiKey: import.meta.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
  });

  if (!isLoaded) return <div>Loading....</div>;
  return <Map/>;
}

function Map() {
  const center = useMemo(() => ({lat: -6.383781145880427, lng:106.77193749505616}), []);
  console.log( center )
  return (
  <GoogleMap zoom={15} center={ center } mapContainerClassName="map-container">
     
     <MarkerF
          title={'Kubah Emas'}
          name={'Marker Name'}
          position={{ lat: -6.383781145880427, lng:106.77193749505616 }}
        />
  </GoogleMap>
  );
}