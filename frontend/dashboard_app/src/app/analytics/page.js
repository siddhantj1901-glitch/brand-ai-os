"use client";
import { useEffect, useState } from "react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from "recharts";
import Badge from "../../components/Badge";

const API = "/api";
const COLORS = ["#6366f1", "#8b5cf6", "#06b6d4", "#10b981", "#f59e0b", "#f97316"];

const REVENUE_DATA = [
  { month: "M1", orders: 200, gmv: 270, profit: 114 },
  { month: "M2", orders: 350, gmv: 472, profit: 200 },
  { month: "M3", orders: 550, gmv: 742, profit: 314 },
  { month: "M4", orders: 800, gmv: 1079, profit: 456 },
  { month: "M5", orders: 1100, gmv: 1484, profit: 627 },
  { month: "M6", orders: 1500, gmv: 2025, profit: 857 },
];

export default function AnalyticsPage() {
  const [metrics, setMetrics] = useState([]);
  useEffect(() => {
    fetch(`${API}/data/analytics_metrics`).then(r => r.json()).then(setMetrics).catch(() => {});
  }, []);

  const keyMetrics = metrics.filter(m => ["Gross Margin", "Customer Acquisition Cost", "Average Order Value", "Break Even Units (Mid SKU)"].includes(m.metric_name));
  const inrMetric = metrics.find(m => m.metric_name === "USD/INR Rate");

  return (
    <div className="fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white">Business Analytics</h2>
          <p className="text-slate-500 text-sm mt-1">Revenue projections · KPIs · Break-even · Unit economics</p>
        </div>
        <Badge type="live" />
      </div>

      {metrics.length > 0 ? (
        <>
          {inrMetric && (
            <div className="bg-emerald-950/30 border border-emerald-900/40 rounded-lg px-4 py-2 mb-5 flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-dot"></span>
              <p className="text-xs text-emerald-300">Live USD/INR: <strong>₹{inrMetric.metric_value}</strong> · {inrMetric.notes}</p>
            </div>
          )}

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {keyMetrics.map((m, i) => {
              const colors = ["indigo", "violet", "blue", "amber"];
              const textColors = ["text-indigo-400", "text-violet-400", "text-blue-400", "text-amber-400"];
              const bgColors = ["bg-indigo-950/20", "bg-violet-950/20", "bg-blue-950/20", "bg-amber-950/20"];
              const borderColors = ["border-indigo-800/40", "border-violet-800/40", "border-blue-800/40", "border-amber-800/40"];
              return (
                <div key={i} className={`${bgColors[i]} rounded-xl p-4 border ${borderColors[i]}`}>
                  <p className="text-xs text-slate-500 uppercase tracking-wider">{m.metric_name}</p>
                  <p className={`text-2xl font-bold mt-1.5 ${textColors[i]}`}>
                    {m.metric_value}{m.metric_unit === "%" ? "%" : m.metric_unit === "INR" ? " ₹" : ""}
                  </p>
                  <p className="text-xs text-slate-600 mt-1">{m.notes}</p>
                </div>
              );
            })}
          </div>

          <div className="bg-slate-900 rounded-xl p-6 border border-slate-800 mb-5">
            <p className="text-sm font-semibold text-slate-300 mb-1">6-Month Revenue & Profit (₹K)</p>
            <p className="text-xs text-slate-600 mb-4">GMV vs Gross Profit projection</p>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={REVENUE_DATA}>
                <defs>
                  <linearGradient id="gGMV" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gProfit" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" tick={{ fill: "#475569", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#475569", fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}K`} />
                <Tooltip formatter={(v, n) => [`₹${v}K`, n === "gmv" ? "GMV" : "Gross Profit"]} contentStyle={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: "8px", color: "#e2e8f0" }} />
                <Area type="monotone" dataKey="gmv" stroke="#6366f1" fill="url(#gGMV)" strokeWidth={2} />
                <Area type="monotone" dataKey="profit" stroke="#10b981" fill="url(#gProfit)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-slate-900 rounded-xl p-6 border border-slate-800">
            <p className="text-sm font-semibold text-slate-300 mb-4">Monthly Orders Growth</p>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={REVENUE_DATA} barSize={36}>
                <XAxis dataKey="month" tick={{ fill: "#475569", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#475569", fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: "8px", color: "#e2e8f0" }} />
                <Bar dataKey="orders" radius={[4, 4, 0, 0]}>
                  {REVENUE_DATA.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      ) : (
        <div className="text-center py-24 text-slate-600 text-sm">Run agents to see analytics.</div>
      )}
    </div>
  );
}
