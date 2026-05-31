import React, { useState } from "react";
import { Lock, Mail, ParkingCircle, UserPlus } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const { login } = useAuth();
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("superadmin@parkpro.com");
  const [password, setPassword] = useState("Admin@123");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    await login(email, password);
    setBusy(false);
  }

  return (
    <div className="auth-shell">
      <section className="auth-art">
        <div className="brand-mark"><ParkingCircle size={34} /> ParkPro</div>
        <h1>Parking operations, billing, booking, and access control in one command center.</h1>
        <div className="auth-metrics">
          <div><strong>36</strong><span>Live Slots</span></div>
          <div><strong>98.2%</strong><span>FASTag Match</span></div>
          <div><strong>24/7</strong><span>CCTV Ready</span></div>
        </div>
      </section>
      <form className="auth-panel" onSubmit={submit}>
        <div>
          <p className="eyebrow">{mode === "login" ? "Secure Access" : "Create Account"}</p>
          <h2>{mode === "login" ? "Login to ParkPro" : "Register Vehicle Owner"}</h2>
        </div>
        {mode === "register" && <label><UserPlus size={18} /><input placeholder="Full name" /></label>}
        <label><Mail size={18} /><input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" /></label>
        <label><Lock size={18} /><input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" type="password" /></label>
        <button className="primary" disabled={busy}>{busy ? "Authorizing..." : mode === "login" ? "Login" : "Register"}</button>
        <button className="link-btn" type="button" onClick={() => setMode(mode === "login" ? "register" : "login")}>
          {mode === "login" ? "Need a user account?" : "Already registered?"}
        </button>
      </form>
    </div>
  );
}
