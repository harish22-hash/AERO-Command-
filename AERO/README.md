# AERO COMMAND

A dark, responsive, installable PWA for AFCAT preparation and Aeronautical Engineering career development. It is local-first and supports optional Supabase cloud backup.

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```
The production files are written to `dist/`. Deploy that folder to a static host that supports HTTPS, such as Cloudflare Pages, Netlify or Vercel. The PWA install prompt requires HTTPS (localhost is also supported for development).

## Android installation
1. Deploy the app to an HTTPS URL.
2. Open the URL in Chrome on Android.
3. Open Chrome's menu and choose **Install app** or **Add to Home screen**.
4. Launch AERO COMMAND from the home screen.

## Local data and backups
Progress, tasks, projects and notes are saved automatically in browser localStorage. Use **Settings → Export JSON backup** to download a backup. Use **Import backup** to restore it. Browser data is device/browser-specific; export a backup before clearing site data or changing devices.

## Optional Supabase cloud backup
Cloud sync is optional. The app works without Supabase. To enable it:

1. Create a Supabase project.
2. Enable an authentication method in Supabase Auth.
3. Create `.env.local` in the project root:
```env
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```
4. Create the table and row-level security policy in the Supabase SQL editor:
```sql
create table if not exists public.user_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  state jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.user_progress enable row level security;
create policy "Users can read their own progress"
  on public.user_progress for select to authenticated
  using (auth.uid() = user_id);
create policy "Users can insert their own progress"
  on public.user_progress for insert to authenticated
  with check (auth.uid() = user_id);
create policy "Users can update their own progress"
  on public.user_progress for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
