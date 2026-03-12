"use client";
import { useEffect, useState } from "react";
import Badge from "../../components/Badge";

const API = "/api";

export default function MarketingPage() {
  const [strategies, setStrategies] = useState([]);
  useEffect(() => {
    fetch(`${API}/data/marketing_strategies`).then(r => r.json()).then(setStrategies).catch(() => {});
  }, []);

  const totalBudget = strategies.reduce((s, c) => s + (c.estimated_budget || 0), 0);
  const totalReach = strategies.reduce((s, c) => s + (c.estimated_reach || 0), 0);

  const channelColors = {
    "Instagram Reels + Meta Ads": "text-pink-400 bg-pink-950 border-pink-900",
    "YouTube Shorts + LinkedIn + Instagram": "text-red-400 bg-red-950 border-red-900",
    "Google Shopping + Meta Retargeting": "text-blue-400 bg-blue-950 border-blue-900",
    "WhatsApp + Email + SMS": "text-emerald-400 bg-emerald-950 border-emerald-900",
  };

  return (
    <div className="fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white">Marketing Strategy</h2>
          <p className="text-slate-500 text-sm mt-1">Campaigns · Ad copy · Influencer strategy · Launch plan</p>
        </div>
        <Badge type="live" />
      </div>

      {strategies.length > 0 ? (
        <>
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-slate-900 rounded-xl p-4 border border-slate-800">
              <p className="text-xs text-slate-500 uppercase tracking-wider">Total Campaign Budget</p>
              <p className="text-2xl font-bold text-indigo-400 mt-1">₹{totalBudget.toLocaleString()}</p>
            </div>
            <div className="bg-slate-900 rounded-xl p-4 border border-slate-800">
              <p className="text-xs text-slate-500 uppercase tracking-wider">Total Estimated Reach</p>
              <p className="text-2xl font-bold text-emerald-400 mt-1">{(totalReach / 1000000).toFixed(1)}M</p>
            </div>
          </div>

          <div className="space-y-4">
            {strategies.map((s, i) => {
              let themes = [];
              try { themes = JSON.parse(s.content_themes || "[]"); } catch {}
              const budgetPct = Math.round((s.estimated_budget / totalBudget) * 100);
              return (
                <div key={i} className="bg-slate-900 rounded-xl p-6 border border-slate-800 hover:border-slate-700 transition-colors">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-lg font-bold text-white">{s.campaign_name}</h3>
                      <p className="text-xs text-slate-500 mt-0.5">{s.target_segment}</p>
                    </div>
                    <span className={`text-xs px-2.5 py-1 rounded-full border font-medium ${channelColors[s.channel] || "text-slate-400 bg-slate-800 border-slate-700"}`}>
                      {s.channel}
                    </span>
                  </div>

                  <p className="text-indigo-300 font-semibold italic text-sm mb-3">"{s.ad_copy_hook}"</p>

                  <div className="mb-3">
                    <div className="flex justify-between text-xs text-slate-500 mb-1">
                      <span>Budget share</span>
                      <span>₹{s.estimated_budget?.toLocaleString()} ({budgetPct}%)</span>
                    </div>
                    <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${budgetPct}%` }}></div>
                    </div>
                  </div>

                  <p className="text-slate-400 text-sm mb-3">{s.campaign_concept}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {themes.map((t, ti) => (
                      <span key={ti} className="text-xs bg-slate-800 text-slate-400 border border-slate-700 px-2 py-0.5 rounded-full">#{t.replace(/\s+/g, "_")}</span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <div className="text-center py-24 text-slate-600 text-sm">Run agents to load marketing strategies.</div>
      )}
    </div>
  );
}
