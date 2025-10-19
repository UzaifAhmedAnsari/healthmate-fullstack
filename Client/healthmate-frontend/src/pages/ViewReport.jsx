import React, { useEffect, useState, useCallback } from "react";
import { useParams } from "react-router-dom";
import api from "../lib/api.js";
import Card from "../components/Card.jsx";
import Loader from "../components/Loader.jsx";
import Tabs from "../components/Tabs.jsx";
import Button from "../components/Button.jsx";
import { Document, Page } from "react-pdf";

export default function ViewReport() {
  const { id } = useParams();
  const [report, setReport] = useState(null);
  const [insight, setInsight] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("Summary");
  const [err, setErr] = useState("");
  const [pdfData, setPdfData] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setErr("");
    try {
      const { data: reportData } = await api.get(`/files/${id}`);
      setReport(reportData.data);
    } catch (e) {
      setErr(e?.response?.data?.error || "Error loading report");
    } finally {
      setLoading(false);
    }
  }, [id]);

  const loadInsight = useCallback(async () => {
    try {
      const insightRes = await api.get(`/ai/insight/${id}`);
      setInsight(insightRes.data.data || null);
    } catch {
      
      setInsight(null);
    }
  }, [id]);

  useEffect(() => {
    load();
    loadInsight();
  }, [load, loadInsight]);

  const analyze = async () => {
    setErr("");
    try {
      const { data } = await api.post(`/ai/analyze/${id}`);
      setInsight(data.data);
    } catch (e) {
      setErr(e?.response?.data?.error || "AI error");
    }
  };

  
  const loadPdf = useCallback(async () => {
    if (report) {
      try {
        const response = await api.get(`/files/${id}/download`, {
          responseType: "arraybuffer", 
        });
        setPdfData(new Uint8Array(response.data));
      } catch (e) {
        setErr(e?.response?.data?.error || "Error loading PDF");
      }
    }
  }, [report, id]);

  useEffect(() => {
    loadPdf();
  }, [loadPdf]);

  if (loading) return <Loader />;

  return (
    <div className="space-y-6 fade-in">
      <Card title="Report preview">
        {!report ? (
          <div className="text-danger-500">Report not found</div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <div className="text-sm text-brand-700">Filename: {report.filename}</div>
              <div className="text-sm text-brand-700">Type: {report.type}</div>
              <div className="text-sm text-brand-700">
                Date: {new Date(report.reportDate).toLocaleString()}
              </div>
              <div className="mt-2">
                <a href={report.fileUrl} target="_blank" className="text-brand-700 underline">
                  Open file
                </a>
              </div>
            </div>
            {pdfData ? (
              <Document file={{ data: pdfData }} className="w-full h-80 border rounded-xl">
                <Page pageNumber={1} width={300} />
              </Document>
            ) : (
              <div className="w-full h-80 border rounded-xl flex items-center justify-center">
                {err ? <div className="text-danger-500">{err}</div> : <Loader />}
              </div>
            )}
          </div>
        )}
      </Card>

      <Card title="AI insights">
        {!insight ? (
          <div>
            <div className="text-brand-700 mb-2">No insight yet. Generate using Gemini.</div>
            <Button onClick={analyze}>Generate AI summary</Button>
          </div>
        ) : (
          <>
            <Tabs
              tabs={["Summary", "Urdu", "Highlights", "Doctor Qs", "Diet", "Remedies"]}
              active={tab}
              onChange={setTab}
            />
            {tab === "Summary" && <div className="whitespace-pre-wrap">{insight.englishSummary}</div>}
            {tab === "Urdu" && <div className="whitespace-pre-wrap">{insight.urduSummary}</div>}
            {tab === "Highlights" && (
              <ul className="list-disc pl-5">
                {insight.highlights?.map((h, i) => <li key={i}>{h}</li>)}
              </ul>
            )}
            {tab === "Doctor Qs" && (
              <ul className="list-disc pl-5">
                {insight.doctorQuestions?.map((h, i) => <li key={i}>{h}</li>)}
              </ul>
            )}
            {tab === "Diet" && (
              <ul className="list-disc pl-5">
                {insight.dietSuggestions?.map((h, i) => <li key={i}>{h}</li>)}
              </ul>
            )}
            {tab === "Remedies" && (
              <ul className="list-disc pl-5">
                {insight.homeRemedies?.map((h, i) => <li key={i}>{h}</li>)}
              </ul>
            )}
            <div className="mt-4 text-sm text-warning-500">
              {insight.disclaimer || "AI is for understanding only, not for medical advice."}
            </div>
          </>
        )}
        {err && <div className="text-danger-500 mt-2">{err}</div>}
      </Card>
    </div>
  );
}