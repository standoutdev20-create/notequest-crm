import LoginForm from "@/components/LoginForm";

export const metadata = { title: "Log in" };

export default async function LoginPage({ searchParams }) {
  const { expired } = await searchParams;
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="card w-full max-w-sm p-8">
        <div className="mb-6 flex items-center gap-2">
          <span className="gradient-bg flex h-10 w-10 items-center justify-center rounded-xl text-sm font-black text-white">NQ</span>
          <div>
            <p className="font-extrabold text-slate-900">NoteQuest CRM</p>
            <p className="text-xs text-slate-500">Admins only</p>
          </div>
        </div>
        <LoginForm expired={Boolean(expired)} />
      </div>
    </div>
  );
}
