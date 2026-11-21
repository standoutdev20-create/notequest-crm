import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import SubjectForm from "@/components/SubjectForm";
import ConfirmButton from "@/components/ConfirmButton";
import { PageHeader } from "@/components/ui";
import { api, ApiError } from "@/lib/api";
import { deleteSubject } from "@/app/actions";

export const metadata = { title: "Course settings" };

export default async function CourseSettingsPage({ params }) {
  const { slug } = await params;
  let subject;
  try {
    ({ subject } = await api(`/admin/subjects/${slug}`));
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) notFound();
    throw err;
  }
  return (
    <>
      <Link href={`/courses/${slug}`} className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-indigo-600"><ArrowLeft className="h-4 w-4" /> {subject.title}</Link>
      <PageHeader
        title="Course settings"
        subtitle={`/subjects/${slug}`}
        actions={
          <form action={deleteSubject}>
            <input type="hidden" name="slug" value={slug} />
            <ConfirmButton message={`Delete "${subject.title}", all its lessons and learners' progress? This cannot be undone.`} className="btn-danger">Delete course</ConfirmButton>
          </form>
        }
      />
      <SubjectForm key={subject.id} subject={subject} />
    </>
  );
}
