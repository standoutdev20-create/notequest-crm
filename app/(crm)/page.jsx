import Link from "next/link";
import { CheckCircle2, Eye, FileText, GraduationCap, NotebookPen, Route, UserPlus, Users } from "lucide-react";
import { api } from "@/lib/api";
import { describeEvent, EVENT_LABELS, number, timeAgo } from "@/lib/format";
import BarChart from "@/components/BarChart";
import { Avatar, Card, Empty, HBars, Kpi, PageHeader } from "@/components/ui";

export const metadata = { title: "Overview" };

export default async function OverviewPage() {
  const { kpis, previous, learning, daily, topArticles, topPages, paths, recentUsers, recentEvents } = await api("/admin/overview");

  return (
    <>
      <PageHeader title="Overview" subtitle="How people are using NoteQuest right now." />

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <Kpi label="Total users" value={number(kpis.users)} hint={`+${kpis.newUsers7d} this week`} current={kpis.newUsers7d} previous={previous.newUsers7d} icon={Users} />
        <Kpi label="Active learners (7d)" value={number(kpis.activeUsers7d)} hint={`${number(kpis.visitors7d)} visitors`} icon={UserPlus} />
        <Kpi label="Lessons completed (7d)" value={number(learning.completed7d)} hint={`by ${learning.learners7d} learners`} current={learning.completed7d} previous={learning.completedPrev7d} icon={CheckCircle2} />
        <Kpi label="Page views (7d)" value={number(kpis.pageViews7d)} current={kpis.pageViews7d} previous={previous.pageViews7d} hint="vs previous week" icon={Eye} />
        <Kpi label="Notes written (7d)" value={number(kpis.notes7d)} hint={`${number(kpis.notes)} total`} current={kpis.notes7d} previous={previous.notes7d} icon={NotebookPen} />
        <Kpi label="Article reads (7d)" value={number(kpis.articleViews7d)} hint={`${kpis.published} published · ${kpis.drafts} drafts`} icon={FileText} />
        <Kpi label="Lessons live" value={number(learning.lessonsTotal)} hint="across all courses" icon={GraduationCap} />
        <Kpi label="Path enrollments" value={number(kpis.enrollments)} icon={Route} />
      </div>

      <Card title="Last 14 days" className="mt-6">
        <div className="grid gap-8 p-5 md:grid-cols-3">
          <BarChart data={daily} valueKey="views" label="Page views" />
          <BarChart data={daily} valueKey="signups" label="Sign-ups" />
          <BarChart data={daily} valueKey="notes" label="Notes created" />
        </div>
        <details className="border-t border-slate-100 px-5 py-3 text-sm">
          <summary className="cursor-pointer font-semibold text-slate-500">Show as table</summary>
          <div className="mt-3 overflow-x-auto">
            <table className="table">
              <thead><tr><th>Day</th><th>Page views</th><th>Sign-ups</th><th>Notes</th></tr></thead>
              <tbody>
                {daily.map((d) => (
                  <tr key={d.day}><td>{d.day}</td><td>{d.views}</td><td>{d.signups}</td><td>{d.notes}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </Card>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Card title="Most-read lessons" action={<Link href="/courses" className="text-xs font-semibold text-indigo-600">Courses</Link>}>
          {learning.topLessons.length === 0 ? <Empty>No lessons read yet.</Empty> : (
            <table className="table">
              <thead><tr><th>Lesson</th><th className="text-right">Views</th><th className="text-right">Readers</th></tr></thead>
              <tbody>
                {learning.topLessons.map((l) => (
                  <tr key={l.target}>
                    <td className="max-w-[16rem]"><span className="block truncate font-semibold">{l.title}</span><span className="block truncate text-xs text-slate-400">{l.target.split("/")[0]}</span></td>
                    <td className="text-right tabular-nums">{l.views}</td>
                    <td className="text-right tabular-nums">{l.readers}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </Card>
        <Card title="What learners want to study" action={<span className="text-xs text-slate-400">users per interest</span>}>
          <HBars rows={learning.interests.map((i) => ({ label: i.title, value: i.users }))} empty="No interests chosen yet." />
        </Card>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Card title="Most-read articles" action={<Link href="/articles" className="text-xs font-semibold text-indigo-600">All articles</Link>}>
          {topArticles.length === 0 ? <Empty>No article reads yet.</Empty> : (
            <table className="table">
              <thead><tr><th>Article</th><th className="text-right">Reads</th><th className="text-right">Readers</th></tr></thead>
              <tbody>
                {topArticles.map((a) => (
                  <tr key={a.slug}>
                    <td className="max-w-[14rem] truncate font-semibold">{a.title || a.slug}</td>
                    <td className="text-right tabular-nums">{a.views}</td>
                    <td className="text-right tabular-nums">{a.readers}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </Card>

        <Card title="Top pages (30 days)">
          {topPages.length === 0 ? <Empty>No page views yet.</Empty> : (
            <table className="table">
              <tbody>
                {topPages.map((p) => (
                  <tr key={p.path}>
                    <td className="max-w-[14rem] truncate font-mono text-xs">{p.path}</td>
                    <td className="text-right tabular-nums">{p.views}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </Card>

        <Card title="Study paths" action={<Link href="/paths" className="text-xs font-semibold text-indigo-600">Details</Link>}>
          <table className="table">
            <thead><tr><th>Path</th><th className="text-right">Learners</th><th className="text-right">Avg</th></tr></thead>
            <tbody>
              {paths.map((p) => (
                <tr key={p.slug}>
                  <td className="font-semibold">{p.title}</td>
                  <td className="text-right tabular-nums">{p.learners}</td>
                  <td className="text-right tabular-nums">{p.avgPercent}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Card title="Newest users" action={<Link href="/users" className="text-xs font-semibold text-indigo-600">All users</Link>}>
          {recentUsers.length === 0 ? <Empty>No users yet.</Empty> : (
            <ul className="divide-y divide-slate-100">
              {recentUsers.map((u) => (
                <li key={u.id}>
                  <Link href={`/users/${u.id}`} className="flex items-center gap-3 px-5 py-3 hover:bg-slate-50">
                    <Avatar name={u.name} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-slate-800">{u.name}</p>
                      <p className="truncate text-xs text-slate-400">{u.email}</p>
                    </div>
                    <span className="text-xs text-slate-400">{timeAgo(u.createdAt)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card title="Recent interactions" action={<Link href="/activity" className="text-xs font-semibold text-indigo-600">Activity log</Link>}>
          {recentEvents.length === 0 ? <Empty>No interactions yet.</Empty> : (
            <ul className="divide-y divide-slate-100">
              {recentEvents.map((e) => (
                <li key={e.id} className="flex items-center gap-3 px-5 py-3 text-sm">
                  <div className="min-w-0 flex-1">
                    <p className="truncate">
                      {e.user?.name ? <Link href={`/users/${e.user.id}`} className="font-semibold text-slate-800 hover:text-indigo-700">{e.user.name}</Link> : <span className="text-slate-400">Visitor</span>}{" "}
                      <span className="text-slate-500">{(EVENT_LABELS[e.type] || e.type).toLowerCase()}</span>
                    </p>
                    <p className="truncate text-xs text-slate-400">{describeEvent(e)}</p>
                  </div>
                  <span className="shrink-0 text-xs text-slate-400">{timeAgo(e.createdAt)}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </>
  );
}
