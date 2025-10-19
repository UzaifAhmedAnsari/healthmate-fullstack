import React, { useEffect, useState } from "react";
import api from "../lib/api.js";
import Card from "../components/Card.jsx";
import Loader from "../components/Loader.jsx";
import EmptyState from "../components/EmptyState.jsx";
import Button from "../components/Button.jsx";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [reports, setReports] = useState(null);
  const [vitals, setVitals] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const [r, v] = await Promise.all([api.get("/files?page=1&pageSize=10"), api.get("/vitals?page=1&pageSize=10")]);
    setReports(r.data.data.items);
    setVitals(v.data.data.items);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  if (loading) return <Loader />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-brand-800">Your dashboard</h1>
        <div className="flex gap-2">
          <Link to="/upload"><Button>Upload report</Button></Link>
          <Link to="/vitals"><Button className="bg-accent-500 hover:bg-accent-600">Add vitals</Button></Link>
        </div>
      </div>

      <Card title="Recent reports">
        {!reports?.length ? <EmptyState title="No reports yet" subtitle="Upload your first report to get started" /> :
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {reports.map((r)=>(
              <div key={r._id} className="border border-brand-200 rounded-lg p-3 hover:bg-brand-50 transition">
                <div className="font-medium">{r.filename}</div>
                <div className="text-sm text-brand-700">Type: {r.type} • Date: {new Date(r.reportDate).toLocaleString()}</div>
                <div className="mt-2 flex gap-2">
                  <a href={r.fileUrl} target="_blank" className="text-brand-700 underline">Open</a>
                  <Link to={`/report/${r._id}`} className="text-accent-600 underline">View AI</Link>
                </div>
              </div>
            ))}
          </div>}
      </Card>

      <Card title="Recent vitals">
        {!vitals?.length ? <EmptyState title="No vitals yet" subtitle="Add your readings to track health" /> :
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {vitals.map((v)=>(
              <div key={v._id} className="border border-brand-200 rounded-lg p-3">
                <div className="text-sm text-brand-700">{new Date(v.measureDate).toLocaleString()}</div>
                <div className="mt-1">BP: {v.bpSystolic ?? "-"} / {v.bpDiastolic ?? "-"}</div>
                <div>Sugar: {v.sugar ?? "-"}</div>
                <div>Weight: {v.weight ?? "-"} kg</div>
                {v.notes && <div className="text-sm text-brand-700 mt-1">{v.notes}</div>}
              </div>
            ))}
          </div>}
      </Card>
    </div>
  );
}