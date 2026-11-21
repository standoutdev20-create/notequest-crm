import Link from "next/link";
import { BookOpen, Eye, EyeOff, Heart, Plus, StickyNote, Users } from "lucide-react";
import { api } from "@/lib/api";
import { Badge, PageHeader } from "@/components/ui";

export const metadata = { title: "Courses" };

const BAR = { blue: "from-blue-600 to-cyan-500", purple: "from-violet-600 to-fuchsia-500", green: "from-emerald-600 to-teal-500", orange: "from-orange-500 to-amber-400", pink: "from-pink-600 to-rose-500", cyan: "from-cyan-600 to-sky-500", indigo: "from-indigo-600 to-blue-500", red: "from-red-600 to-orange-500" };

export default async function CoursesPage() {
  const { subjects } = await api("/admin/subjects");
  const totals = subjects.reduce((t, s) => ({ lessons: t.lessons + s.lessons, completions: t.completions + s.completions }), { lessons: 0, completions: 0 });

  return (
    <>
      <PageHeader
        title="Courses"
        subtitle={`${subjects.length} subjects · ${totals.lessons} lessons · ${totals.completions} lesson completions`}
        actions={<Link href="/courses/new" className="btn-primary"><Plus className="h-4 w-4" /> New course</Link>}
      />
      <div className="grid gap-5 md:grid-cols-2 2xl:grid-cols-3">
        {subjects.map((s) => (
          <Link key={s.id} href={`/courses/${s.slug}`} className="card group overflow-hidden transition hover:-translate-y-0.5 hover:shadow-lg">
            <div className={`h-2 bg-gradient-to-r ${BAR[s.color] || BAR.blue}`} />
            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-lg font-extrabold text-slate-900 group-hover:text-indigo-700">{s.title}</p>
                  <p className="mt-1 line-clamp-2 text-sm text-slate-500">{s.description}</p>
                </div>
                {s.status === "published" ? <Badge tone="green"><Eye className="mr-1 h-3 w-3" />Live</Badge> : <Badge tone="amber"><EyeOff className="mr-1 h-3 w-3" />Hidden</Badge>}
              </div>
              <div className="mt-5 grid grid-cols-4 gap-2 text-center">
                {[
                  [BookOpen, s.lessons, "lessons"],
                  [Users, s.learners, "learners"],
                  [Heart, s.interested, "interested"],
                  [StickyNote, s.notes, "notes"],
                ].map(([Icon, v, l]) => (
                  <div key={l} className="rounded-xl bg-slate-50 py-2.5">
                    <Icon className="mx-auto h-3.5 w-3.5 text-slate-400" />
                    <p className="mt-1 text-base font-extrabold text-slate-900">{v}</p>
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">{l}</p>
                  </div>
                ))}
              </div>
              {s.publishedLessons < s.lessons && <p className="mt-3 text-xs text-amber-700">{s.lessons - s.publishedLessons} draft lesson(s)</p>}
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
