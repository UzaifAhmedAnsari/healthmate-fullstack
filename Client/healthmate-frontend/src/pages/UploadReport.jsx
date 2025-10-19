import React, { useState } from "react";
import api from "../lib/api.js";
import Card from "../components/Card.jsx";
import FileDrop from "../components/FileDrop.jsx";
import Select from "../components/Select.jsx";
import Input from "../components/Input.jsx";
import Button from "../components/Button.jsx";
import { useNavigate } from "react-router-dom";

export default function UploadReport() {
  const nav = useNavigate();
  const [file, setFile] = useState(null);
  const [type, setType] = useState("lab");
  const [date, setDate] = useState(() => new Date().toISOString().slice(0,16));
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    if (!file) return setErr("Please select a file");
    setLoading(true); setErr("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("type", type);
      fd.append("reportDate", new Date(date).toISOString());
      const { data } = await api.post("/files/upload", fd);
      nav(`/report/${data.data._id}`);
    } catch (e) {
      setErr(e?.response?.data?.error || "Upload error");
    } finally { setLoading(false); }
  };

  return (
    <div className="max-w-2xl mx-auto fade-in">
      <Card title="Upload a medical report">
        <form onSubmit={submit} className="space-y-4">
          <FileDrop onFile={setFile} />
          <Select label="Report type" value={type} onChange={(e)=>setType(e.target.value)}>
            <option value="lab">Lab</option>
            <option value="xray">X-Ray</option>
            <option value="ultrasound">Ultrasound</option>
            <option value="prescription">Prescription</option>
            <option value="other">Other</option>
          </Select>
          <Input label="Report date/time" type="datetime-local" value={date} onChange={(e)=>setDate(e.target.value)} />
          {err && <div className="text-danger-500">{err}</div>}
          <Button disabled={loading}>{loading ? "Uploading..." : "Upload"}</Button>
        </form>
      </Card>
    </div>
  );
}