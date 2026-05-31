import React from "react";
import { RevenueLineChart, SlotDonutChart } from "../components/Charts.jsx";
import MetricCard from "../components/MetricCard.jsx";
import { revenueByDay, stats, vehicles } from "../data/mockData.js";
import { useApiData } from "../hooks/useApiData.js";

export function AdminDashboard() {
  const { data } = useApiData("/dashboard", { ...stats, recentVehicles: vehicles });
  const slotData = [
    { name: "Empty", value: data.emptySlots, color: "#16a34a" },
    { name: "Occupied", value: data.occupiedSlots, color: "#ef4444" },
    { name: "Reserved", value: data.reservedSlots, color: "#f59e0b" }
  ];
  return (
    <section className="page-grid">
      <div className="metrics-row">
        <MetricCard label="Total Slots" value={data.totalSlots} detail="Across B1, B2, P1" />
        <MetricCard label="Available" value={data.emptySlots} tone="green" detail="Auto allocation pool" />
        <MetricCard label="Occupied" value={data.occupiedSlots} tone="red" detail={`${data.utilization}% utilization`} />
        <MetricCard label="Revenue" value={`Rs ${data.revenue.toLocaleString("en-IN")}`} tone="amber" detail="Month to date" />
      </div>
      <article className="panel wide">
        <h3>Revenue Analytics</h3>
        <RevenueLineChart data={revenueByDay} />
      </article>
      <article className="panel">
        <h3>Slot Detection</h3>
        <SlotDonutChart data={slotData} />
      </article>
      <article className="panel wide">
        <h3>Recent Parking Activity</h3>
        <table><tbody>{(data.recentVehicles || vehicles).map((vehicle) => <tr key={vehicle._id}><td>{vehicle.plateNumber}</td><td>{vehicle.ownerName}</td><td>{vehicle.slot?.code}</td><td><span className="pill">{vehicle.status}</span></td></tr>)}</tbody></table>
      </article>
    </section>
  );
}

export function StaffDashboard() {
  return (
    <section className="page-grid">
      <div className="metrics-row">
        <MetricCard label="Vehicles Parked" value="10" detail="Live entries" />
        <MetricCard label="Pending Exits" value="3" tone="amber" detail="Billing queue" />
        <MetricCard label="Alerts" value="2" tone="red" detail="Sensor and CCTV" />
      </div>
      <article className="panel wide">
        <h3>Operational Queue</h3>
        <div className="kanban">
          {["FASTag matched", "QR scan ready", "Manual verification", "Receipt printed"].map((item, index) => <div key={item}><strong>0{index + 1}</strong><span>{item}</span></div>)}
        </div>
      </article>
    </section>
  );
}
