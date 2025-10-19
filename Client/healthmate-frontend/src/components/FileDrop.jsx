import React, { useRef, useState } from "react";

export default function FileDrop({ onFile }) {
  const ref = useRef();
  const [drag, setDrag] = useState(false);

  return (
    <div
      className={`border-2 border-dashed p-6 rounded-xl ${drag ? "border-brand-500 bg-brand-50" : "border-brand-200"}`}
      onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
      onDragLeave={() => setDrag(false)}
      onDrop={(e) => {
        e.preventDefault(); setDrag(false);
        const file = e.dataTransfer.files?.[0];
        if (file) onFile(file);
      }}
      onClick={() => ref.current.click()}
    >
      <p className="text-brand-700 mb-2">Drag & drop report (PDF/Image) or click to select</p>
      <input type="file" className="hidden" ref={ref} onChange={(e) => onFile(e.target.files[0])} />
    </div>
  );
}