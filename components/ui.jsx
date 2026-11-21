import Link from "next/link";

export function PageHeader({ title, subtitle, actions }) {
  return (
    <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <h1 className="text-[1.7rem] font-extrabold tracking-tight text-slate-900">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

/** Stat card. Pass `current` + `previous` to show the change versus the previous period. */
export function Kpi({ label, value, hint, icon: Icon, current, previous }) {
  let delta = null;
  if (typeof current === "number" && typeof previous === "number") {
    const diff = current - previous;
    const pct = previous ? Math.round((diff / previous) * 100) : null;
    delta = {
      up: diff > 0,
      flat: diff === 0,
      text: diff === 0 ? "No change" : `${diff > 0 ? "▲" : "▼"} ${pct === null ? Math.abs(diff) : `${Math.abs(pct)}%`}`,
    };
  }
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-bold uppercase tracking-wide text-slate-400">{label}</p>
        {Icon && (
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
            <Icon className="h-4 w-4" />
          </span>
        )}
      </div>
      <p className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">{value}</p>
      <div className="mt-1 flex items-center gap-2 text-xs">
        {delta && (
          <span className={`rounded-md px-1.5 py-0.5 font-bold ${delta.flat ? "bg-slate-100 text-slate-500" : delta.up ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-600"}`}>
            {delta.text}
          </span>
        )}
        {hint && <span className="text-slate-500">{hint}</span>}
      </div>
    </div>
  );
}

/** Horizontal single-series bars (one measure), labelled with exact values. */
export function HBars({ rows, valueKey = "value", labelKey = "label", empty = "No data yet." }) {
  if (!rows.length) return <Empty>{empty}</Empty>;
  const max = Math.max(1, ...rows.map((r) => r[valueKey]));
  return (
    <ul className="space-y-3 p-5">
      {rows.map((r) => (
        <li key={r[labelKey]} className="grid grid-cols-[minmax(0,9rem)_1fr_2.5rem] items-center gap-3 text-sm">
          <span className="truncate font-medium text-slate-600" title={r[labelKey]}>{r[labelKey]}</span>
          <span className="h-2.5 overflow-hidden rounded-full bg-slate-100">
            <span className="block h-full rounded-r-[4px] bg-[var(--chart)]" style={{ width: `${(r[valueKey] / max) * 100}%` }} />
          </span>
          <span className="text-right text-xs font-bold tabular-nums text-slate-700">{r[valueKey]}</span>
        </li>
      ))}
    </ul>
  );
}

export function Card({ title, action, children, className = "" }) {
  return (
    <section className={`card overflow-hidden ${className}`}>
      {title && (
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
          <h2 className="text-[15px] font-extrabold text-slate-900">{title}</h2>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function Empty({ children }) {
  return <p className="px-5 py-10 text-center text-sm text-slate-400">{children}</p>;
}

export function Badge({ tone = "slate", children }) {
  const tones = {
    slate: "bg-slate-100 text-slate-600",
    indigo: "bg-indigo-50 text-indigo-700",
    green: "bg-emerald-50 text-emerald-700",
    amber: "bg-amber-50 text-amber-700",
    red: "bg-red-50 text-red-600",
  };
  return <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold ${tones[tone]}`}>{children}</span>;
}

export function Avatar({ name = "?" }) {
  return (
    <span className="gradient-bg flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white">
      {name.slice(0, 1).toUpperCase()}
    </span>
  );
}

/** Keeps current query params and swaps `page`. */
export function Pagination({ page, pages, basePath, params = {} }) {
  if (pages <= 1) return null;
  const href = (p) => {
    const qs = new URLSearchParams({ ...Object.fromEntries(Object.entries(params).filter(([, v]) => v)), page: String(p) });
    return `${basePath}?${qs}`;
  };
  return (
    <div className="flex items-center justify-between border-t border-slate-100 px-5 py-3 text-sm">
      <span className="text-slate-500">Page {page} of {pages}</span>
      <div className="flex gap-2">
        {page > 1 && <Link href={href(page - 1)} className="btn-ghost">Previous</Link>}
        {page < pages && <Link href={href(page + 1)} className="btn-ghost">Next</Link>}
      </div>
    </div>
  );
}

export function SearchForm({ placeholder, defaultValue, children }) {
  return (
    <form className="flex flex-col gap-2 sm:flex-row">
      <input name="q" defaultValue={defaultValue} placeholder={placeholder} className="input sm:max-w-sm" />
      {children}
      <button type="submit" className="btn-primary">Search</button>
    </form>
  );
}
