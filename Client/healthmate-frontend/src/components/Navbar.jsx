import React from "react";
import { NavLink } from "react-router-dom";
import { logout } from "../lib/auth.js";

const linkCls = ({ isActive }) =>
  `px-3 py-2 rounded-lg transition-all ${isActive ? "bg-brand-200 text-brand-800" : "hover:bg-brand-100"}`;

export default function Navbar() {
  return (
    <header className="bg-white/70 backdrop-blur border-b border-brand-100">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <div className="font-bold text-brand-700 tracking-wide">HealthMate</div>
        <nav className="flex gap-2">
          <NavLink to="/" className={linkCls}>Dashboard</NavLink>
          <NavLink to="/upload" className={linkCls}>Upload</NavLink>
          <NavLink to="/vitals" className={linkCls}>Vitals</NavLink>
          <NavLink to="/timeline" className={linkCls}>Timeline</NavLink>
          <button className="ml-3 px-3 py-2 rounded-lg bg-danger-500 text-white hover:opacity-90" onClick={logout}>
            Logout
          </button>
        </nav>
      </div>
    </header>
  );
}