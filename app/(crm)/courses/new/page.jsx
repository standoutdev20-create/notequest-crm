import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import SubjectForm from "@/components/SubjectForm";
import { PageHeader } from "@/components/ui";

export const metadata = { title: "New course" };

export default function NewCoursePage() {
  return (
    <>
      <Link href="/courses" className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-indigo-600"><ArrowLeft className="h-4 w-4" /> Courses</Link>
      <PageHeader title="New course" subtitle="Create the course, then add lessons to it." />
      <SubjectForm />
    </>
  );
}
