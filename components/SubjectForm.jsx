"use client";

import { useActionState, useState } from "react";
import { Check, ImagePlus, Loader2 } from "lucide-react";
import { saveSubject } from "@/app/actions";

const COLORS = ["blue", "purple", "green", "orange", "pink", "cyan", "indigo", "red"];
const SWATCH = { blue: "bg-blue-600", purple: "bg-violet-600", green: "bg-emerald-600", orange: "bg-orange-500", pink: "bg-pink-600", cyan: "bg-cyan-600", indigo: "bg-indigo-600", red: "bg-red-600" };

export default function SubjectForm({ subject = null }) {
  const [state, action, pending] = useActionState(saveSubject, {});
  const [preview, setPreview] = useState(subject?.image || "");
  const [color, setColor] = useState(subject?.color || "blue");

  return (
    <form action={action} className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
      {subject && <input type="hidden" name="existingSlug" value={subject.slug} />}
      <input type="hidden" name="color" value={color} />

      <div className="space-y-5">
        <div className="card space-y-4 p-5">
          <label className="block">
            <span className="label">Course title</span>
            <input name="title" required defaultValue={subject?.title} className="input text-lg font-bold" placeholder="e.g. Web Development" />
          </label>
          <label className="block">
            <span className="label">Short description</span>
            <textarea name="description" rows={2} maxLength={500} defaultValue={subject?.description} className="input" placeholder="One sentence shown on course cards." />
          </label>
          <label className="block">
            <span className="label">Overview</span>
            <textarea name="overview" rows={4} defaultValue={subject?.overview} className="input" placeholder="A paragraph shown at the top of the course page." />
          </label>
        </div>
        <div className="card grid gap-4 p-5 md:grid-cols-3">
          {[
            ["whatYouLearn", "What you'll learn", subject?.whatYouLearn],
            ["skills", "Skills", subject?.skills],
            ["careerPaths", "Career paths", subject?.careerPaths],
          ].map(([name, label, value]) => (
            <label key={name} className="block">
              <span className="label">{label}</span>
              <textarea name={name} rows={7} defaultValue={(value || []).join("\n")} className="input text-sm" placeholder="One per line" />
            </label>
          ))}
        </div>
      </div>

      <div className="space-y-5 xl:sticky xl:top-20 xl:self-start">
        <div className="card space-y-4 p-5">
          <label className="block">
            <span className="label">Visibility</span>
            <select name="status" defaultValue={subject?.status || "published"} className="input">
              <option value="published">Published</option>
              <option value="draft">Hidden (draft)</option>
            </select>
          </label>
          <button type="submit" disabled={pending} className="btn-primary w-full py-3">
            {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />} {subject ? "Save course" : "Create course"}
          </button>
          {state.error && <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-sm font-medium text-red-600">{state.error}</p>}
          {state.ok && !pending && <p className="rounded-xl bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700">Saved.</p>}
        </div>
        <div className="card space-y-4 p-5">
          {!subject && (
            <label className="block">
              <span className="label">URL slug</span>
              <input name="slug" className="input font-mono text-xs" placeholder="auto from title" />
            </label>
          )}
          <div className="grid grid-cols-2 gap-3">
            <label className="block"><span className="label">Level</span><input name="level" defaultValue={subject?.level || "Beginner to Advanced"} className="input" /></label>
            <label className="block"><span className="label">Duration</span><input name="duration" defaultValue={subject?.duration} className="input" placeholder="8–12 Weeks" /></label>
          </div>
          <label className="block"><span className="label">Display order</span><input name="order" type="number" defaultValue={subject?.order ?? 0} className="input" /></label>
          <div>
            <span className="label">Theme colour</span>
            <div className="flex flex-wrap gap-2">
              {COLORS.map((c) => (
                <button key={c} type="button" onClick={() => setColor(c)} aria-label={c} className={`h-7 w-7 rounded-full ${SWATCH[c]} ring-offset-2 ${color === c ? "ring-2 ring-slate-900" : ""}`} />
              ))}
            </div>
          </div>
        </div>
        <div className="card space-y-3 p-5">
          <span className="label">Cover image</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {preview ? <img src={preview} alt="" className="aspect-video w-full rounded-xl object-cover" /> : <div className="flex aspect-video items-center justify-center rounded-xl bg-slate-100 text-slate-300"><ImagePlus className="h-8 w-8" /></div>}
          <input type="file" name="imageFile" accept="image/jpeg,image/png,image/webp,image/gif" onChange={(e) => e.target.files?.[0] && setPreview(URL.createObjectURL(e.target.files[0]))} className="block w-full text-xs text-slate-500 file:mr-3 file:rounded-lg file:border-0 file:bg-indigo-50 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-indigo-700" />
          <input name="image" key={state.image ?? subject?.image} defaultValue={state.image ?? subject?.image} onChange={(e) => setPreview(e.target.value)} className="input text-xs" placeholder="/images/subjects/web-development.jpg" />
        </div>
      </div>
    </form>
  );
}
