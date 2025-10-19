import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar.jsx";

export default function Layout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-50 via-white to-brand-100">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-6 fade-in">
        <Outlet />
      </main>
    </div>
  );
}