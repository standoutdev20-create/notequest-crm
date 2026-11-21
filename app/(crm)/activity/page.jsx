import Link from "next/link";
import { api } from "@/lib/api";
import { describeEvent, EVENT_LABELS, formatDateTime } from "@/lib/format";
import { Card, Empty, PageHeader, Pagination } from "@/components/ui";

export const metadata = { title: "Activity" };

export default async function ActivityPage({ searchParams }) {
  const { type = "", user = "", anonymous = "", page = "1" } = await searchParams;
  const qs = new URLSearchParams(Object.entries({ type, user, anonymous, page, limit: "50" }).filter(([, v]) => v));
  const data = await api(`/admin/events?${qs}`);

  return (
    <>
      <PageHeader title="Activity log" subtitle={`${data.total.toLocaleString()} interactions recorded${user ? " for this user" : ""}.`} />
      <Card>
        <form className="flex flex-col gap-2 border-b border-slate-100 p-4 sm:flex-row">
          {user && <input type="hidden" name="user" value={user} />}
          <select name="type" defaultValue={type} className="input sm:w-60">
            <option value="">All interaction types</option>
            {data.types.map((t) => <option key={t} value={t}>{EVENT_LABELS[t] || t}</option>)}
          </select>
          {!user && (
            <label className="flex items-center gap-2 px-2 text-sm text-slate-600">
              <input type="checkbox" name="anonymous" value="true" defaultChecked={anonymous === "true"} /> Visitors only (not signed in)
            </label>
          )}
          <button type="submit" className="btn-primary">Filter</button>
          {(type || user || anonymous) && <Link href="/activity" className="btn-ghost">Clear</Link>}
        </form>

        {data.events.length === 0 ? <Empty>No interactions match.</Empty> : (
          <div className="overflow-x-auto">
            <table className="table min-w-[720px]">
              <thead><tr><th>When</th><th>Who</th><th>Interaction</th><th>Details</th><th>Page</th></tr></thead>
              <tbody>
                {data.events.map((e) => (
                  <tr key={e.id}>
                    <td className="whitespace-nowrap text-slate-500">{formatDateTime(e.createdAt)}</td>
                    <td className="whitespace-nowrap">
                      {e.user?.name ? (
                        <Link href={`/users/${e.user.id}`} className="font-semibold text-slate-800 hover:text-indigo-700">{e.user.name}</Link>
                      ) : (
                        <span className="text-slate-400" title={e.visitorId}>Visitor {e.visitorId?.slice(0, 6)}</span>
                      )}
                    </td>
                    <td className="whitespace-nowrap font-semibold">{EVENT_LABELS[e.type] || e.type}</td>
                    <td className="max-w-[18rem] truncate text-slate-500">{describeEvent(e)}</td>
                    <td className="max-w-[12rem] truncate font-mono text-xs text-slate-400">{e.path}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <Pagination page={data.page} pages={data.pages} basePath="/activity" params={{ type, user, anonymous }} />
      </Card>
    </>
  );
}
