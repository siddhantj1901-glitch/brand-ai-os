"use client";
import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

const API = "/api";
const COLORS = ["#e07040", "#4ecdc4", "#f9ca24", "#6c5ce7", "#fd79a8"];

export default function ProductsPage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch(`${API}/data/products`).then(r => r.json()).then(setProducts).catch(() => {});
  }, []);

  const priceBandData = [
    { band: "Under ₹799", count: 4, label: "Budget" },
    { band: "₹800–₹1299", count: 2, label: "Entry Mid" },
    { band: "₹1300–₹1999", count: 3, label: "Mid Premium" },
    { band: "₹2000+", count: 5, label: "Premium" },
  ];

  const product = products[0];
  let features = [], painPoints = [], gaps = [];
  try { features = JSON.parse(product?.features || "[]"); } catch {}
  try { painPoints = JSON.parse(product?.customer_pain_points || "[]"); } catch {}
  try { gaps = JSON.parse(product?.competitor_gap || "[]"); } catch {}

  return (
    <div>
      <h2 className="text-3xl font-bold text-white mb-6">Product Research</h2>

      {product ? (
        <>
          <div className="bg-slate-800 rounded-xl p-6 mb-6 border border-slate-700">
            <h3 className="text-orange-400 font-semibold text-lg mb-2">Recommended Concept</h3>
            <p className="text-white font-bold text-xl">{product.name}</p>
            <p className="text-slate-400 mt-1">{product.description}</p>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-slate-500 uppercase mb-2">Key Features</p>
                <ul className="space-y-1">{features.map((f, i) => <li key={i} className="text-sm text-slate-300">✓ {f}</li>)}</ul>
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase mb-2">Customer Pain Points</p>
                <ul className="space-y-1">{painPoints.map((p, i) => <li key={i} className="text-sm text-red-400">✗ {p}</li>)}</ul>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
              <h3 className="text-slate-200 font-semibold mb-4">Competitor Price Distribution</h3>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={priceBandData}>
                  <XAxis dataKey="band" tick={{ fill: "#94a3b8", fontSize: 11 }} />
                  <YAxis tick={{ fill: "#94a3b8", fontSize: 11 }} />
                  <Tooltip contentStyle={{ background: "#1e293b", border: "none", color: "#e2e8f0" }} />
                  <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                    {priceBandData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
              <h3 className="text-slate-200 font-semibold mb-4">Market Gap Analysis</h3>
              <ul className="space-y-2">{gaps.map((g, i) => (
                <li key={i} className="text-sm text-slate-300 flex gap-2"><span className="text-orange-400 mt-0.5">→</span>{g}</li>
              ))}</ul>
            </div>
          </div>
        </>
      ) : (
        <div className="text-center py-20 text-slate-500">Run agents from the dashboard to see product insights.</div>
      )}
    </div>
  );
}
