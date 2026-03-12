export default function AgentCard({ name, status, duration }) {
  return (
    <div className="bg-slate-900 rounded-lg p-4 flex items-center justify-between border border-slate-800 hover:border-slate-700 transition-colors">
      <div className="flex items-center gap-3">
        <div className={`w-2 h-2 rounded-full ${status === "success" ? "bg-emerald-400" : "bg-red-400"}`}></div>
        <div>
          <p className="font-medium text-slate-200 text-sm capitalize">{name?.replace(/_/g, " ")}</p>
          {duration && <p className="text-xs text-slate-600">{duration}s</p>}
        </div>
      </div>
      <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
        status === "success" ? "bg-emerald-950 text-emerald-400 border border-emerald-900" : "bg-red-950 text-red-400 border border-red-900"
      }`}>
        {status}
      </span>
    </div>
  );
}
