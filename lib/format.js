export function formatDate(value, opts = { month: "short", day: "numeric", year: "numeric" }) {
  if (!value) return "—";
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? "—" : d.toLocaleDateString("en-US", opts);
}

export function formatDateTime(value) {
  if (!value) return "—";
  const d = new Date(value);
  return d.toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
}

export function timeAgo(value) {
  if (!value) return "never";
  const s = Math.round((Date.now() - new Date(value).getTime()) / 1000);
  if (s < 60) return "just now";
  const m = Math.round(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.round(h / 24);
  if (d < 30) return `${d}d ago`;
  return formatDate(value);
}

export const number = (n) => new Intl.NumberFormat("en-US").format(n ?? 0);

export const EVENT_LABELS = {
  page_view: "Viewed page",
  article_view: "Read article",
  signup: "Signed up",
  login: "Logged in",
  note_created: "Created note",
  note_updated: "Edited note",
  note_deleted: "Deleted note",
  note_downloaded: "Downloaded note",
  path_started: "Started study path",
  step_completed: "Completed path step",
  step_uncompleted: "Unchecked path step",
  path_completed: "Finished study path",
  lesson_view: "Opened lesson",
  lesson_completed: "Completed lesson",
  lesson_uncompleted: "Un-completed lesson",
  onboarded: "Finished onboarding",
};

/** Human description of an event's subject. */
export function describeEvent(e) {
  switch (e.type) {
    case "page_view":
      return e.path;
    case "article_view":
      return e.meta?.title || e.target;
    case "note_created":
    case "note_updated":
    case "note_deleted":
      return e.meta?.title || (e.meta?.slug ? `on ${e.meta.slug}` : "");
    case "note_downloaded":
      return e.meta?.count ? `${e.meta.count} notes (.${e.meta.format})` : `${e.meta?.title || ""} (.${e.meta?.format || "md"})`;
    case "step_completed":
    case "step_uncompleted":
      return `${e.target} · ${e.meta?.title ?? `step ${e.meta?.step + 1}`}`;
    case "path_started":
    case "path_completed":
      return e.target;
    case "lesson_view":
    case "lesson_completed":
    case "lesson_uncompleted":
      return e.meta?.title || e.target;
    case "onboarded":
      return e.meta?.interests?.join(", ") || "";
    case "login":
      return e.meta?.client === "crm" ? "Admin CRM" : "Website";
    default:
      return e.target || "";
  }
}
