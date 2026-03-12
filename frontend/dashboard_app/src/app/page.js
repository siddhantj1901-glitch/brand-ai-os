"use client";
import { useEffect, useState } from "react";
import StatCard from "../components/StatCard";
import AgentCard from "../components/AgentCard";
import Badge from "../components/Badge";

const API = "/api";

export default function HomePage() {
  const [data, setData] = useState(null);
  const [running, setRunning] = useState(false);
  const [toast, setToast] = useState(null);

  const load = () => fetch(`${API}/dashboard`).then(r => r.json()).then(setData).catch(() => {});

  useEffect(() => { load(); }, []);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 4000);
  };

  const runAll = async () => {
    setRunning(true);
    try {
      await fetch(`${API}/agents/run-all`, { method: "POST" });
      await load();
      showToast("All agents completed successfully");
    } catch {
      showToast("Some agents failed — check logs", "error");
    }
    setRunning(false);
  };

  const overview = data?.overview || {};
  const agentRuns = data?.agent_runs || [];
  const lastRun = agentRuns[0]?.created_at ? new Date(agentRuns[0].created_at).toLocaleString("en-IN") : null;

  return (
    <div className="fade-in">
      {toast && (
        <div className={`fixed top-4 right-4 z-50 px-4 py-3 rounded-xl text-sm font-medium shadow-lg border ${
          toast.type === "success" ? "bg-emerald-950 border-emerald-800 text-emerald-300" : "bg-red-950 border-red-800 text-red-300"
        }`}>
          {toast.type === "success" ? "✓" : "✗"} {toast.msg}
        </div>
      )}

      <div className="flex items-start justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white">Brand OS</h2>
          <p className="text-slate-500 text-sm mt-1">D2C Sandal Brand · India Market Intelligence</p>
          {lastRun && <p className="text-xs text-slate-600 mt-1">Last run: {lastRun}</p>}
        </div>
        <button
          onClick={runAll}
          disabled={running}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 text-white font-semibold px-5 py-2.5 rounded-xl transition-colors text-sm"
        >
          {running ? <><span className="pulse-dot w-2 h-2 bg-white rounded-full inline-block"></span> Running...</> : "▶ Run All Agents"}
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        <StatCard title="Recommended Product" value="Comfort Sandal" sub={overview.recommended_product ? "Arch-support EVA" : "Run agents"} color="indigo" />
        <StatCard title="Launch Price" value={overview.suggested_price ? `₹${overview.suggested_price}` : "—"} sub="Entry mid-SKU" color="green" />
        <StatCard title="Gross Margin" value={overview.estimated_margin ? `${overview.estimated_margin}%` : "—"} sub="Projected" color="violet" trend={overview.estimated_margin ? 2.1 : null} />
        <StatCard title="Top Supplier" value={overview.top_supplier ?? "—"} sub="Best value pick" color="blue" />
        <StatCard title="Brand Concept" value={overview.top_brand_concept ?? "—"} sub="Highest scored" color="indigo" />
        <StatCard title="Est. CAC" value={overview.cac_estimate ? `₹${overview.cac_estimate}` : "—"} sub="D2C average" color="amber" />
      </div>

      {agentRuns.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">Agent Status</h3>
            <div className="space-y-2">
              {agentRuns.slice(0, 6).map((r, i) => (
                <AgentCard key={i} name={r.agent_name} status={r.status} duration={r.run_duration_seconds} />
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">Data Sources</h3>
            <div className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden">
              {[
                { name: "Google Trends", desc: "India search interest", status: "live" },
                { name: "Reddit API", desc: "Consumer sentiment", status: "live" },
                { name: "Frankfurter API", desc: "INR exchange rate", status: "live" },
                { name: "Google Sheets", desc: "Your custom data", status: "sample" },
              ].map((s, i) => (
                <div key={i} className={`flex items-center justify-between px-4 py-3 ${i < 3 ? "border-b border-slate-800" : ""}`}>
                  <div>
                    <p className="text-sm text-slate-300">{s.name}</p>
                    <p className="text-xs text-slate-600">{s.desc}</p>
                  </div>
                  <Badge type={s.status} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {agentRuns.length === 0 && (
        <div className="text-center py-24 text-slate-600">
          <p className="text-6xl mb-4 opacity-20">⬡</p>
          <p className="text-lg font-medium text-slate-500">No data yet</p>
          <p className="text-sm mt-2">Click "Run All Agents" to populate your dashboard</p>
        </div>
      )}
    </div>
  );
}
