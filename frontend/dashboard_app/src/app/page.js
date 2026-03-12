"use client";
import { useEffect, useState } from "react";
import StatCard from "../components/StatCard";
import AgentCard from "../components/AgentCard";

const API = "/api";

export default function HomePage() {
  const [data, setData] = useState(null);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    fetch(`${API}/dashboard`).then(r => r.json()).then(setData).catch(() => {});
  }, []);

  const runAll = async () => {
    setRunning(true);
    await fetch(`${API}/agents/run-all`, { method: "POST" });
    const d = await fetch(`${API}/dashboard`).then(r => r.json());
    setData(d);
    setRunning(false);
  };

  const overview = data?.overview || {};
  const agentRuns = data?.agent_runs || [];

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-white">Brand OS Dashboard</h2>
          <p className="text-slate-400 mt-1">D2C Sandal Brand · India Market Intelligence</p>
        </div>
        <button
          onClick={runAll}
          disabled={running}
          className="bg-orange-500 hover:bg-orange-600 disabled:bg-slate-600 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors"
        >
          {running ? "Running Agents..." : "Run All Agents"}
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        <StatCard title="Recommended Product" value={overview.recommended_product ? "Comfort Sandal" : "—"} sub={overview.recommended_product} color="orange" />
        <StatCard title="Launch Price" value={overview.suggested_price ? `₹${overview.suggested_price}` : "—"} sub="Entry mid-SKU" color="green" />
        <StatCard title="Gross Margin" value={overview.estimated_margin ? `${overview.estimated_margin}%` : "—"} sub="Projected" color="blue" />
        <StatCard title="Top Supplier" value={overview.top_supplier ?? "—"} sub="Best value pick" color="purple" />
        <StatCard title="Brand Concept" value={overview.top_brand_concept ?? "—"} sub="Highest scored" color="orange" />
        <StatCard title="Est. CAC" value={overview.cac_estimate ? `₹${overview.cac_estimate}` : "—"} sub="D2C average" color="green" />
      </div>

      {agentRuns.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-slate-200 mb-3">Recent Agent Runs</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {agentRuns.map((r, i) => (
              <AgentCard key={i} name={r.agent_name} status={r.status} duration={r.run_duration_seconds} />
            ))}
          </div>
        </div>
      )}

      {agentRuns.length === 0 && (
        <div className="text-center py-20 text-slate-500">
          <p className="text-5xl mb-4">🤖</p>
          <p className="text-lg">No agent data yet.</p>
          <p className="text-sm mt-2">Click "Run All Agents" to populate the dashboard.</p>
        </div>
      )}
    </div>
  );
}