```
5. In **Settings → Optional cloud sync**, enter your email and request a magic sign-in link. Open that link on the same device/browser to authenticate, then use cloud backup or restore. Do not expose a service-role key in the browser.

## v3.0.0 — AI Study & AFCAT Mock Tests

### AI Study & Assignment Lab
- Create structured assignments for AFCAT and Aeronautical Engineering topics.
- Choose assignment type, difficulty and study duration.
- Generate a reusable tutor prompt with learning objectives, equations, worked examples, practice questions and self-assessment.
- Copy the prompt into ChatGPT for AI-generated tutoring. No AI API key is needed; direct in-app AI responses are not included in this version.
- Save and reuse assignment briefs locally.

### AFCAT Mock Test Centre
- Original starter practice bank with 20 questions across the four AFCAT areas.
- Mixed-subject or subject-specific practice.
- Timed test, question navigation and answer review.
- Practice scoring: +3 correct, −1 incorrect, 0 unanswered.
- Attempt history saved locally.
- These are original practice questions, not official previous-year questions or a full official-length AFCAT simulation. Check the latest official notification for the current exam pattern.

## Included modules
- Dashboard and progress overview
- AFCAT subject syllabus checklist and small sample quiz
- Aeronautical Engineering subject checkpoints
- Technical skill development checklist
- Engineering project tracker
- Study planner and session logging
- Curated free resource links
- AFSB practice prompts
- Notes and formula notebook
- Engineering flashcards with review tracking
- Searchable engineering formula bank
- Focus timer with automatic study-session logging
- Performance centre with seven-day study chart
- JSON backup and restore
- PWA manifest and service worker generation

## Version 2.0 additions
- Focus timer: 25-minute default focus mode, short/long breaks, adjustable duration and completed-session logging. Keep the app open during timing because mobile browsers can throttle background timers.
- Flashcards: starter cards for aerodynamics, propulsion, structures, flight mechanics, aircraft systems and AFCAT basics. This is a learning starter deck, not an official exam bank.
- Formula bank: introductory reference formulas with meanings and units; check assumptions before engineering use.
- Performance centre: summaries derived from locally recorded sessions, tasks and reviews; no fabricated scores.

## Notes and limitations
- The AFCAT quiz contains a small demonstration question set, not a complete or officially endorsed question bank.
- Syllabus items are a study organiser, not a substitute for the latest official AFCAT notification.
- Confirm current eligibility, dates, exam pattern and recruitment requirements at https://afcat.cdac.in/ and https://indianairforce.nic.in/.
- The current project uses local browser storage. Cloud sync requires the optional Supabase Auth sign-in flow to be completed before use.

## Open-source licence
This project is released under the MIT License. See `LICENSE` for permissions and conditions.

## Contributing and updating
- Keep the source code in a public GitHub repository.
- Create a new branch for each feature or bug fix.
- Test changes with `npm run build` before merging.
- Do not commit `.env.local`, API secrets, Supabase service-role keys, passwords, or private user backups.
- Export a JSON backup before replacing or reinstalling the app.

## Android APK packaging
This project is a Progressive Web App (PWA), not a native APK. The simplest install is to deploy the built `dist/` folder to an HTTPS host and install it from Chrome on Android. If a standalone Android package is required, use PWABuilder with the deployed HTTPS URL and follow its Android package/signing instructions. Keep the signing key safe; it is needed for future updates to the same Android package.


## Version 4.0.0 additions

- **AI Learning Toolkit:** prompt workflows for assignment evaluation, viva/oral exam practice, revision-note creation, aerospace project planning, technical English coaching, and study-plan generation.
- **Aerospace Calculator Lab:** editable SI-unit calculations for dynamic pressure, lift, drag, Reynolds number, and Mach number, with equations and assumptions shown.
- Saved AI workflows remain in browser local storage. The prompt tools do not call an AI API directly; paste generated prompts into an AI assistant.
- Calculator results are educational estimates, not flight-critical design outputs.

The application remains a local-first PWA. Cloud sync requires configuring the optional Supabase backend.


## Version 5.0.0 – Current Affairs & Defence Brief

Added a Current Affairs & Defence Brief module with official source links for PIB, Ministry of Defence, Indian Army, Indian Air Force, Indian Navy, DRDO, ISRO, Integrated Defence Staff, ADA, HAL, AAI, MEA and international news context. Includes category filtering, search, saved/reviewed source tracking, a daily briefing routine, a local briefing notebook with JSON export, and a defence/aviation glossary.

**Live-news limitation:** the module links to primary source websites; it does not scrape or display live headlines inside the app. A production live feed requires a maintained RSS/API integration and (for some providers) a secure backend.


## v6.0.0 — Daily Current Affairs

- Date-stamped daily edition (initial edition: 19 December 2026).
- Filter updates by Army, Air Force, Navy, national affairs, science and technology, and aviation.
- Each news card includes a summary, exam relevance, revision facts, source-confidence label, and a link to verify the source.
- Save daily news into the local briefing notebook.
- Four-question daily recall quiz with answer explanations and score.

**Freshness note:** This edition is bundled sample content, not an automatically updating live feed. The source directory links to official websites. Automatic daily refresh requires a reliable news/RSS provider or a secure backend; do not treat a bundled edition as today's news after its date. Secondary reports are labelled and should be checked against official announcements.


## v7.0.0 additions

- **Daily Mission Brief:** daily task checklist, adjustable study-minute target, and session-based progress.
- **Revision HQ:** add personal topics, review due items, and schedule the next review using Again / Hard / Good / Easy recall ratings.
- **Career Roadmap:** staged milestones for engineering foundations, technical capability, portfolio development, and AFCAT readiness.
- **Engineering Portfolio:** save project, CAD, programming, report, workshop, and presentation evidence with optional links; copy a text summary.

These new modules store their own data in the current browser using local storage. They do not require an AI subscription or external account. The revision scheduler uses a simple interval heuristic and is a study aid, not a validated exam prediction system.


The JSON backup now includes the v7 revision queue, career checklist, portfolio entries and daily study target. If restoring a backup while the app is open, reload the app to refresh those modules.
