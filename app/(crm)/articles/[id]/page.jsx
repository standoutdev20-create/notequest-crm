import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import ArticleEditor from "@/components/ArticleEditor";
import ConfirmButton from "@/components/ConfirmButton";
import { PageHeader } from "@/components/ui";
import { api, ApiError, SITE_URL } from "@/lib/api";
import { deletePost } from "@/app/actions";
import { formatDateTime } from "@/lib/format";

export const metadata = { title: "Edit article" };

export default async function EditArticlePage({ params, searchParams }) {
  const { id } = await params;
  const { created } = await searchParams;
  let post;
  try {
    ({ post } = await api(`/admin/posts/${id}`));
  } catch (err) {
    if (err instanceof ApiError && (err.status === 404 || err.status === 400)) notFound();
    throw err;
  }

  return (
    <>
      <Link href="/articles" className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-indigo-600">
        <ArrowLeft className="h-4 w-4" /> Articles
      </Link>
      <PageHeader
        title="Edit article"
        subtitle={`${post.views} reads · last updated ${formatDateTime(post.updatedAt)}`}
        actions={
          <form action={deletePost}>
            <input type="hidden" name="id" value={post.id} />
            <ConfirmButton message={`Delete "${post.title}"? This cannot be undone.`} className="btn-danger">Delete article</ConfirmButton>
          </form>
        }
      />
      <ArticleEditor key={post.id} post={post} siteUrl={SITE_URL} justCreated={Boolean(created)} />
    </>
  );
}
