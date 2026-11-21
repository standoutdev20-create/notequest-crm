import { api, SITE_URL } from "@/lib/api";
import { timeAgo } from "@/lib/format";
import { Card, Kpi, PageHeader } from "@/components/ui";

export const metadata = { title: "Study paths" };

export default async function PathsPage() {
  const { paths } = await api("/admin/paths");
  const learners = paths.reduce((s, p) => s + p.learners, 0);
  const finished = paths.reduce((s, p) => s + p.finished, 0);

  return (
    <>
      <PageHeader title="Study paths" subtitle="Where learners start, progress, and drop off." />
      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-3">
        <Kpi label="Enrollments" value={learners} />
        <Kpi label="Completed paths" value={finished} />
        <Kpi label="Completion rate" value={learners ? `${Math.round((finished / learners) * 100)}%` : "—"} />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        {paths.map((p) => {
          const max = Math.max(1, p.learners);
          return (
            <Card
              key={p.slug}
              title={p.title}
              action={<a href={`${SITE_URL}/study-path/${p.slug}`} target="_blank" rel="noreferrer" className="text-xs font-semibold text-indigo-600">View on site</a>}
            >
              <div className="flex flex-wrap gap-x-6 gap-y-1 border-b border-slate-100 px-5 py-3 text-sm text-slate-500">
                <span><b className="text-slate-900">{p.learners}</b> learners</span>
                <span><b className="text-slate-900">{p.finished}</b> finished</span>
                <span><b className="text-slate-900">{p.avgPercent}%</b> avg progress</span>
                <span>last activity {timeAgo(p.lastActivityAt)}</span>
              </div>
              {/* Step funnel: learners who completed each step (single series, horizontal bars). */}
              <ol className="space-y-2.5 px-5 py-4">
                {p.steps.map((s, i) => (
                  <li key={s.title} className="grid grid-cols-[minmax(0,11rem)_1fr_2.5rem] items-center gap-3 text-sm">
                    <span className="truncate text-slate-600" title={s.title}>{i + 1}. {s.title}</span>
                    <span className="h-3 overflow-hidden rounded-full bg-slate-100" title={`${s.completed} of ${p.learners} learners`}>
                      <span className="block h-full rounded-r-[4px] bg-[var(--chart)]" style={{ width: `${(s.completed / max) * 100}%` }} />
                    </span>
                    <span className="text-right text-xs font-semibold tabular-nums text-slate-500">{s.completed}</span>
                  </li>
                ))}
              </ol>
            </Card>
          );
        })}
      </div>
    </>
  );
}
