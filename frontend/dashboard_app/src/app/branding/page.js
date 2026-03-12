"use client";
import { useEffect, useState } from "react";

const API = "/api";

export default function BrandingPage() {
  const [brands, setBrands] = useState([]);

  useEffect(() => {
    fetch(`${API}/data/brand_concepts`).then(r => r.json()).then(setBrands).catch(() => {});
  }, []);

  const sorted = [...brands].sort((a, b) => b.score - a.score);
  const top = sorted[0];

  return (
    <div>
      <h2 className="text-3xl font-bold text-white mb-6">Brand Board</h2>

      {brands.length > 0 ? (
        <>
          {top && (
            <div className="bg-gradient-to-r from-orange-500/20 to-slate-800 rounded-xl p-6 border border-orange-500/40 mb-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full">TOP PICK</span>
                <p className="text-xs text-slate-400">Score: {top.score}/10</p>
              </div>
              <h3 className="text-3xl font-bold text-white">{top.brand_name}</h3>
              <p className="text-orange-300 italic text-lg mt-1">"{top.tagline}"</p>
              <p className="text-slate-300 mt-3 text-sm">{top.positioning_statement}</p>
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div><p className="text-xs text-slate-500 uppercase mb-1">Brand Voice</p><p className="text-sm text-slate-300">{top.brand_voice}</p></div>
                <div><p className="text-xs text-slate-500 uppercase mb-1">Packaging</p><p className="text-sm text-slate-300">{top.packaging_concept}</p></div>
                <div><p className="text-xs text-slate-500 uppercase mb-1">Archetype</p><p className="text-sm text-slate-300">{top.brand_archetype}</p></div>
                <div><p className="text-xs text-slate-500 uppercase mb-1">Color Palette</p><p className="text-sm text-slate-300">{top.color_palette}</p></div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sorted.slice(1).map((b, i) => (
              <div key={i} className="bg-slate-800 rounded-xl p-5 border border-slate-700">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-xl font-bold text-white">{b.brand_name}</h4>
                  <span className="text-xs text-slate-400 bg-slate-700 px-2 py-1 rounded-full">{b.score}/10</span>
                </div>
                <p className="text-orange-300 italic text-sm mb-2">"{b.tagline}"</p>
                <p className="text-slate-400 text-xs">{b.positioning_statement}</p>
                <p className="text-xs text-slate-500 mt-2">{b.brand_archetype}</p>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="text-center py-20 text-slate-500">Run agents to generate brand concepts.</div>
      )}
    </div>
  );
}
