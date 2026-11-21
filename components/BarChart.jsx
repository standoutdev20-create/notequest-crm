/**
 * Single-series column chart (one measure per chart, no dual axes).
 * Bars carry a hover tooltip with the exact value; the parent offers a table view.
 */
export default function BarChart({ data, valueKey, label, height = 140 }) {
  const max = Math.max(1, ...data.map((d) => d[valueKey]));
  const total = data.reduce((s, d) => s + d[valueKey], 0);
  const fmt = (day) => new Date(`${day}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

  return (
    <figure>
      <figcaption className="mb-3 flex items-baseline justify-between">
        <span className="text-sm font-bold text-slate-700">{label}</span>
        <span className="text-xs text-slate-400">{total.toLocaleString()} in 14 days</span>
      </figcaption>
      <div className="relative" style={{ height }}>
        {/* recessive gridline at max */}
        <div className="absolute inset-x-0 top-0 border-t border-dashed border-slate-100" />
        <span className="absolute -top-2 right-0 bg-white pl-1 text-[10px] text-slate-400">{max}</span>
        <div className="absolute inset-0 flex items-end gap-[2px] border-b border-slate-200">
          {data.map((d) => {
            const v = d[valueKey];
            return (
              <div key={d.day} className="group relative flex h-full flex-1 items-end justify-center">
                <div
                  className="w-full max-w-7 rounded-t-[4px] bg-[var(--chart)] transition-opacity group-hover:opacity-80"
                  style={{ height: v ? `${Math.max(3, (v / max) * 100)}%` : 0 }}
                />
                <div className="pointer-events-none absolute bottom-full mb-1 hidden whitespace-nowrap rounded-lg bg-slate-900 px-2 py-1 text-[11px] font-semibold text-white shadow-lg group-hover:block">
                  {fmt(d.day)} · {v.toLocaleString()}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="mt-1.5 flex justify-between text-[10px] text-slate-400">
        <span>{fmt(data[0].day)}</span>
        <span>{fmt(data[data.length - 1].day)}</span>
      </div>
    </figure>
  );
}
