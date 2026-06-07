import { useState } from 'react';

export default function Card({ duckName, breed }) {
  const [energy, setEnergy] = useState(50);
  const [activity, setActivity] = useState("Bebeknya lagi nongkrong santai... 🦆");

  const feedDuck = () => {
    if (energy >= 100) {
      setActivity("Bebeknya kenyang bang! Gak mau makan lagi, ntar mutah 🤮");
    } else {
      setEnergy(prev => Math.min(prev + 25, 100));
      setActivity("Nyam nyam! Bebeknya lahap banget makan dedak 🌾");
    }
  };

  const playDuck = () => {
    if (energy <= 20) {
      setActivity("Bebek lemes bang, butuh makan dulu jangan diajak main! 😭");
    } else {
      setEnergy(prev => Math.max(prev - 30, 0));
      setActivity("Wkwkwk bebeknya lari-lari seneng ngejar bola! ⚽");
    }
  };

  return (
    <div className="bg-white/90 backdrop-blur-sm p-6 rounded-3xl shadow-xl border border-slate-100 hover:shadow-2xl transition-all duration-300">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-2xl font-black text-slate-800">🦆 {duckName}</h2>
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-500">{breed}</p>
        </div>
        
        <div className="text-right">
          <span className="text-xs font-bold text-slate-400 block">Energi: {energy}%</span>
          <div className="w-28 bg-slate-200 h-2.5 rounded-full mt-1 overflow-hidden inline-block">
            <div 
              className={`h-full transition-all duration-500 ${energy > 50 ? 'bg-emerald-500' : energy > 20 ? 'bg-amber-500' : 'bg-rose-500'}`}
              style={{ width: `${energy}%` }}
            ></div>
          </div>
        </div>
      </div>

      <div className="bg-slate-50 p-4 rounded-2xl mb-5 border border-slate-100 min-h-[64px] flex items-center justify-center">
        <p className="text-center text-slate-600 font-medium text-sm italic">
          "{activity}"
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button 
          onClick={feedDuck}
          className="bg-emerald-600 hover:bg-emerald-700 text-white py-3 px-4 rounded-xl font-bold text-sm transition-all shadow-lg shadow-emerald-100 active:scale-95"
        >
          🌾 Kasih Makan
        </button>
        <button 
          onClick={playDuck}
          className="bg-indigo-600 hover:bg-indigo-700 text-white py-3 px-4 rounded-xl font-bold text-sm transition-all shadow-lg shadow-indigo-100 active:scale-95"
        >
          ⚽ Ajak Main
        </button>
      </div>
    </div>
  );
}