import React from "react";
import { QrCode, ScanLine } from "lucide-react";
import { vehicles } from "../data/mockData.js";
import { useApiData } from "../hooks/useApiData.js";

export default function VehicleEntryExit() {
  const { data } = useApiData("/vehicles", vehicles);
  return (
    <section className="page-grid">
      <article className="panel">
        <h3>Vehicle Entry</h3>
        <form className="stack-form">
          <input placeholder="Plate number" defaultValue="DL01AB1234" />
          <input placeholder="Owner name" defaultValue="Rohan Mehta" />
          <input placeholder="Owner phone" defaultValue="+91 98765 10003" />
          <select defaultValue="CAR"><option>CAR</option><option>BIKE</option><option>EV</option><option>VIP</option></select>
          <button className="primary" type="button"><ScanLine size={18} /> Allocate Slot</button>
        </form>
      </article>
      <article className="panel">
        <h3>Exit & Receipt</h3>
        <div className="qr-box"><QrCode size={80} /><span>QR / FASTag scanner placeholder</span></div>
        <button className="primary">Calculate Fee & Print Receipt</button>
      </article>
      <article className="panel wide">
        <h3>Vehicle Search System</h3>
        <input className="search" placeholder="Search by plate number, owner or slot" />
        <table><tbody>{data.map((vehicle) => <tr key={vehicle._id}><td>{vehicle.plateNumber}</td><td>{vehicle.ownerName}</td><td>{vehicle.vehicleType}</td><td>{vehicle.slot?.code}</td><td><span className="pill">{vehicle.paymentStatus}</span></td></tr>)}</tbody></table>
      </article>
    </section>
  );
}
