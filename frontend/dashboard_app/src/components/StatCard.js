export default function StatCard({ title, value, sub, color = "indigo", trend = null }) {
  const colors = {
    indigo: { border: "border-indigo-500", text: "text-indigo-400", bg: "bg-indigo-500/5" },
    green: { border: "border-emerald-500", text: "text-emerald-400", bg: "bg-emerald-500/5" },
    blue: { border: "border-blue-500", text: "text-blue-400", bg: "bg-blue-500/5" },
    violet: { border: "border-violet-500", text: "text-violet-400", bg: "bg-violet-500/5" },
    amber: { border: "border-amber-500", text: "text-amber-400", bg: "bg-amber-500/5" },
  };
  const c = colors[color] || colors.indigo;
  return (
    <div className={`rounded-xl p-4 border-l-4 ${c.border} ${c.bg} bg-slate-900 fade-in`}>
      <p className="text-xs text-slate-500 uppercase tracking-wider font-medium">{title}</p>
      <p className={`text-2xl font-bold mt-1.5 ${c.text}`}>{value ?? "—"}</p>
      <div className="flex items-center gap-2 mt-1">
        {sub && <p className="text-xs text-slate-500">{sub}</p>}
        {trend && <span className={`text-xs font-semibold ${trend > 0 ? "text-emerald-400" : "text-red-400"}`}>{trend > 0 ? `↑ ${trend}%` : `↓ ${Math.abs(trend)}%`}</span>}
      </div>
    </div>
  );
}
