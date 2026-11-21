import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ArticleEditor from "@/components/ArticleEditor";
import { PageHeader } from "@/components/ui";
import { SITE_URL } from "@/lib/api";

export const metadata = { title: "New article" };

export default function NewArticlePage() {
  return (
    <>
      <Link href="/articles" className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-indigo-600">
        <ArrowLeft className="h-4 w-4" /> Articles
      </Link>
      <PageHeader title="New article" subtitle="Save as a draft first, publish when it’s ready." />
      <ArticleEditor siteUrl={SITE_URL} />
    </>
  );
}
