"use client";
import { useEffect, useState } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

const API = "/api";
const COLORS = ["#e07040", "#4ecdc4", "#f9ca24", "#6c5ce7", "#fd79a8", "#00b894", "#e17055"];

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
    <div>
      <h2 className="text-3xl font-bold text-white mb-6">Cost Analysis</h2>

      {models.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {models.map((m, i) => (
              <div key={i} className="bg-slate-800 rounded-xl p-5 border border-slate-700">
                <p className="text-orange-400 font-semibold text-sm mb-3">{m.product_name}</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-slate-400">Landed Cost</span><span className="text-white font-bold">₹{m.total_landed_cost}</span></div>
                  <div className="flex justify-between"><span className="text-slate-400">Selling Price</span><span className="text-green-400 font-bold">₹{m.recommended_selling_price}</span></div>
                  <div className="flex justify-between border-t border-slate-700 pt-2 mt-2"><span className="text-slate-400">Gross Margin</span><span className={`font-bold ${m.gross_margin_percent >= 40 ? "text-green-400" : "text-yellow-400"}`}>{m.gross_margin_percent}%</span></div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <h3 className="text-slate-200 font-semibold mb-4">Cost Component Breakdown (Entry SKU)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={costBreakdown} cx="50%" cy="50%" outerRadius={110} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
                  {costBreakdown.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip formatter={(v) => `₹${v}`} contentStyle={{ background: "#1e293b", border: "none" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </>
      ) : (
        <div className="text-center py-20 text-slate-500">Run agents to see cost analysis.</div>
      )}
    </div>
  );
}
