"use client";
import { useEffect, useState } from "react";
import Badge from "../../components/Badge";

const API = "/api";

export default function BrandingPage() {
  const [brands, setBrands] = useState([]);
  useEffect(() => {
    fetch(`${API}/data/brand_concepts`).then(r => r.json()).then(setBrands).catch(() => {});
  }, []);

  const sorted = [...brands].sort((a, b) => b.score - a.score);
  const top = sorted[0];

  return (
    <div className="fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white">Brand Board</h2>
          <p className="text-slate-500 text-sm mt-1">Name concepts · Positioning · Voice · Packaging</p>
        </div>
        <Badge type="sample" />
      </div>

      {brands.length > 0 ? (
        <>
          {top && (
            <div className="relative bg-gradient-to-br from-indigo-950/80 to-slate-900 rounded-2xl p-7 border border-indigo-500/30 mb-6 overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/5 rounded-full -translate-y-16 translate-x-16"></div>
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-indigo-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">TOP PICK</span>
                <span className="text-xs text-slate-500">{top.score}/10 score</span>
              </div>
              <h3 className="text-4xl font-bold text-white mb-1">{top.brand_name}</h3>
              <p className="text-indigo-300 italic text-lg mb-4">"{top.tagline}"</p>
              <p className="text-slate-300 text-sm leading-relaxed max-w-2xl mb-5">{top.positioning_statement}</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  ["Voice", top.brand_voice],
                  ["Packaging", top.packaging_concept],
                  ["Archetype", top.brand_archetype],
                  ["Palette", top.color_palette],
                ].map(([label, val]) => (
                  <div key={label} className="bg-slate-900/60 rounded-lg p-3">
                    <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">{label}</p>
                    <p className="text-xs text-slate-300">{val}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {sorted.slice(1).map((b, i) => (
              <div key={i} className="bg-slate-900 rounded-xl p-5 border border-slate-800 hover:border-slate-700 transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-xl font-bold text-white">{b.brand_name}</h4>
                  <span className="text-xs text-slate-500 bg-slate-800 px-2 py-0.5 rounded-full">{b.score}/10</span>
                </div>
                <p className="text-indigo-300 italic text-sm mb-2">"{b.tagline}"</p>
                <p className="text-slate-500 text-xs">{b.brand_archetype}</p>
                <p className="text-slate-400 text-xs mt-2 leading-relaxed">{b.positioning_statement?.slice(0, 100)}...</p>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="text-center py-24 text-slate-600 text-sm">Run agents to generate brand concepts.</div>
      )}
    </div>
  );
}
