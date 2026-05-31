import React from "react";
import { users } from "../data/mockData.js";
import { useApiData } from "../hooks/useApiData.js";

export default function UserManagement() {
  const { data } = useApiData("/users", users);
  return (
    <section className="page-grid">
      <article className="panel wide">
        <div className="panel-head"><h3>Role-Based User Management</h3><button className="primary small">Invite User</button></div>
        <table><tbody>{data.map((user) => <tr key={user._id}><td>{user.name}</td><td>{user.email}</td><td>{user.role}</td><td><span className="pill">{user.status}</span></td></tr>)}</tbody></table>
      </article>
    </section>
  );
}
