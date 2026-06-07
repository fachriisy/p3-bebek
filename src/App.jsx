import { useState } from 'react';
import Card from './Card';

export default function App() {
  const [customName, setCustomName] = useState("Bebek Gacor");

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 font-sans text-slate-800">
      <div className="max-w-xl w-full">
        
        <div className="mb-8 text-center">
          <span className="bg-indigo-100 text-indigo-700 text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-widest shadow-sm inline-block">
            P3 Bebek — Iseng-iseng
          </span>
          <h1 className="text-4xl font-black text-slate-800 mt-3 mb-1 tracking-tight">
            Simulator <span className="text-indigo-600">Ngurus Bebek</span>
          </h1>
          <p className="text-slate-500 text-sm font-medium">PressF.</p>
        </div>

        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 mb-6">
          <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Ubah Nama Bebek 1:</label>
          <input 
            type="text" 
            value={customName}
            onChange={(e) => setCustomName(e.target.value)}
            placeholder="Tulis nama disini..."
            className="w-full bg-slate-50 border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white rounded-xl px-4 py-2.5 text-sm font-semibold transition-all"
          />
        </div>

        <div className="grid gap-5">
          <Card duckName={customName || "Bebek Utama"} label="Bebek 1 (Props Dinamis)" />
          <Card duckName="Bebek Cadangan" label="Bebek 2 (Props Statis)" />
        </div>

        <p className="text-center text-xs text-slate-400 mt-8">
          React Components, Dynamic Props, Multi-State Hooks, Input State Binding, Tailwind CSS.
        </p>

      </div>
    </div>
  );
}