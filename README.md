# NoteQuest CRM

Admin dashboard for NoteQuest (Next.js 16). Reads everything from the Express API in `../notequest-backend`.

```bash
cp .env.example .env.local   # API_URL, NEXT_PUBLIC_SITE_URL
npm install
npm run dev                  # http://localhost:3001
```

Log in with an admin account (create one with `npm run create-admin` in the backend).

| Page | What you get |
|---|---|
| Overview | KPIs with week-over-week change (users, active learners, lessons completed, page views, notes…); 14-day charts; most-read lessons and articles; learner interests; newest users; recent interactions |
| Courses | create and edit subjects; add, edit, reorder, publish or hide lessons (sections, code, key takeaways); views, completions and notes per lesson |
| Users | search, filter by role, sort by activity; per-user profile with interests, streak, course progress, path progress, notes, articles read, full activity timeline; make/remove admin; delete |
| Activity | every interaction, filter by type, user, or anonymous visitors |
| Articles | create, edit, publish/unpublish, feature, upload cover images, delete; reads and notes per article |
| Notes | all learner notes, searchable by title, content or author |
| Study paths | learners, completions and a step-by-step funnel for each path |
