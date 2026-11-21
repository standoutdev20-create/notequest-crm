"use server";

import { cookies } from "next/headers";
import { redirect, unstable_rethrow } from "next/navigation";
import { revalidatePath } from "next/cache";
import { api, API_URL, TOKEN_COOKIE } from "@/lib/api";

/* ---------------- Auth ---------------- */

export async function login(_prev, formData) {
  const email = String(formData.get("email") || "");
  const password = String(formData.get("password") || "");

  const res = await fetch(`${API_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, adminOnly: true }),
    cache: "no-store",
  }).catch(() => null);

  if (!res) return { error: "Cannot reach the API. Is notequest-backend running?", email };
  const data = await res.json().catch(() => ({}));
  if (!res.ok) return { error: data.error || "Login failed.", email };

  (await cookies()).set(TOKEN_COOKIE, data.token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  redirect("/");
}

export async function logout() {
  (await cookies()).delete(TOKEN_COOKIE);
  redirect("/login");
}

/* ---------------- Users ---------------- */

export async function setRole(formData) {
  const id = String(formData.get("id"));
  try {
    await api(`/admin/users/${id}`, { method: "PATCH", body: { role: formData.get("role") } });
  } catch (err) {
    unstable_rethrow(err);
    redirect(`/users/${id}?error=${encodeURIComponent(err.message)}`);
  }
  revalidatePath(`/users/${id}`);
}

export async function deleteUser(formData) {
  const id = String(formData.get("id"));
  try {
    await api(`/admin/users/${id}`, { method: "DELETE" });
  } catch (err) {
    unstable_rethrow(err);
    redirect(`/users/${id}?error=${encodeURIComponent(err.message)}`);
  }
  redirect("/users");
}

/* ---------------- Articles ---------------- */

async function uploadImage(file) {
  const fd = new FormData();
  fd.append("image", file, file.name);
  const { url } = await api("/admin/uploads", { method: "POST", body: fd, raw: true });
  return url;
}

export async function savePost(_prev, formData) {
  const id = String(formData.get("id") || "");
  let content;
  try {
    content = JSON.parse(String(formData.get("content") || "[]"));
  } catch {
    return { error: "Could not read the article sections." };
  }

  try {
    let image = String(formData.get("image") || "");
    const file = formData.get("imageFile");
    if (file && typeof file === "object" && file.size > 0) image = await uploadImage(file);

    const body = {
      title: formData.get("title"),
      slug: formData.get("slug"),
      excerpt: formData.get("excerpt"),
      category: formData.get("category"),
      author: formData.get("author"),
      image,
      featured: formData.get("featured") === "on",
      status: formData.get("status"),
      content,
    };

    const { post } = await api(id ? `/admin/posts/${id}` : "/admin/posts", {
      method: id ? "PUT" : "POST",
      body,
    });

    revalidatePath("/articles");
    if (!id) redirect(`/articles/${post.id}?created=1`);
    return { ok: true, savedAt: Date.now(), image: post.image, slug: post.slug, status: post.status };
  } catch (err) {
    unstable_rethrow(err);
    return { error: err.message };
  }
}

export async function deletePost(formData) {
  await api(`/admin/posts/${formData.get("id")}`, { method: "DELETE" });
  revalidatePath("/articles");
  redirect("/articles");
}

/* ---------------- Notes ---------------- */

export async function deleteNote(formData) {
  await api(`/admin/notes/${formData.get("id")}`, { method: "DELETE" });
  const back = String(formData.get("back") || "/notes");
  redirect(back.startsWith("/") && !back.startsWith("//") ? back : "/notes");
}

/* ---------------- Courses (subjects & lessons) ---------------- */

const lines = (v) => String(v || "").split("\n").map((x) => x.trim()).filter(Boolean);

export async function saveSubject(_prev, formData) {
  const slug = String(formData.get("existingSlug") || "");
  try {
    let image = String(formData.get("image") || "");
    const file = formData.get("imageFile");
    if (file && typeof file === "object" && file.size > 0) image = await uploadImage(file);

    const body = {
      title: formData.get("title"),
      slug: formData.get("slug"),
      description: formData.get("description"),
      overview: formData.get("overview"),
      level: formData.get("level"),
      duration: formData.get("duration"),
      color: formData.get("color"),
      order: formData.get("order"),
      status: formData.get("status"),
      image,
      whatYouLearn: lines(formData.get("whatYouLearn")),
      skills: lines(formData.get("skills")),
      careerPaths: lines(formData.get("careerPaths")),
    };
    const { subject } = await api(slug ? `/admin/subjects/${slug}` : "/admin/subjects", { method: slug ? "PUT" : "POST", body });
    revalidatePath("/courses");
    if (!slug) redirect(`/courses/${subject.slug}`);
    revalidatePath(`/courses/${slug}`);
    return { ok: true, savedAt: Date.now(), image: subject.image };
  } catch (err) {
    unstable_rethrow(err);
    return { error: err.message };
  }
}

export async function deleteSubject(formData) {
  await api(`/admin/subjects/${formData.get("slug")}`, { method: "DELETE" });
  revalidatePath("/courses");
  redirect("/courses");
}

export async function saveLesson(_prev, formData) {
  const id = String(formData.get("id") || "");
  const subject = String(formData.get("subject") || "");
  let sections;
  try {
    sections = JSON.parse(String(formData.get("sections") || "[]"));
  } catch {
    return { error: "Could not read the lesson sections." };
  }
  try {
    const body = {
      subject,
      title: formData.get("title"),
      slug: formData.get("slug"),
      summary: formData.get("summary"),
      module: formData.get("module"),
      duration: formData.get("duration"),
      status: formData.get("status"),
      keyPoints: lines(formData.get("keyPoints")),
      sections,
    };
    const { lesson } = await api(id ? `/admin/lessons/${id}` : "/admin/lessons", { method: id ? "PUT" : "POST", body });
    revalidatePath(`/courses/${subject}`);
    if (!id) redirect(`/courses/${subject}/lessons/${lesson.id}?created=1`);
    return { ok: true, savedAt: Date.now(), slug: lesson.slug, status: lesson.status };
  } catch (err) {
    unstable_rethrow(err);
    return { error: err.message };
  }
}

export async function moveLesson(formData) {
  await api(`/admin/lessons/${formData.get("id")}/move`, { method: "POST", body: { direction: formData.get("direction") } });
  revalidatePath(`/courses/${formData.get("subject")}`);
}

export async function deleteLesson(formData) {
  const subject = String(formData.get("subject"));
  await api(`/admin/lessons/${formData.get("id")}`, { method: "DELETE" });
  revalidatePath(`/courses/${subject}`);
  redirect(`/courses/${subject}`);
}
