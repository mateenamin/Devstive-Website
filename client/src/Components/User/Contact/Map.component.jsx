import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css"; // Import Leaflet styles
import L from "leaflet";
import React from "react";
// import Map from "../../Components/User/Contact/Map.component";


const Map = () => {
    // Custom marker icon (fixes Leaflet default marker issue)
const customIcon = new L.Icon({
    iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
  });
  
  return (
    <>
        <section>
                  {/* Map Section with React Leaflet */}
                  <div className="h-80">
  <MapContainer center={[31.4708, 74.3991]} zoom={13} className="w-full h-full rounded-lg">
    <TileLayer
      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    />
    <Marker position={[31.4708, 74.3991]} icon={customIcon}>
      <Popup>Our Office Location</Popup>
    </Marker>
  </MapContainer>
</div>


        </section>
    </>
  )
}

export default Map