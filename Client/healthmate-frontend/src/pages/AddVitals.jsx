import React, { useState, useEffect } from "react";
import api from "../lib/api.js";
import Card from "../components/Card.jsx";
import Input from "../components/Input.jsx";
import Button from "../components/Button.jsx";
import Loader from "../components/Loader.jsx";

export default function AddVitals() {
  const [form, setForm] = useState({
    bpSystolic: "",
    bpDiastolic: "",
    sugar: "",
    weight: "",
    notes: "",
    measureDate: new Date().toISOString().slice(0,16)
  });
  const [loading, setLoading] = useState(false);
  const [list, setList] = useState(null);
  const [err, setErr] = useState("");


const submit = async (e) => {
  e.preventDefault();
  setLoading(true); setErr("");
  try {
    const payload = {
      ...form,
      bpSystolic: form.bpSystolic ? parseInt(form.bpSystolic) : undefined,
      bpDiastolic: form.bpDiastolic ? parseInt(form.bpDiastolic) : undefined,
      sugar: form.sugar ? parseInt(form.sugar) : undefined,
      weight: form.weight ? parseInt(form.weight) : undefined,
      measureDate: new Date(form.measureDate).toISOString()
    };
    await api.post("/vitals", payload);
    await load();
  } catch (e) {
    setErr(e?.response?.data?.error || "Error");
  } finally { setLoading(false); }
};

  const load = async () => {
    const { data } = await api.get("/vitals?page=1&pageSize=20");
    setList(data.data.items);
  };

  useEffect(()=>{ load(); }, []);

  return (
    <div className="grid md:grid-cols-2 gap-6 fade-in">
      <Card title="Add new vitals">
        <form onSubmit={submit} className="space-y-3">
          <Input label="BP Systolic" type="number" value={form.bpSystolic} onChange={(e)=>setForm({...form, bpSystolic:e.target.value})} />
          <Input label="BP Diastolic" type="number" value={form.bpDiastolic} onChange={(e)=>setForm({...form, bpDiastolic:e.target.value})} />
          <Input label="Sugar" type="number" value={form.sugar} onChange={(e)=>setForm({...form, sugar:e.target.value})} />
          <Input label="Weight (kg)" type="number" value={form.weight} onChange={(e)=>setForm({...form, weight:e.target.value})} />
          <Input label="Notes" value={form.notes} onChange={(e)=>setForm({...form, notes:e.target.value})} />
          <Input label="Date/time" type="datetime-local" value={form.measureDate} onChange={(e)=>setForm({...form, measureDate:e.target.value})} />
          {err && <div className="text-danger-500">{err}</div>}
          <Button disabled={loading}>{loading ? "Saving..." : "Save"}</Button>
        </form>
      </Card>

      <Card title="Recent readings">
        {!list ? <Loader /> :
          <div className="space-y-3">
            {list.map((v)=>(
              <div key={v._id} className="border border-brand-200 rounded-lg p-3">
                <div className="text-sm text-brand-700">{new Date(v.measureDate).toLocaleString()}</div>
                <div>BP: {v.bpSystolic ?? "-"} / {v.bpDiastolic ?? "-"}</div>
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