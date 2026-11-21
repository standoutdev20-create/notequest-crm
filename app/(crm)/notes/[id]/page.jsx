import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen } from "lucide-react";
import { api, ApiError, SITE_URL } from "@/lib/api";
import { deleteNote } from "@/app/actions";
import { formatDateTime } from "@/lib/format";
import ConfirmButton from "@/components/ConfirmButton";

export const metadata = { title: "Note" };

export default async function NotePage({ params }) {
  const { id } = await params;
  let note;
  try {
    ({ note } = await api(`/admin/notes/${id}`));
  } catch (err) {
    if (err instanceof ApiError && (err.status === 404 || err.status === 400)) notFound();
    throw err;
  }

  return (
    <>
      <Link href="/notes" className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-indigo-600">
        <ArrowLeft className="h-4 w-4" /> Notes
      </Link>
      <article className="card max-w-4xl overflow-hidden">
        <header className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-start">
          <div>
            <h1 className="text-xl font-extrabold text-slate-900">{note.title}</h1>
            <p className="mt-1 text-sm text-slate-500">
              by{" "}
              {note.user ? (
                <Link href={`/users/${note.user.id}`} className="font-semibold text-indigo-600">{note.user.name}</Link>
              ) : "deleted user"}{" "}
              · created {formatDateTime(note.createdAt)} · edited {formatDateTime(note.updatedAt)}
            </p>
            {note.source?.slug && (
              <a href={`${SITE_URL}/blog/${note.source.slug}`} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600">
                <BookOpen className="h-3.5 w-3.5" /> From article: {note.source.title || note.source.slug}
              </a>
            )}
          </div>
          <form action={deleteNote}>
            <input type="hidden" name="id" value={note.id} />
            <ConfirmButton message="Delete this note? The user will lose it." className="btn-danger">Delete</ConfirmButton>
          </form>
        </header>
        <pre className="whitespace-pre-wrap break-words p-5 font-mono text-sm leading-7 text-slate-700">{note.body || "Empty note"}</pre>
      </article>
    </>
  );
}
