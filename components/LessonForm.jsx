"use client";

import { useActionState } from "react";
import { Check, ExternalLink, Loader2 } from "lucide-react";
import { saveLesson } from "@/app/actions";
import SectionsEditor from "./SectionsEditor";

export default function LessonForm({ subject, lesson = null, modules = [], siteUrl, justCreated }) {
  const [state, action, pending] = useActionState(saveLesson, {});
  const status = state.status ?? lesson?.status;
  const slug = state.slug ?? lesson?.slug;

  return (
    <form action={action} className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
      <input type="hidden" name="subject" value={subject.slug} />
      {lesson && <input type="hidden" name="id" value={lesson.id} />}

      <div className="space-y-5">
        <div className="card space-y-4 p-5">
          <label className="block">
            <span className="label">Lesson title</span>
            <input name="title" required defaultValue={lesson?.title} className="input text-lg font-bold" placeholder="e.g. Layout with Flexbox and Grid" />
          </label>
          <label className="block">
            <span className="label">Summary</span>
            <textarea name="summary" rows={2} maxLength={500} defaultValue={lesson?.summary} className="input" placeholder="One sentence that tells learners what they'll be able to do." />
          </label>
        </div>

        <SectionsEditor name="sections" initial={lesson?.sections} />

        <div className="card p-5">
          <label className="block">
            <span className="label">Key takeaways</span>
            <textarea name="keyPoints" rows={5} defaultValue={(lesson?.keyPoints || []).join("\n")} className="input" placeholder="One takeaway per line" />
          </label>
        </div>
      </div>

      <div className="space-y-5 xl:sticky xl:top-20 xl:self-start">
        <div className="card space-y-4 p-5">
          <label className="block">
            <span className="label">Status</span>
            <select name="status" defaultValue={lesson?.status || "published"} className="input">
              <option value="published">Published</option>
              <option value="draft">Draft (hidden)</option>
            </select>
          </label>
          <button type="submit" disabled={pending} className="btn-primary w-full py-3">
            {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />} {lesson ? "Save lesson" : "Create lesson"}
          </button>
          {state.error && <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-sm font-medium text-red-600">{state.error}</p>}
          {(state.ok || justCreated) && !pending && !state.error && <p className="rounded-xl bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700">Saved.</p>}
          {lesson && status === "published" && (
            <a href={`${siteUrl}/subjects/${subject.slug}/${slug}`} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-sm font-semibold text-indigo-600">
              <ExternalLink className="h-4 w-4" /> View on site
            </a>
          )}
        </div>
        <div className="card space-y-4 p-5">
          <label className="block">
            <span className="label">Module</span>
            <input name="module" list="modules" defaultValue={lesson?.module || modules[modules.length - 1] || ""} className="input" placeholder="e.g. Foundations" />
            <datalist id="modules">{modules.map((m) => <option key={m} value={m} />)}</datalist>
          </label>
          <label className="block">
            <span className="label">Reading time (minutes)</span>
            <input name="duration" type="number" min={1} max={240} defaultValue={lesson?.duration || 10} className="input" />
          </label>
          <label className="block">
            <span className="label">URL slug</span>
            <input name="slug" defaultValue={lesson?.slug} className="input font-mono text-xs" placeholder="auto from title" />
          </label>
        </div>
      </div>
    </form>
  );
}
