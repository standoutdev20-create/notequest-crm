import Sidebar from "@/components/Sidebar";
import { getAdmin, SITE_URL } from "@/lib/api";

export default async function CrmLayout({ children }) {
  const admin = await getAdmin();
  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      <Sidebar admin={{ name: admin.name, email: admin.email }} siteUrl={SITE_URL} />
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-20 hidden items-center justify-between border-b border-slate-200/70 bg-white/80 px-10 py-3 backdrop-blur lg:flex">
          <form action="/users" className="relative w-80">
            <svg className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            <input name="q" placeholder="Find a user by name or email…" className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm outline-none focus:border-indigo-300 focus:bg-white focus:ring-4 focus:ring-indigo-100" />
          </form>
          <p className="text-xs font-medium text-slate-400">
            {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", timeZone: "Asia/Kolkata" })}
          </p>
        </header>
        <main className="px-4 py-6 sm:px-6 lg:px-10 lg:py-8">{children}</main>
      </div>
    </div>
  );
}
