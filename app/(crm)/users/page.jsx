import Link from "next/link";
import { api } from "@/lib/api";
import { formatDate, timeAgo } from "@/lib/format";
import { Avatar, Badge, Card, Empty, PageHeader, Pagination, SearchForm } from "@/components/ui";

export const metadata = { title: "Users" };

export default async function UsersPage({ searchParams }) {
  const { q = "", role = "", sort = "", page = "1" } = await searchParams;
  const qs = new URLSearchParams({ q, role, sort, page, limit: "25" });
  const data = await api(`/admin/users?${qs}`);

  return (
    <>
      <PageHeader title="Users" subtitle={`${data.total} ${data.total === 1 ? "person has" : "people have"} an account.`} />

      <Card>
        <div className="border-b border-slate-100 p-4">
          <SearchForm placeholder="Search name or email" defaultValue={q}>
            <select name="role" defaultValue={role} className="input sm:w-36">
              <option value="">All roles</option>
              <option value="user">Users</option>
              <option value="admin">Admins</option>
            </select>
            <select name="sort" defaultValue={sort} className="input sm:w-44">
              <option value="">Newest first</option>
              <option value="active">Recently active</option>
              <option value="name">Name A–Z</option>
            </select>
          </SearchForm>
        </div>

        {data.users.length === 0 ? <Empty>No users match.</Empty> : (
          <div className="overflow-x-auto">
            <table className="table min-w-[760px]">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Joined</th>
                  <th>Last active</th>
                  <th className="text-right">Articles read</th>
                  <th className="text-right">Notes</th>
                  <th className="text-right">Paths</th>
                  <th className="text-right">Interactions</th>
                </tr>
              </thead>
              <tbody>
                {data.users.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50">
                    <td>
                      <Link href={`/users/${u.id}`} className="flex items-center gap-3">
                        <Avatar name={u.name} />
                        <span className="min-w-0">
                          <span className="flex items-center gap-2 font-semibold text-slate-800">
                            {u.name} {u.role === "admin" && <Badge tone="indigo">admin</Badge>}
                          </span>
                          <span className="block truncate text-xs text-slate-400">{u.email}</span>
                        </span>
                      </Link>
                    </td>
                    <td className="whitespace-nowrap text-slate-500">{formatDate(u.createdAt)}</td>
                    <td className="whitespace-nowrap text-slate-500">{timeAgo(u.lastSeenAt)}</td>
                    <td className="text-right tabular-nums">{u.articlesRead}</td>
                    <td className="text-right tabular-nums">{u.notes}</td>
                    <td className="text-right tabular-nums">{u.paths}</td>
                    <td className="text-right tabular-nums">{u.events}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <Pagination page={data.page} pages={data.pages} basePath="/users" params={{ q, role, sort }} />
      </Card>
    </>
  );
}
