import React from "react";

export function RevenueLineChart({ data }) {
  const values = data.map((item) => Number(item.revenue || 0));
  const max = Math.max(...values, 1);
  const points = data
    .map((item, index) => {
      const x = 32 + index * (536 / Math.max(data.length - 1, 1));
      const y = 230 - (Number(item.revenue || 0) / max) * 180;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <div className="native-chart">
      <svg viewBox="0 0 600 280" role="img" aria-label="Revenue trend chart">
        <path className="grid-line" d="M32 50H568M32 110H568M32 170H568M32 230H568" />
        <polyline className="chart-line" points={points} />
        {data.map((item, index) => {
          const x = 32 + index * (536 / Math.max(data.length - 1, 1));
          const y = 230 - (Number(item.revenue || 0) / max) * 180;
          return <circle className="chart-dot" key={item._id || item.name} cx={x} cy={y} r="5" />;
        })}
      </svg>
      <div className="chart-labels">{data.map((item) => <span key={item._id || item.name}>{item._id || item.name}</span>)}</div>
    </div>
  );
}

export function SlotDonutChart({ data }) {
  const total = data.reduce((sum, item) => sum + Number(item.value || 0), 0) || 1;
  let offset = 25;
  return (
    <div className="donut-wrap">
      <svg viewBox="0 0 120 120" className="donut" role="img" aria-label="Slot status chart">
        <circle className="donut-bg" cx="60" cy="60" r="42" />
        {data.map((item) => {
          const length = (Number(item.value || 0) / total) * 264;
          const circle = (
            <circle
              className="donut-segment"
              cx="60"
              cy="60"
              key={item.name}
              r="42"
              stroke={item.color}
              strokeDasharray={`${length} ${264 - length}`}
              strokeDashoffset={-offset}
            />
          );
          offset += length;
          return circle;
        })}
        <text x="60" y="58" textAnchor="middle" className="donut-total">{total}</text>
        <text x="60" y="74" textAnchor="middle" className="donut-label">slots</text>
      </svg>
      <div className="legend">
        {data.map((item) => (
          <span key={item.name}><i style={{ background: item.color }} />{item.name}: {item.value}</span>
        ))}
      </div>
    </div>
  );
}

export function RevenueBarChart({ data }) {
  const max = Math.max(...data.map((item) => Number(item.revenue || 0)), 1);
  return (
    <div className="bar-chart">
      {data.map((item) => (
        <div className="bar-item" key={item._id || item.name}>
          <div className="bar-track"><span style={{ height: `${(Number(item.revenue || 0) / max) * 100}%` }} /></div>
          <small>{item._id || item.name}</small>
        </div>
      ))}
    </div>
  );
}
