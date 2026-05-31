import React from "react";

export default function MetricCard({ label, value, tone = "blue", detail }) {
  return (
    <article className={`metric ${tone}`}>
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{detail}</small>
    </article>
  );
}
