import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import LessonForm from "@/components/LessonForm";
import { PageHeader } from "@/components/ui";
import { api, SITE_URL } from "@/lib/api";

export const metadata = { title: "New lesson" };

export default async function NewLessonPage({ params }) {
  const { slug } = await params;
  const { subject, lessons } = await api(`/admin/subjects/${slug}`);
  return (
    <>
      <Link href={`/courses/${slug}`} className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-indigo-600"><ArrowLeft className="h-4 w-4" /> {subject.title}</Link>
      <PageHeader title="New lesson" subtitle={`It will be added at the end of ${subject.title}. Reorder it from the course page.`} />
      <LessonForm subject={subject} modules={[...new Set(lessons.map((l) => l.module))]} siteUrl={SITE_URL} />
    </>
  );
}
