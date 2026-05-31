import React from "react";
import { RevenueBarChart } from "../components/Charts.jsx";
import { revenueByDay } from "../data/mockData.js";
import { useApiData } from "../hooks/useApiData.js";

export default function Reports() {
  const { data } = useApiData("/reports", { revenueByDay });
  return (
    <section className="page-grid">
      <article className="panel wide">
        <div className="panel-head"><h3>Daily, Weekly & Monthly Reports</h3><button className="primary small">Export PDF</button></div>
        <RevenueBarChart data={data.revenueByDay?.length ? data.revenueByDay : revenueByDay} />
      </article>
      <article className="panel">
        <h3>History Tracking</h3>
        <div className="timeline">
          <p><strong>08:30</strong> DL01AB1234 entered B1-01</p>
          <p><strong>10:00</strong> Booking confirmed for B1-04</p>
          <p><strong>12:15</strong> Receipt PM-20260504-A1002 paid</p>
        </div>
      </article>
    </section>
  );
}
