import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowLeft, ArrowUp, ExternalLink, Plus, Settings } from "lucide-react";
import { api, ApiError, SITE_URL } from "@/lib/api";
import { moveLesson } from "@/app/actions";
import { Badge, Card, Empty, PageHeader } from "@/components/ui";

export const metadata = { title: "Course" };

export default async function CoursePage({ params }) {
  const { slug } = await params;
  let data;
  try {
    data = await api(`/admin/subjects/${slug}`);
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) notFound();
    throw err;
  }
  const { subject, lessons } = data;
  const modules = [...new Set(lessons.map((l) => l.module))];
  const totalMinutes = lessons.reduce((s, l) => s + l.duration, 0);

  return (
    <>
      <Link href="/courses" className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-indigo-600"><ArrowLeft className="h-4 w-4" /> Courses</Link>
      <PageHeader
        title={subject.title}
        subtitle={`${lessons.length} lessons · ${modules.length} modules · ${totalMinutes} min of reading`}
        actions={
          <>
            <a href={`${SITE_URL}/subjects/${slug}`} target="_blank" rel="noreferrer" className="btn-ghost"><ExternalLink className="h-4 w-4" /> View</a>
            <Link href={`/courses/${slug}/settings`} className="btn-ghost"><Settings className="h-4 w-4" /> Course settings</Link>
            <Link href={`/courses/${slug}/lessons/new`} className="btn-primary"><Plus className="h-4 w-4" /> Add lesson</Link>
          </>
        }
      />

      {lessons.length === 0 ? (
        <Card><Empty>No lessons yet. Add the first one.</Empty></Card>
      ) : (
        <div className="space-y-6">
          {modules.map((m) => (
            <Card key={m} title={m}>
              <div className="overflow-x-auto">
                <table className="table min-w-[720px] table-fixed">
                  <thead>
                    <tr><th className="w-24">Order</th><th>Lesson</th><th className="w-32">Status</th><th className="w-24 text-right">Views</th><th className="w-28 text-right">Completed</th><th className="w-24 text-right">Notes</th></tr>
                  </thead>
                  <tbody>
                    {lessons.filter((l) => l.module === m).map((l) => {
                      const idx = lessons.findIndex((x) => x.id === l.id);
                      return (
                        <tr key={l.id} className="hover:bg-slate-50">
                          <td>
                            <div className="flex gap-0.5">
                              {[["up", ArrowUp, idx === 0], ["down", ArrowDown, idx === lessons.length - 1]].map(([dir, Icon, disabled]) => (
                                <form key={dir} action={moveLesson}>
                                  <input type="hidden" name="id" value={l.id} />
                                  <input type="hidden" name="subject" value={slug} />
                                  <input type="hidden" name="direction" value={dir} />
                                  <button type="submit" disabled={disabled} aria-label={`Move ${dir}`} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-25"><Icon className="h-4 w-4" /></button>
                                </form>
                              ))}
                            </div>
                          </td>
                          <td>
                            <Link href={`/courses/${slug}/lessons/${l.id}`} className="block">
                              <span className="font-semibold text-slate-800 hover:text-indigo-700">{l.title}</span>
                              <span className="block max-w-xl truncate text-xs text-slate-400">{l.duration} min · {l.summary}</span>
                            </Link>
                          </td>
                          <td>{l.status === "published" ? <Badge tone="green">Published</Badge> : <Badge tone="amber">Draft</Badge>}</td>
                          <td className="text-right tabular-nums">{l.views}</td>
                          <td className="text-right tabular-nums">{l.completions}</td>
                          <td className="text-right tabular-nums">{l.notes}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </Card>
          ))}
        </div>
      )}
    </>
  );
}
