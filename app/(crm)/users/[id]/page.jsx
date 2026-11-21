import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Mail } from "lucide-react";
import { api, ApiError } from "@/lib/api";
import { deleteUser, setRole } from "@/app/actions";
import { describeEvent, EVENT_LABELS, formatDate, formatDateTime, timeAgo } from "@/lib/format";
import { Avatar, Badge, Card, Empty, Kpi } from "@/components/ui";
import ConfirmButton from "@/components/ConfirmButton";

export const metadata = { title: "User" };

export default async function UserPage({ params, searchParams }) {
  const { id } = await params;
  const { error } = await searchParams;
  let data;
  try {
    data = await api(`/admin/users/${id}`);
  } catch (err) {
    if (err instanceof ApiError && (err.status === 404 || err.status === 400)) notFound();
    throw err;
  }
  const { user, notes, progress, events, activity, learning } = data;
  const count = (type) => activity.byType.find((t) => t.type === type)?.count || 0;

  return (
    <>
      <Link href="/users" className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-indigo-600">
        <ArrowLeft className="h-4 w-4" /> Users
      </Link>

      <div className="card mb-6 flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <div className="scale-150 p-2"><Avatar name={user.name} /></div>
          <div>
            <h1 className="flex items-center gap-2 text-xl font-extrabold text-slate-900">
              {user.name} {user.role === "admin" && <Badge tone="indigo">admin</Badge>}
            </h1>
            <a href={`mailto:${user.email}`} className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-indigo-600">
              <Mail className="h-3.5 w-3.5" /> {user.email}
            </a>
            <p className="mt-1 text-xs text-slate-400">
              Joined {formatDate(user.createdAt)} · Last active {timeAgo(user.lastSeenAt)}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <form action={setRole}>
            <input type="hidden" name="id" value={user.id} />
            <input type="hidden" name="role" value={user.role === "admin" ? "user" : "admin"} />
            <button type="submit" className="btn-ghost">{user.role === "admin" ? "Remove admin" : "Make admin"}</button>
          </form>
          <form action={deleteUser}>
            <input type="hidden" name="id" value={user.id} />
            <ConfirmButton message={`Delete ${user.name}'s account, notes and progress? This cannot be undone.`} className="btn-danger">
              Delete user
            </ConfirmButton>
          </form>
        </div>
      </div>
      {error && <p className="mb-6 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">{error}</p>}

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-6">
        <Kpi label="Lessons done" value={learning.lessonsCompleted} hint={`${learning.streak}-day streak`} />
        <Kpi label="Page views" value={count("page_view")} />
        <Kpi label="Article reads" value={count("article_view")} />
        <Kpi label="Notes" value={notes.length} hint={`${count("note_downloaded")} downloads`} />
        <Kpi label="Paths" value={progress.length} hint={`${progress.filter((p) => p.percent === 100).length} finished`} />
        <Kpi label="Active days" value={learning.activeDays} hint={`${count("login")} logins`} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_2fr]">
        <Card title="Learning profile">
          <div className="space-y-4 p-5 text-sm">
            <div>
              <p className="label">Interests</p>
              <div className="flex flex-wrap gap-1.5">
                {user.interests.length ? user.interests.map((i) => <Badge key={i} tone="indigo">{learning.subjects.find((s) => s.slug === i)?.title || i}</Badge>) : <span className="text-slate-400">Not chosen</span>}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div><p className="label">Daily goal</p><p className="font-bold text-slate-800">{user.dailyGoal} lesson(s)</p></div>
              <div><p className="label">Onboarded</p><p className="font-bold text-slate-800">{user.onboarded ? "Yes" : "No"}</p></div>
            </div>
          </div>
        </Card>
        <Card title="Course progress">
          <ul className="grid gap-x-8 gap-y-4 p-5 sm:grid-cols-2">
            {learning.subjects.map((s) => (
              <li key={s.slug}>
                <div className="flex justify-between text-sm">
                  <span className={`font-semibold ${s.done ? "text-slate-800" : "text-slate-400"}`}>{s.title}</span>
                  <span className="tabular-nums text-slate-500">{s.done}/{s.total}</span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-[var(--chart)]" style={{ width: `${s.percent}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Card title="Study path progress">
          {progress.length === 0 ? <Empty>Hasn’t started a path.</Empty> : (
            <ul className="divide-y divide-slate-100">
              {progress.map((p) => (
                <li key={p.slug} className="px-5 py-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-slate-800">{p.title}</span>
                    <span className="font-bold tabular-nums text-indigo-700">{p.percent}%</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full rounded-full bg-[var(--chart)]" style={{ width: `${p.percent}%` }} />
                  </div>
                  <p className="mt-1.5 text-xs text-slate-400">
                    {p.done}/{p.total} steps · {p.nextStep ? `next: ${p.nextStep.title}` : "completed"} · active {timeAgo(p.lastActivityAt)}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card title={`Notes (${notes.length})`}>
          {notes.length === 0 ? <Empty>No notes yet.</Empty> : (
            <ul className="divide-y divide-slate-100">
              {notes.map((n) => (
                <li key={n.id}>
                  <Link href={`/notes/${n.id}`} className="block px-5 py-3 hover:bg-slate-50">
                    <div className="flex items-center justify-between gap-3">
                      <span className="truncate text-sm font-semibold text-slate-800">{n.title}</span>
                      <span className="shrink-0 text-xs text-slate-400">{timeAgo(n.updatedAt)}</span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-slate-400">{n.source?.title ? `From: ${n.source.title} · ` : ""}{n.body.slice(0, 120) || "Empty"}</p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card title="Articles read">
          {activity.articles.length === 0 ? <Empty>No articles read yet.</Empty> : (
            <table className="table">
              <thead><tr><th>Article</th><th className="text-right">Reads</th><th className="text-right">Last read</th></tr></thead>
              <tbody>
                {activity.articles.map((a) => (
                  <tr key={a.slug}>
                    <td className="max-w-[16rem] truncate font-semibold">{a.title || a.slug}</td>
                    <td className="text-right tabular-nums">{a.views}</td>
                    <td className="whitespace-nowrap text-right text-slate-500">{timeAgo(a.lastAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </Card>

        <Card title="Activity timeline" action={<Link href={`/activity?user=${user.id}`} className="text-xs font-semibold text-indigo-600">Full log</Link>}>
          {events.length === 0 ? <Empty>No activity yet.</Empty> : (
            <ul className="max-h-[28rem] divide-y divide-slate-100 overflow-y-auto">
              {events.map((e) => (
                <li key={e.id} className="flex items-start gap-3 px-5 py-2.5 text-sm">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--chart)]" />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-slate-700">{EVENT_LABELS[e.type] || e.type}</p>
                    <p className="truncate text-xs text-slate-400">{describeEvent(e)}</p>
                  </div>
                  <span className="shrink-0 text-xs text-slate-400">{formatDateTime(e.createdAt)}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </>
  );
}
