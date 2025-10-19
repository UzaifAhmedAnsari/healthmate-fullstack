import React from "react";
export default function Tabs({ tabs, active, onChange }) {
  return (
    <div className="flex gap-2 mb-4">
      {tabs.map((t) => (
        <button
          key={t}
          onClick={() => onChange(t)}
          className={`px-3 py-2 rounded-lg border transition-all ${
            active === t ? "bg-brand-200 border-brand-300 text-brand-800" : "bg-white border-brand-200 hover:bg-brand-50"
          }`}
        >
          {t}
        </button>
      ))}
    </div>
  );
}   