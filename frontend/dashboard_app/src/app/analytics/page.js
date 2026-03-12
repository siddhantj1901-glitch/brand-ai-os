"use client";
import { useEffect, useState } from "react";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from "recharts";

const API = "/api";
const COLORS = ["#e07040", "#4ecdc4", "#f9ca24", "#6c5ce7", "#fd79a8", "#00b894"];

const REVENUE_DATA = [
  { month: "M1", orders: 200, gmv: 269800, profit: 114107 },
  { month: "M2", orders: 350, gmv: 472150, profit: 199679 },
  { month: "M3", orders: 550, gmv: 741950, profit: 313845 },
  { month: "M4", orders: 800, gmv: 1079200, profit: 456482 },
  { month: "M5", orders: 1100, gmv: 1483900, profit: 627490 },
  { month: "M6", orders: 1500, gmv: 2025000, profit: 856575 },
];

export default function AnalyticsPage() {
  const [metrics, setMetrics] = useState([]);

  useEffect(() => {
    fetch(`${API}/data/analytics_metrics`).then(r => r.json()).then(setMetrics).catch(() => {});
  }, []);

  const keyMetrics = metrics.filter(m => ["Gross Margin", "Customer Acquisition Cost", "Average Order Value", "Break Even Units (Mid SKU)"].includes(m.metric_name));

  return (
    <div>
      <h2 className="text-3xl font-bold text-white mb-6">Business Analytics</h2>

      {metrics.length > 0 ? (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {keyMetrics.map((m, i) => (
              <div key={i} className="bg-slate-800 rounded-xl p-4 border-l-4 border-orange-500">
                <p className="text-xs text-slate-400 uppercase tracking-wide">{m.metric_name}</p>
                <p className="text-2xl font-bold text-orange-400 mt-1">{m.metric_value}{m.metric_unit === "%" ? "%" : m.metric_unit === "INR" ? " ₹" : ""}</p>
                <p className="text-xs text-slate-500 mt-1">{m.notes}</p>
              </div>
            ))}
          </div>

          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 mb-6">
            <h3 className="text-slate-200 font-semibold mb-4">6-Month Revenue & Profit Projection</h3>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={REVENUE_DATA}>
                <defs>
                  <linearGradient id="gmv" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#e07040" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#e07040" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="profit" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4ecdc4" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#4ecdc4" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" tick={{ fill: "#94a3b8" }} />
                <YAxis tick={{ fill: "#94a3b8" }} tickFormatter={v => `₹${(v/1000).toFixed(0)}K`} />
                <Tooltip formatter={(v, n) => [`₹${v.toLocaleString()}`, n === "gmv" ? "GMV" : "Gross Profit"]} contentStyle={{ background: "#1e293b", border: "none", color: "#e2e8f0" }} />
                <Area type="monotone" dataKey="gmv" stroke="#e07040" fill="url(#gmv)" strokeWidth={2} />
                <Area type="monotone" dataKey="profit" stroke="#4ecdc4" fill="url(#profit)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <h3 className="text-slate-200 font-semibold mb-4">Monthly Orders Growth</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={REVENUE_DATA}>
                <XAxis dataKey="month" tick={{ fill: "#94a3b8" }} />
                <YAxis tick={{ fill: "#94a3b8" }} />
                <Tooltip contentStyle={{ background: "#1e293b", border: "none", color: "#e2e8f0" }} />
                <Bar dataKey="orders" radius={[4, 4, 0, 0]}>
                  {REVENUE_DATA.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      ) : (
        <div className="text-center py-20 text-slate-500">Run agents to see analytics.</div>
      )}
    </div>
  );
}
