import React from "react";

export default function SettingsPage() {
  return (
    <section className="page-grid">
      <article className="panel">
        <h3>System Settings</h3>
        <div className="settings-list">
          <label><span>Base parking rate</span><input defaultValue="40" /></label>
          <label><span>Hourly car rate</span><input defaultValue="25" /></label>
          <label><span>Notification threshold</span><input defaultValue="80%" /></label>
        </div>
      </article>
      <article className="panel">
        <h3>Data Backup & Restore</h3>
        <div className="backup-actions">
          <button className="primary">Create Backup</button>
          <button>Restore Backup</button>
          <button>Download Database JSON</button>
        </div>
      </article>
      <article className="panel wide">
        <h3>Alerts & Notifications</h3>
        <div className="timeline">
          <p><strong>Warning</strong> B1 occupancy crossed 80% utilization.</p>
          <p><strong>Info</strong> CCTV camera CAM-B2 heartbeat received.</p>
          <p><strong>Success</strong> Backup completed at 02:00 AM.</p>
        </div>
      </article>
    </section>
  );
}
