import React from "react";
import { Activity, Camera, PlugZap } from "lucide-react";
import { slots } from "../data/mockData.js";
import { useApiData } from "../hooks/useApiData.js";

export default function SlotManagement() {
  const { data } = useApiData("/slots", slots);
  return (
    <section className="page-grid">
      <article className="panel wide">
        <div className="panel-head"><h3>Parking Slot Management</h3><button className="primary small">Add Slot</button></div>
        <div className="slot-grid">
          {data.map((slot) => (
            <button key={slot._id} className={`slot ${slot.status.toLowerCase()}`}>
              <strong>{slot.code}</strong><span>{slot.type}</span><small>{slot.status}</small>
            </button>
          ))}
        </div>
      </article>
      <article className="panel">
        <h3>Integration Status</h3>
        <div className="status-list">
          <p><Activity size={18} /> Ultrasonic sensors mapped</p>
          <p><Camera size={18} /> CCTV placeholder streams assigned</p>
          <p><PlugZap size={18} /> EV bay priority allocation active</p>
        </div>
      </article>
    </section>
  );
}
