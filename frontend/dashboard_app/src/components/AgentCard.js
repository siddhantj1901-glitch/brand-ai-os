export default function AgentCard({ name, status, duration }) {
  return (
    <div className="bg-slate-800 rounded-lg p-4 flex items-center justify-between">
      <div>
        <p className="font-medium text-slate-200 capitalize">{name?.replace(/_/g, " ")}</p>
        <p className="text-xs text-slate-500">{duration ? `${duration}s` : ""}</p>
      </div>
      <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
        status === "success" ? "bg-green-900 text-green-400" : "bg-red-900 text-red-400"
      }`}>
        {status}
      </span>
    </div>
  );
}
