"use client";
import { useEffect, useState } from "react";

const API = "/api";

export default function MarketingPage() {
  const [strategies, setStrategies] = useState([]);

  useEffect(() => {
    fetch(`${API}/data/marketing_strategies`).then(r => r.json()).then(setStrategies).catch(() => {});
  }, []);

  const channelColors = {
    "Instagram Reels + Meta Ads": "bg-pink-900 text-pink-300",
    "YouTube Shorts + LinkedIn + Instagram": "bg-red-900 text-red-300",
    "Google Shopping + Meta Retargeting": "bg-blue-900 text-blue-300",
    "WhatsApp + Email + SMS": "bg-green-900 text-green-300",
  };

  return (
    <div>
      <h2 className="text-3xl font-bold text-white mb-6">Marketing Strategy</h2>

      {strategies.length > 0 ? (
        <div className="space-y-4">
          {strategies.map((s, i) => {
            let themes = [];
            try { themes = JSON.parse(s.content_themes || "[]"); } catch {}
            return (
              <div key={i} className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-white">{s.campaign_name}</h3>
                  <span className={`text-xs px-2 py-1 rounded-full font-semibold ${channelColors[s.channel] || "bg-slate-700 text-slate-300"}`}>
                    {s.channel}
                  </span>
                </div>
                <p className="text-orange-300 font-semibold italic mb-3">"{s.ad_copy_hook}"</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-xs text-slate-500 uppercase mb-1">Target Segment</p>
                    <p className="text-slate-300">{s.target_segment}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase mb-1">Budget</p>
                    <p className="text-green-400 font-bold">₹{s.estimated_budget?.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase mb-1">Est. Reach</p>
                    <p className="text-blue-400 font-bold">{s.estimated_reach?.toLocaleString()}</p>
                  </div>
                </div>
                <p className="text-slate-400 text-sm mt-3">{s.campaign_concept}</p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {themes.map((t, ti) => (
                    <span key={ti} className="text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded-full">#{t.replace(/\s+/g, "_")}</span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-20 text-slate-500">Run agents to load marketing strategies.</div>
      )}
    </div>
  );
}
