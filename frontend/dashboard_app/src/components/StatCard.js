export default function StatCard({ title, value, sub, color = "orange" }) {
  const colors = {
    orange: "border-orange-500 text-orange-400",
    green: "border-green-500 text-green-400",
    blue: "border-blue-500 text-blue-400",
    purple: "border-purple-500 text-purple-400",
  };
  return (
    <div className={`bg-slate-800 rounded-xl p-5 border-l-4 ${colors[color]}`}>
      <p className="text-xs text-slate-400 uppercase tracking-wide">{title}</p>
      <p className={`text-2xl font-bold mt-1 ${colors[color].split(" ")[1]}`}>{value ?? "—"}</p>
      {sub && <p className="text-xs text-slate-500 mt-1">{sub}</p>}
    </div>
  );
}
