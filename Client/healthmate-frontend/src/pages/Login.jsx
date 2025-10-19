import React, { useState } from "react";
import api from "../lib/api.js";
import { setAuth } from "../lib/auth.js";
import Input from "../components/Input.jsx";
import Button from "../components/Button.jsx";
import Card from "../components/Card.jsx";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const nav = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true); setErr("");
    try {
      const { data } = await api.post("/auth/login", form);
      setAuth(data.data.token);
      nav("/");
    } catch (e) {
      setErr(e?.response?.data?.error || "Error");
    } finally { setLoading(false); }
  };

  return (
    <div className="max-w-md mx-auto mt-12 fade-in">
      <Card title="Welcome back">
        <form onSubmit={submit} className="space-y-3">
          <Input label="Email" type="email" value={form.email} onChange={(e)=>setForm({...form, email:e.target.value})} />
          <Input label="Password" type="password" value={form.password} onChange={(e)=>setForm({...form, password:e.target.value})} />
          {err && <div className="text-danger-500">{err}</div>}
          <Button disabled={loading}>{loading ? "Logging in..." : "Login"}</Button>
        </form>
        <div className="mt-3 text-sm">
          New here? <Link to="/register" className="text-brand-700 underline">Create account</Link>
        </div>
      </Card>
    </div>
  );
}