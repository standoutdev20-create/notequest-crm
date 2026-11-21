import Link from "next/link";
import { Plus, Star } from "lucide-react";
import { api } from "@/lib/api";
import { formatDate } from "@/lib/format";
import { Badge, Card, Empty, PageHeader, SearchForm } from "@/components/ui";

export const metadata = { title: "Articles" };

export default async function ArticlesPage({ searchParams }) {
  const { q = "", status = "" } = await searchParams;
  const { posts } = await api(`/admin/posts?${new URLSearchParams({ q, status })}`);

  return (
    <>
      <PageHeader
        title="Articles"
        subtitle="Write, upload and publish blog articles."
        actions={<Link href="/articles/new" className="btn-primary"><Plus className="h-4 w-4" /> New article</Link>}
      />
      <Card>
        <div className="border-b border-slate-100 p-4">
          <SearchForm placeholder="Search titles" defaultValue={q}>
            <select name="status" defaultValue={status} className="input sm:w-40">
              <option value="">All statuses</option>
              <option value="published">Published</option>
              <option value="draft">Drafts</option>
            </select>
          </SearchForm>
        </div>
        {posts.length === 0 ? <Empty>No articles yet.</Empty> : (
          <div className="overflow-x-auto">
            <table className="table min-w-[760px]">
              <thead>
                <tr><th>Article</th><th>Status</th><th>Category</th><th>Published</th><th className="text-right">Reads</th><th className="text-right">Notes</th></tr>
              </thead>
              <tbody>
                {posts.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50">
                    <td>
                      <Link href={`/articles/${p.id}`} className="flex items-center gap-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        {p.image ? <img src={p.image} alt="" className="h-10 w-14 shrink-0 rounded-lg object-cover" /> : <span className="h-10 w-14 shrink-0 rounded-lg bg-slate-100" />}
                        <span className="min-w-0">
                          <span className="flex items-center gap-1.5 font-semibold text-slate-800">
                            {p.featured && <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-label="Featured" />}
                            <span className="truncate">{p.title}</span>
                          </span>
                          <span className="block truncate font-mono text-xs text-slate-400">/blog/{p.slug}</span>
                        </span>
                      </Link>
                    </td>
                    <td>{p.status === "published" ? <Badge tone="green">Published</Badge> : <Badge tone="amber">Draft</Badge>}</td>
                    <td className="text-slate-500">{p.category}</td>
                    <td className="whitespace-nowrap text-slate-500">{p.publishedAt ? formatDate(p.publishedAt) : "—"}</td>
                    <td className="text-right tabular-nums">{p.views}</td>
                    <td className="text-right tabular-nums">{p.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </>
  );
}
