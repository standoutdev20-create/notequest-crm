import Link from "next/link";
import { BookOpen } from "lucide-react";
import { api } from "@/lib/api";
import { timeAgo } from "@/lib/format";
import { Card, Empty, PageHeader, Pagination, SearchForm } from "@/components/ui";

export const metadata = { title: "Notes" };

export default async function NotesPage({ searchParams }) {
  const { q = "", page = "1" } = await searchParams;
  const data = await api(`/admin/notes?${new URLSearchParams({ q, page, limit: "30" })}`);

  return (
    <>
      <PageHeader title="Notes" subtitle={`${data.total.toLocaleString()} notes written by learners.`} />
      <Card>
        <div className="border-b border-slate-100 p-4">
          <SearchForm placeholder="Search title, content, or author" defaultValue={q} />
        </div>
        {data.notes.length === 0 ? <Empty>No notes match.</Empty> : (
          <ul className="divide-y divide-slate-100">
            {data.notes.map((n) => (
              <li key={n.id}>
                <Link href={`/notes/${n.id}`} className="block px-5 py-4 hover:bg-slate-50">
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                    <p className="truncate font-semibold text-slate-800">{n.title}</p>
                    <p className="shrink-0 text-xs text-slate-400">
                      {n.user?.name || "Deleted user"} · {timeAgo(n.updatedAt)} · {n.length.toLocaleString()} chars
                    </p>
                  </div>
                  <p className="mt-1 line-clamp-2 text-sm text-slate-500">{n.preview || "Empty note"}</p>
                  {n.source?.slug && (
                    <p className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600">
                      <BookOpen className="h-3.5 w-3.5" /> {n.source.title || n.source.slug}
                    </p>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        )}
        <Pagination page={data.page} pages={data.pages} basePath="/notes" params={{ q }} />
      </Card>
    </>
  );
}
