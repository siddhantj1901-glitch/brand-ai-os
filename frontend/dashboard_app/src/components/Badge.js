export default function Badge({ type = "sample" }) {
  const styles = {
    live: "bg-emerald-950 text-emerald-400 border-emerald-900",
    sample: "bg-slate-800 text-slate-400 border-slate-700",
    loading: "bg-indigo-950 text-indigo-400 border-indigo-900",
  };
  const labels = { live: "● Live Data", sample: "○ Sample Data", loading: "◌ Loading..." };
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${styles[type]}`}>
      {labels[type]}
    </span>
  );
}
