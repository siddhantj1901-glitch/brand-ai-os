"use client";
import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import Badge from "../../components/Badge";

const API = "/api";
const COLORS = ["#6366f1", "#8b5cf6", "#06b6d4", "#10b981", "#f59e0b"];

export default function ProductsPage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch(`${API}/data/products`).then(r => r.json()).then(setProducts).catch(() => {});
  }, []);

  const priceBandData = [
    { band: "Under ₹799", count: 4 },
    { band: "₹800–₹1299", count: 2 },
    { band: "₹1300–₹1999", count: 3 },
    { band: "₹2000+", count: 5 },
  ];

  const product = products[0];
  let features = [], painPoints = [], gaps = [];
  try { features = JSON.parse(product?.features || "[]"); } catch {}
  try { painPoints = JSON.parse(product?.customer_pain_points || "[]"); } catch {}
  try { gaps = JSON.parse(product?.competitor_gap || "[]"); } catch {}

  return (
    <div className="fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white">Product Research</h2>
          <p className="text-slate-500 text-sm mt-1">Market analysis · Competitor gaps · Feature recommendations</p>
        </div>
        <Badge type="live" />
      </div>

      {product ? (
        <>
          <div className="bg-slate-900 rounded-xl p-6 mb-6 border border-slate-800">
            <p className="text-xs text-indigo-400 uppercase tracking-wider font-semibold mb-2">Recommended Concept</p>
            <h3 className="text-xl font-bold text-white mb-1">{product.name}</h3>
            <p className="text-slate-400 text-sm">{product.description}</p>
            <div className="mt-5 grid grid-cols-2 gap-6">
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">Key Features</p>
                <ul className="space-y-1.5">{features.map((f, i) => (
                  <li key={i} className="text-sm text-slate-300 flex gap-2"><span className="text-emerald-400 shrink-0">✓</span>{f}</li>
                ))}</ul>
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">Customer Pain Points</p>
                <ul className="space-y-1.5">{painPoints.map((p, i) => (
                  <li key={i} className="text-sm text-red-400 flex gap-2"><span className="shrink-0">✗</span>{p}</li>
                ))}</ul>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="bg-slate-900 rounded-xl p-5 border border-slate-800">
              <p className="text-sm font-semibold text-slate-300 mb-4">Competitor Price Distribution</p>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={priceBandData} barSize={32}>
                  <XAxis dataKey="band" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid #1e293b", color: "#e2e8f0", borderRadius: "8px" }} />
                  <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                    {priceBandData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-slate-900 rounded-xl p-5 border border-slate-800">
              <p className="text-sm font-semibold text-slate-300 mb-4">Market Gap Analysis</p>
              <ul className="space-y-2.5">{gaps.map((g, i) => (
                <li key={i} className="text-sm text-slate-300 flex gap-2.5 items-start">
                  <span className="text-indigo-400 shrink-0 mt-0.5">→</span>{g}
                </li>
              ))}</ul>
            </div>
          </div>
        </>
      ) : (
        <div className="text-center py-24 text-slate-600">
          <p className="text-sm">Run agents from the dashboard to see product insights.</p>
        </div>
      )}
    </div>
  );
}
