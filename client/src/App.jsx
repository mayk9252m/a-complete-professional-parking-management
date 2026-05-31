import React, { useState } from "react";
import { BarChart3, Bell, Car, ClipboardList, CreditCard, LayoutDashboard, LogOut, Moon, Search, Settings, Shield, Sun, Users } from "lucide-react";
import { useAuth } from "./context/AuthContext.jsx";
import { AdminDashboard, StaffDashboard } from "./pages/Dashboard.jsx";
import Login from "./pages/Login.jsx";
import SlotManagement from "./pages/SlotManagement.jsx";
import VehicleEntryExit from "./pages/VehicleEntryExit.jsx";
import Reports from "./pages/Reports.jsx";
import UserManagement from "./pages/UserManagement.jsx";
import SettingsPage from "./pages/SettingsPage.jsx";
import Payments from "./pages/Payments.jsx";

const pages = [
  { id: "admin", label: "Admin Dashboard", icon: LayoutDashboard, roles: ["SUPER_ADMIN"] },
  { id: "staff", label: "Staff Dashboard", icon: Shield, roles: ["SUPER_ADMIN", "STAFF"] },
  { id: "slots", label: "Parking Slots", icon: Car, roles: ["SUPER_ADMIN", "STAFF"] },
  { id: "vehicles", label: "Entry / Exit", icon: Search, roles: ["SUPER_ADMIN", "STAFF"] },
  { id: "reports", label: "Reports", icon: BarChart3, roles: ["SUPER_ADMIN", "STAFF"] },
  { id: "users", label: "Users", icon: Users, roles: ["SUPER_ADMIN"] },
  { id: "payments", label: "Billing", icon: CreditCard, roles: ["SUPER_ADMIN", "STAFF"] },
  { id: "settings", label: "Settings", icon: Settings, roles: ["SUPER_ADMIN", "STAFF", "USER"] }
];

export default function App() {
  const { user, logout } = useAuth();
  const [page, setPage] = useState("admin");
  const [dark, setDark] = useState(false);

  if (!user) return <Login />;

  const visiblePages = pages.filter((item) => item.roles.includes(user.role));
  const safePages = visiblePages.length ? visiblePages : pages.filter((item) => item.roles.includes("SUPER_ADMIN"));
  const activePage = safePages.some((item) => item.id === page) ? page : safePages[0].id;
  const displayName = user.name || user.email || "ParkPro User";
  const displayRole = user.role ? user.role.replace("_", " ") : "USER";

  return (
    <div className={`app ${dark ? "dark" : ""}`}>
      <aside className="sidebar">
        <div className="brand"><span>PP</span><strong>ParkPro</strong></div>
        <nav>
          {safePages.map((item) => {
            const Icon = item.icon;
            return (
              <button className={activePage === item.id ? "active" : ""} key={item.id} onClick={() => setPage(item.id)}>
                <Icon size={18} /> {item.label}
              </button>
            );
          })}
        </nav>
      </aside>
      <main>
        <header className="topbar">
          <div>
            <p className="eyebrow">Smart Parking Command Center</p>
            <h1>{pages.find((item) => item.id === activePage)?.label}</h1>
          </div>
          <div className="top-actions">
            <button className="icon-btn"><Bell size={18} /></button>
            <button className="icon-btn" onClick={() => setDark(!dark)}>{dark ? <Sun size={18} /> : <Moon size={18} />}</button>
            <div className="profile"><span>{displayName.slice(0, 1)}</span><div><strong>{displayName}</strong><small>{displayRole}</small></div></div>
            <button className="icon-btn" onClick={logout}><LogOut size={18} /></button>
          </div>
        </header>
        {activePage === "admin" && <AdminDashboard />}
        {activePage === "staff" && <StaffDashboard />}
        {activePage === "slots" && <SlotManagement />}
        {activePage === "vehicles" && <VehicleEntryExit />}
        {activePage === "reports" && <Reports />}
        {activePage === "users" && <UserManagement />}
        {activePage === "payments" && <Payments />}
        {activePage === "settings" && <SettingsPage />}
      </main>
      <button className="mobile-fab"><ClipboardList size={20} /></button>
    </div>
  );
}
