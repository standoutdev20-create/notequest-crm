import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import LessonForm from "@/components/LessonForm";
import ConfirmButton from "@/components/ConfirmButton";
import { PageHeader } from "@/components/ui";
import { api, ApiError, SITE_URL } from "@/lib/api";
import { deleteLesson } from "@/app/actions";
import { formatDateTime } from "@/lib/format";

export const metadata = { title: "Edit lesson" };

export default async function EditLessonPage({ params, searchParams }) {
  const { slug, id } = await params;
  const { created } = await searchParams;
  let lesson, subjectData;
  try {
    [{ lesson }, subjectData] = await Promise.all([api(`/admin/lessons/${id}`), api(`/admin/subjects/${slug}`)]);
  } catch (err) {
    if (err instanceof ApiError && (err.status === 404 || err.status === 400)) notFound();
    throw err;
  }
  const stats = subjectData.lessons.find((l) => l.id === lesson.id) || {};

  return (
    <>
      <Link href={`/courses/${slug}`} className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-indigo-600"><ArrowLeft className="h-4 w-4" /> {subjectData.subject.title}</Link>
      <PageHeader
        title="Edit lesson"
        subtitle={`${stats.views ?? 0} views · ${stats.completions ?? 0} completions · ${stats.notes ?? 0} notes · updated ${formatDateTime(lesson.updatedAt)}`}
        actions={
          <form action={deleteLesson}>
            <input type="hidden" name="id" value={lesson.id} />
            <input type="hidden" name="subject" value={slug} />
            <ConfirmButton message={`Delete "${lesson.title}"? Learners' completion for it will be removed.`} className="btn-danger">Delete lesson</ConfirmButton>
          </form>
        }
      />
      <LessonForm key={lesson.id} subject={subjectData.subject} lesson={lesson} modules={[...new Set(subjectData.lessons.map((l) => l.module))]} siteUrl={SITE_URL} justCreated={Boolean(created)} />
    </>
  );
}
