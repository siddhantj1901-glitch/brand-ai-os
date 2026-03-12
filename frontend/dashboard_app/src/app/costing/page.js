"use client";
import { useEffect, useState } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import Badge from "../../components/Badge";

const API = "/api";
const COLORS = ["#6366f1", "#8b5cf6", "#06b6d4", "#10b981", "#f59e0b", "#f97316", "#ec4899"];

export default function CostingPage() {
  const [models, setModels] = useState([]);

  useEffect(() => {
    fetch(`${API}/data/cost_models`).then(r => r.json()).then(setModels).catch(() => {});
  }, []);

  const costBreakdown = models[0] ? [
    { name: "Manufacturing", value: models[0].manufacturing_cost },
    { name: "Packaging", value: models[0].packaging_cost },
    { name: "Shipping", value: models[0].shipping_cost },
    { name: "Platform Fee", value: models[0].platform_fee },
    { name: "Payment", value: models[0].payment_processing_fee },
    { name: "Returns", value: models[0].returns_provision },
    { name: "Marketing CAC", value: models[0].marketing_cac_placeholder },
  ] : [];

  return (
    <div className="fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white">Cost Analysis</h2>
          <p className="text-slate-500 text-sm mt-1">Unit economics · Margins · Break-even</p>
        </div>
        <Badge type="live" />
      </div>

      {models.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {models.map((m, i) => (
              <div key={i} className={`bg-slate-900 rounded-xl p-5 border ${i === 1 ? "border-indigo-500/40 bg-indigo-950/20" : "border-slate-800"}`}>
                {i === 1 && <span className="text-xs bg-indigo-600 text-white px-2 py-0.5 rounded-full font-semibold mb-3 inline-block">RECOMMENDED</span>}
                <p className="text-indigo-400 font-semibold text-sm mb-4">{m.product_name}</p>
                <div className="space-y-2 text-sm">
                  {[
                    ["Mfg Cost", `₹${m.manufacturing_cost}`],
                    ["Packaging", `₹${m.packaging_cost}`],
                    ["Shipping", `₹${m.shipping_cost}`],
                    ["CAC", `₹${m.marketing_cac_placeholder}`],
                    ["Total Landed", `₹${m.total_landed_cost}`],
                  ].map(([label, val]) => (
                    <div key={label} className="flex justify-between text-slate-400">
                      <span>{label}</span><span className="text-slate-300">{val}</span>
                    </div>
                  ))}
                  <div className="flex justify-between border-t border-slate-700 pt-2 mt-2">
                    <span className="text-slate-400">Selling Price</span>
                    <span className="text-emerald-400 font-bold">₹{m.recommended_selling_price}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Gross Margin</span>
                    <span className={`font-bold ${m.gross_margin_percent >= 40 ? "text-emerald-400" : "text-amber-400"}`}>{m.gross_margin_percent}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-slate-900 rounded-xl p-6 border border-slate-800">
            <p className="text-sm font-semibold text-slate-300 mb-4">Cost Breakdown — Entry SKU</p>
            <div className="flex items-center gap-8">
              <ResponsiveContainer width={240} height={240}>
                <PieChart>
                  <Pie data={costBreakdown} cx="50%" cy="50%" outerRadius={100} innerRadius={55} dataKey="value">
                    {costBreakdown.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip formatter={(v) => `₹${v}`} contentStyle={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: "8px" }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex-1 space-y-2">
                {costBreakdown.map((item, i) => (
                  <div key={i} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ background: COLORS[i] }}></div>
                      <span className="text-slate-400">{item.name}</span>
                    </div>
                    <span className="text-slate-300 font-medium">₹{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="text-center py-24 text-slate-600 text-sm">Run agents to see cost analysis.</div>
      )}
    </div>
  );
}
