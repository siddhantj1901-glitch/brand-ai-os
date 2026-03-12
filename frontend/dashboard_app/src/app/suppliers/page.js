"use client";
import { useEffect, useState } from "react";
import Badge from "../../components/Badge";

const API = "/api";

export default function SuppliersPage() {
  const [suppliers, setSuppliers] = useState([]);

  useEffect(() => {
    fetch(`${API}/data/suppliers`).then(r => r.json()).then(setSuppliers).catch(() => {});
  }, []);

  return (
    <div className="fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white">Supplier Intelligence</h2>
          <p className="text-slate-500 text-sm mt-1">Indian manufacturing clusters · MOQ · Pricing</p>
        </div>
        <Badge type="sample" />
      </div>

      {suppliers.length > 0 ? (
        <>
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-slate-900 rounded-xl p-4 border border-slate-800">
              <p className="text-xs text-slate-500 uppercase tracking-wider">Suppliers Found</p>
              <p className="text-2xl font-bold text-indigo-400 mt-1">{suppliers.length}</p>
            </div>
            <div className="bg-slate-900 rounded-xl p-4 border border-slate-800">
              <p className="text-xs text-slate-500 uppercase tracking-wider">Lowest MOQ</p>
              <p className="text-2xl font-bold text-emerald-400 mt-1">{Math.min(...suppliers.map(s => s.moq || 999))}</p>
            </div>
            <div className="bg-slate-900 rounded-xl p-4 border border-slate-800">
              <p className="text-xs text-slate-500 uppercase tracking-wider">Best Price/Unit</p>
              <p className="text-2xl font-bold text-violet-400 mt-1">₹{Math.min(...suppliers.map(s => s.estimated_price_per_unit || 999))}</p>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-slate-800">
            <table className="w-full text-sm">
              <thead className="bg-slate-900 text-slate-400 text-xs uppercase tracking-wider">
                <tr>
                  {["Supplier", "Location", "MOQ", "Price/Unit", "Lead Time", "Rating", "Specialization"].map(h => (
                    <th key={h} className="px-4 py-3 text-left font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {suppliers.map((s, i) => (
                  <tr key={i} className="border-t border-slate-800/60 hover:bg-slate-800/40 transition-colors">
                    <td className="px-4 py-3 font-medium text-indigo-300">{s.supplier_name}</td>
                    <td className="px-4 py-3 text-slate-400">{s.location}</td>
                    <td className="px-4 py-3 text-slate-300 font-mono">{s.moq?.toLocaleString()}</td>
                    <td className="px-4 py-3 text-emerald-400 font-bold">₹{s.estimated_price_per_unit}</td>
                    <td className="px-4 py-3 text-slate-400">{s.lead_time_days}d</td>
                    <td className="px-4 py-3">
                      <span className="bg-indigo-950 text-indigo-300 border border-indigo-800 px-2 py-0.5 rounded-full text-xs font-bold">{s.rating}★</span>
                    </td>
                    <td className="px-4 py-3 text-slate-500 text-xs max-w-[180px] truncate">{s.specialization}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <div className="text-center py-24 text-slate-600 text-sm">Run agents to load supplier data.</div>
      )}
    </div>
  );
}
