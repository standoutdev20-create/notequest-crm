"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, ExternalLink, FileText, GraduationCap, LayoutDashboard, LogOut, NotebookPen, Route, Users } from "lucide-react";
import { logout } from "@/app/actions";

const GROUPS = [
  { label: null, items: [{ href: "/", label: "Overview", icon: LayoutDashboard }] },
  {
    label: "Audience",
    items: [
      { href: "/users", label: "Users", icon: Users },
      { href: "/activity", label: "Activity log", icon: Activity },
    ],
  },
  {
    label: "Content",
    items: [
      { href: "/courses", label: "Courses", icon: GraduationCap },
      { href: "/articles", label: "Articles", icon: FileText },
      { href: "/notes", label: "Learner notes", icon: NotebookPen },
    ],
  },
  { label: "Insights", items: [{ href: "/paths", label: "Study paths", icon: Route }] },
];

export default function Sidebar({ admin, siteUrl }) {
  const pathname = usePathname();
  const active = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <aside className="flex shrink-0 flex-col bg-[#0b1020] text-slate-300 lg:sticky lg:top-0 lg:h-screen lg:w-[260px]">
      <div className="flex items-center gap-3 px-5 py-4 lg:py-6">
        <span className="gradient-bg flex h-10 w-10 items-center justify-center rounded-xl text-sm font-black text-white shadow-lg shadow-indigo-900/50">NQ</span>
        <div>
          <p className="text-sm font-extrabold leading-tight text-white">NoteQuest</p>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-indigo-300/80">Admin CRM</p>
        </div>
      </div>

      <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-1 lg:flex-col lg:gap-5 lg:overflow-y-auto lg:pb-0 lg:pt-2">
        {GROUPS.map((g, gi) => (
          <div key={gi} className="flex shrink-0 gap-1 lg:block">
            {g.label && <p className="mb-2 hidden px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500 lg:block">{g.label}</p>}
            <div className="flex gap-1 lg:flex-col">
              {g.items.map(({ href, label, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className={`relative flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                    active(href) ? "bg-white/10 text-white" : "text-slate-400 hover:bg-white/5 hover:text-slate-100"
                  }`}
                >
                  {active(href) && <span className="absolute left-0 top-2 hidden h-6 w-1 rounded-r-full bg-indigo-400 lg:block" />}
                  <Icon className={`h-[18px] w-[18px] ${active(href) ? "text-indigo-300" : ""}`} />
                  {label}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="hidden border-t border-white/10 p-4 lg:block">
        <a href={siteUrl} target="_blank" rel="noreferrer" className="mb-4 flex items-center justify-between rounded-xl bg-white/5 px-3 py-2.5 text-xs font-semibold text-slate-300 hover:bg-white/10">
          Open website <ExternalLink className="h-3.5 w-3.5" />
        </a>
        <div className="flex items-center gap-3">
          <span className="gradient-bg flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white">{admin.name.slice(0, 1).toUpperCase()}</span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold text-white">{admin.name}</p>
            <p className="truncate text-[11px] text-slate-500">{admin.email}</p>
          </div>
          <form action={logout}>
            <button type="submit" title="Log out" className="rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-red-300">
              <LogOut className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </aside>
  );
}
