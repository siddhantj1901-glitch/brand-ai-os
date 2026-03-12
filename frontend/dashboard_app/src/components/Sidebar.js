"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Overview", icon: "⬡" },
  { href: "/products", label: "Product Research", icon: "◈" },
  { href: "/suppliers", label: "Suppliers", icon: "◎" },
  { href: "/costing", label: "Cost Analysis", icon: "◇" },
  { href: "/branding", label: "Brand Board", icon: "◉" },
  { href: "/marketing", label: "Marketing", icon: "◈" },
  { href: "/analytics", label: "Analytics", icon: "▣" },
];

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="fixed left-0 top-0 h-full w-60 bg-slate-950 border-r border-slate-800 flex flex-col z-50">
      <div className="p-5 border-b border-slate-800">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-white text-xs font-bold">B</div>
          <span className="font-bold text-white text-sm tracking-wide">Brand AI OS</span>
        </div>
        <p className="text-xs text-slate-500 ml-9">Sandal Brand Intelligence</p>
      </div>
      <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
        {links.map(({ href, label, icon }) => (
          <Link
            key={href}
            href={href}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-150 ${
              pathname === href
                ? "bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 font-medium"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
            }`}
          >
            <span className="text-xs opacity-60">{icon}</span>
            {label}
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 pulse-dot"></span>
          <p className="text-xs text-slate-500">Live · India D2C · MVP v1.0</p>
        </div>
      </div>
    </aside>
  );
}
