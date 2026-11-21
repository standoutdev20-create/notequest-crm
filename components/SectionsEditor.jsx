"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, Code2, Plus, Trash2 } from "lucide-react";

const blank = () => ({ key: Math.random().toString(36).slice(2), heading: "", body: "", code: "", language: "" });

export function toEditable(content = []) {
  return content.length
    ? content.map((s) => ({ ...blank(), heading: s.heading || "", body: (s.paragraphs || []).join("\n\n"), code: s.code || "", language: s.language || "" }))
    : [blank()];
}

/**
 * Ordered list of content sections (heading, text, optional code).
 * Serialises itself into a hidden input called `name` as JSON.
 */
export default function SectionsEditor({ name = "content", initial = [], hint }) {
  const [sections, setSections] = useState(() => toEditable(initial));
  const update = (key, field, value) => setSections((all) => all.map((s) => (s.key === key ? { ...s, [field]: value } : s)));
  const move = (i, dir) =>
    setSections((all) => {
      const next = [...all];
      const [item] = next.splice(i, 1);
      next.splice(i + dir, 0, item);
      return next;
    });

  return (
    <div className="space-y-4">
      <input type="hidden" name={name} value={JSON.stringify(sections.map(({ heading, body, code, language }) => ({ heading, body, code, language })))} />
      {hint && <p className="text-xs text-slate-500">{hint}</p>}
      {sections.map((s, i) => (
        <div key={s.key} className="card p-5">
          <div className="mb-3 flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-400">
              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-indigo-50 text-[10px] text-indigo-600">{i + 1}</span>
              Section
            </span>
            <div className="flex gap-1">
              <button type="button" onClick={() => move(i, -1)} disabled={i === 0} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 disabled:opacity-30" aria-label="Move up"><ArrowUp className="h-4 w-4" /></button>
              <button type="button" onClick={() => move(i, 1)} disabled={i === sections.length - 1} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 disabled:opacity-30" aria-label="Move down"><ArrowDown className="h-4 w-4" /></button>
              <button type="button" onClick={() => setSections((all) => (all.length > 1 ? all.filter((x) => x.key !== s.key) : [blank()]))} className="rounded-lg p-1.5 text-red-400 hover:bg-red-50" aria-label="Remove section"><Trash2 className="h-4 w-4" /></button>
            </div>
          </div>
          <input value={s.heading} onChange={(e) => update(s.key, "heading", e.target.value)} className="input mb-3 font-semibold" placeholder="Section heading" />
          <textarea value={s.body} onChange={(e) => update(s.key, "body", e.target.value)} rows={6} className="input leading-6" placeholder={"Write the explanation. Leave a blank line between paragraphs.\nUse `code`, **bold**, and start lines with \"- \" for bullet lists."} />
          <details className="mt-3" open={Boolean(s.code)}>
            <summary className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-slate-500"><Code2 className="h-3.5 w-3.5" /> Code example (optional)</summary>
            <div className="mt-2 space-y-2">
              <input value={s.language} onChange={(e) => update(s.key, "language", e.target.value)} className="input sm:w-48" placeholder="Language, e.g. JavaScript" />
              <textarea value={s.code} onChange={(e) => update(s.key, "code", e.target.value)} rows={7} spellCheck={false} className="input bg-slate-950 font-mono text-[13px] text-slate-100 focus:border-indigo-400" placeholder="const doubled = numbers.map((n) => n * 2);" />
            </div>
          </details>
        </div>
      ))}
      <button type="button" onClick={() => setSections((all) => [...all, blank()])} className="btn-ghost w-full border-dashed py-3">
        <Plus className="h-4 w-4" /> Add section
      </button>
    </div>
  );
}
