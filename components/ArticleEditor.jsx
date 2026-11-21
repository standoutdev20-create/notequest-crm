"use client";

import { useActionState, useState } from "react";
import { Check, ExternalLink, ImagePlus, Loader2 } from "lucide-react";
import SectionsEditor from "./SectionsEditor";
import { savePost } from "@/app/actions";

export default function ArticleEditor({ post = null, siteUrl, justCreated = false }) {
  const [state, action, pending] = useActionState(savePost, {});
  const [preview, setPreview] = useState(post?.image || "");


  const image = state.image ?? post?.image ?? "";
  const status = state.status ?? post?.status;
  const slug = state.slug ?? post?.slug;

  return (
    <form action={action} className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
      {post && <input type="hidden" name="id" value={post.id} />}

      {/* Main column */}
      <div className="space-y-5">
        <div className="card space-y-4 p-5">
          <label className="block">
            <span className="label">Title</span>
            <input name="title" required minLength={3} maxLength={200} defaultValue={post?.title} className="input text-lg font-bold" placeholder="e.g. Understanding React Server Components" />
          </label>
          <label className="block">
            <span className="label">Excerpt</span>
            <textarea name="excerpt" rows={2} maxLength={500} defaultValue={post?.excerpt} className="input" placeholder="One or two sentences shown on the blog listing." />
          </label>
        </div>

        <SectionsEditor name="content" initial={post?.content} />
      </div>

      {/* Settings column */}
      <div className="space-y-5 xl:sticky xl:top-8 xl:self-start">
        <div className="card space-y-4 p-5">
          <label className="block">
            <span className="label">Status</span>
            <select name="status" defaultValue={post?.status || "draft"} className="input">
              <option value="draft">Draft (hidden)</option>
              <option value="published">Published</option>
            </select>
          </label>
          <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
            <input type="checkbox" name="featured" defaultChecked={post?.featured} /> Feature on blog page
          </label>

          <button type="submit" disabled={pending} className="btn-primary w-full py-3">
            {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
            {post ? "Save changes" : "Create article"}
          </button>

          {state.error && <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-sm font-medium text-red-600">{state.error}</p>}
          {(state.ok || justCreated) && !pending && !state.error && <p className="rounded-xl bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700">Saved.</p>}
          {post && status === "published" && slug && (
            <a href={`${siteUrl}/blog/${slug}`} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-sm font-semibold text-indigo-600">
              <ExternalLink className="h-4 w-4" /> View on site
            </a>
          )}
        </div>

        <div className="card space-y-4 p-5">
          <label className="block">
            <span className="label">URL slug</span>
            <input name="slug" defaultValue={post?.slug} className="input font-mono text-xs" placeholder="auto from title" />
          </label>
          <label className="block">
            <span className="label">Category</span>
            <input name="category" defaultValue={post?.category} className="input" placeholder="JavaScript, React, Career…" />
          </label>
          <label className="block">
            <span className="label">Author</span>
            <input name="author" defaultValue={post?.author || "NoteQuest"} className="input" />
          </label>
        </div>

        <div className="card space-y-3 p-5">
          <span className="label">Cover image</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {preview ? <img src={preview} alt="" className="aspect-video w-full rounded-xl object-cover" /> : <div className="flex aspect-video items-center justify-center rounded-xl bg-slate-100 text-slate-300"><ImagePlus className="h-8 w-8" /></div>}
          <input
            type="file"
            name="imageFile"
            accept="image/jpeg,image/png,image/webp,image/gif"
            className="block w-full text-xs text-slate-500 file:mr-3 file:rounded-lg file:border-0 file:bg-indigo-50 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-indigo-700"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) setPreview(URL.createObjectURL(f));
            }}
          />
          <label className="block">
            <span className="mb-1 block text-xs text-slate-400">…or image URL / path</span>
            <input name="image" key={image} defaultValue={image} onChange={(e) => setPreview(e.target.value)} className="input text-xs" placeholder="/images/blog/react-components.jpg" />
          </label>
          <p className="text-xs text-slate-400">JPG, PNG, WebP or GIF, up to 5 MB.</p>
        </div>
      </div>
    </form>
  );
}
