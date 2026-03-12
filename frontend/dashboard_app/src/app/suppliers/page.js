"use client";
import { useEffect, useState } from "react";

const API = "/api";

export default function SuppliersPage() {
  const [suppliers, setSuppliers] = useState([]);

  useEffect(() => {
    fetch(`${API}/data/suppliers`).then(r => r.json()).then(setSuppliers).catch(() => {});
  }, []);

  return (
    <div>
      <h2 className="text-3xl font-bold text-white mb-6">Supplier Intelligence</h2>
      {suppliers.length > 0 ? (
        <div className="overflow-x-auto rounded-xl border border-slate-700">
          <table className="w-full text-sm">
            <thead className="bg-slate-700 text-slate-300 uppercase text-xs">
              <tr>
                {["Supplier", "Location", "Cluster", "MOQ", "Price/Unit", "Lead Time", "Rating", "Materials"].map(h => (
                  <th key={h} className="px-4 py-3 text-left">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {suppliers.map((s, i) => (
                <tr key={i} className={`border-t border-slate-700 ${i % 2 === 0 ? "bg-slate-800" : "bg-slate-800/60"} hover:bg-slate-700 transition-colors`}>
                  <td className="px-4 py-3 font-medium text-orange-300">{s.supplier_name}</td>
                  <td className="px-4 py-3 text-slate-300">{s.location}</td>
                  <td className="px-4 py-3 text-slate-400">{s.cluster}</td>
                  <td className="px-4 py-3 text-slate-300">{s.moq?.toLocaleString()}</td>
                  <td className="px-4 py-3 text-green-400 font-semibold">₹{s.estimated_price_per_unit}</td>
                  <td className="px-4 py-3 text-slate-300">{s.lead_time_days}d</td>
                  <td className="px-4 py-3">
                    <span className="bg-blue-900 text-blue-300 px-2 py-0.5 rounded-full text-xs font-bold">{s.rating}★</span>
                  </td>
                  <td className="px-4 py-3 text-slate-400 text-xs max-w-xs truncate">{s.materials}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-20 text-slate-500">Run agents to load supplier data.</div>
      )}
    </div>
  );
}
