export function Calendar() {
  const days = Array.from({ length: 30 }, (_, i) => i + 1);
  const weekDays = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

  return (
    <div className="w-full max-w-md bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-sm">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-white">Abril 2026</h3>
        <div className="flex gap-2">
           <div className="w-3 h-3 rounded-full bg-brand-blue"></div>
           <div className="w-3 h-3 rounded-full bg-brand-button"></div>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2 mb-4">
        {weekDays.map(d => <div key={d} className="text-[10px] text-center font-bold text-brand-blue uppercase">{d}</div>)}
      </div>

      <div className="grid grid-cols-7 gap-2">
        {days.map(d => (
          <div key={d} className={`aspect-square flex items-center justify-center rounded-lg text-xs transition-all
            ${d === 6 ? 'bg-brand-button text-white shadow-lg' : 'text-brand-text hover:bg-white/10'}`}>
            {d}
          </div>
        ))}
      </div>
    </div>
  );
}