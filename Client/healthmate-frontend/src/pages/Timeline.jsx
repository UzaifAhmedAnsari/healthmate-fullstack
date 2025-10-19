import React, { useEffect, useState } from "react";
import api from "../lib/api.js";
import Card from "../components/Card.jsx";
import Loader from "../components/Loader.jsx";

export default function Timeline() {
  const [reports, setReports] = useState(null);
  const [vitals, setVitals] = useState(null);

  useEffect(() => {
    const load = async () => {
      const r = await api.get("/files?page=1&pageSize=999");
      const v = await api.get("/vitals?page=1&pageSize=999");
      setReports(r.data.data.items);
      setVitals(v.data.data.items);
    };
    load();
  }, []);

  if (!reports || !vitals) return <Loader />;

  const events = [
    ...reports.map((r) => ({ type: "report", date: new Date(r.reportDate).getTime(), data: r })),
    ...vitals.map((v) => ({ type: "vitals", date: new Date(v.measureDate).getTime(), data: v }))
  ].sort((a, b) => b.date - a.date);

  return (
    <div className="fade-in">
      <Card title="Health timeline">
        <div className="relative">
          <div className="absolute left-3 top-0 bottom-0 w-1 bg-brand-200 rounded"></div>
          <div className="space-y-6">
            {events.map((e, idx) => (
              <div key={idx} className="relative pl-10">
                <div className="absolute left-0 top-2 w-6 h-6 rounded-full bg-brand-400 border-2 border-white shadow"></div>
                <div className="bg-white border border-brand-200 rounded-lg p-3">
                  <div className="text-sm text-brand-700">{new Date(e.date).toLocaleString()}</div>
                  {e.type === "report" ? (
                    <>
                      <div className="font-medium">Report: {e.data.filename} ({e.data.type})</div>
                      <a href={e.data.fileUrl} target="_blank" className="text-brand-700 underline">Open</a>
                    </>
                  ) : (
                    <>
                      <div className="font-medium">Vitals</div>
                      <div>BP: {e.data.bpSystolic ?? "-"} / {e.data.bpDiastolic ?? "-"}</div>
                      <div>Sugar: {e.data.sugar ?? "-"}</div>
                      <div>Weight: {e.data.weight ?? "-"} kg</div>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}