import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import UploadReport from "./pages/UploadReport.jsx";
import AddVitals from "./pages/AddVitals.jsx";
import ViewReport from "./pages/ViewReport.jsx";
import Timeline from "./pages/Timeline.jsx";
import Layout from "./components/Layout.jsx";
import { isAuthed } from "./lib/auth.js";

const PrivateRoute = ({ children }) => {
  return isAuthed() ? children : <Navigate to="/login" replace />;
};

export default function RoutesRoot() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/"
        element={
          <PrivateRoute>
            <Layout />
          </PrivateRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="upload" element={<UploadReport />} />
        <Route path="vitals" element={<AddVitals />} />
        <Route path="report/:id" element={<ViewReport />} />
        <Route path="timeline" element={<Timeline />} />
      </Route>
    </Routes>
  );
}