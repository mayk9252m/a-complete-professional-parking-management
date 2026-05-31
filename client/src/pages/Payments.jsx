import React from "react";
import { payments } from "../data/mockData.js";
import { useApiData } from "../hooks/useApiData.js";

export default function Payments() {
  const { data } = useApiData("/payments", payments);
  return (
    <section className="page-grid">
      <article className="panel wide">
        <div className="panel-head"><h3>Payment & Billing</h3><button className="primary small">Generate Receipt</button></div>
        <table><tbody>{data.map((payment) => <tr key={payment.receiptNo}><td>{payment.receiptNo}</td><td>{payment.vehicle?.plateNumber}</td><td>{payment.method}</td><td>{payment.durationHours} hrs</td><td>₹{payment.amount}</td><td><span className="pill">{payment.status}</span></td></tr>)}</tbody></table>
      </article>
      <article className="receipt panel">
        <h3>Receipt Preview</h3>
        <p>ParkPro Smart Parking</p>
        <strong>₹90.00</strong>
        <span>FASTag payment confirmed</span>
      </article>
    </section>
  );
}
