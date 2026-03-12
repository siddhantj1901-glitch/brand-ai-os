"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Overview", icon: "🏠" },
  { href: "/products", label: "Product Research", icon: "👟" },
  { href: "/suppliers", label: "Suppliers", icon: "🏭" },
  { href: "/costing", label: "Cost Analysis", icon: "💰" },
  { href: "/branding", label: "Brand Board", icon: "✨" },
  { href: "/marketing", label: "Marketing", icon: "📣" },
  { href: "/analytics", label: "Analytics", icon: "📊" },
];

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-slate-800 border-r border-slate-700 flex flex-col">
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-xl font-bold text-orange-400">Brand AI OS</h1>
        <p className="text-xs text-slate-400 mt-1">Sandal Brand Intelligence</p>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {links.map(({ href, label, icon }) => (
          <Link
            key={href}
            href={href}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-colors ${
              pathname === href
                ? "bg-orange-500 text-white font-semibold"
                : "text-slate-300 hover:bg-slate-700"
            }`}
          >
            <span>{icon}</span>
            {label}
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t border-slate-700">
        <p className="text-xs text-slate-500">MVP v1.0 · India D2C</p>
      </div>
    </aside>
  );
}
