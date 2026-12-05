# Score Slip

Score Slip is the filing desk for Harbor Room at North Wharf. A teacher enters a subject, a correct count, and a total. The SCORE_PCT job files one line in the form `18 of 20, 90 percent.` A parent account stores one learner name as text and sees the slips that use that name. There is no camera and no child login.

The palette is a manila folder with a black stamp. A control on every public page, the desk, and the admin cabinet switches between light and dark.

Website: https://imrandev.bd

## Features

- **Subject, correct, total.** Those three fields are the score. The percent is computed, not typed.
- **SCORE_PCT.** The job files the line in the form correct of total, percent percent. Run it from the admin button or with npm run jobs.
- **One learner name.** The parent account stores a single name as text. Slips link by that text. No child account is created.
- **No camera.** Nothing on this desk captures a photo of a paper or a face.
- **Roles.** Admin, staff, and parent. Staff may enter scores. Staff cannot edit roles or delete users.
- **CSV.** Download the slip register, including the filed line, from the desk or the admin export.
- **Dark and light.** The folder switches between a lit manila sheet and a dark cabinet. The stamp stays readable.
- **Journal and audit.** Essays explain the desk. The audit log records sign-ins, slip edits, and job runs.

## Stack

- Next.js 15 App Router, TypeScript, Tailwind CSS, ESLint
- Prisma with SQLite at `prisma/dev.db`
- bcryptjs password hashes
- jose HS256 session tokens in an httpOnly cookie
- Middleware guards `/desk`, `/admin`, and `/api/slips`
- Roles: ADMIN, STAFF, and USER

This install does not use Redis, outbound email, a checkout, file upload, or a live model.

## Setup

```bash
cd apps/score-slip-agent
npm install
npx prisma db push
npm run db:seed
npm run dev
```

Open http://localhost:3000.

`npm run jobs` processes due SCORE_PCT jobs from the command line. The admin cabinet also has a **Run SCORE_PCT** button that enqueues the job and processes it.

## Accounts

| Role | Email | Password |
| --- | --- | --- |
| Admin | admin@scoreslip.test | Admin12345! |
| Staff | staff@scoreslip.test | Staff12345! |
| Parent | user@scoreslip.test | User12345! |

Ada Crowe is the desk lead. Eli Navarro is the room teacher and may enter scores. Mara Pell is the parent. Her account stores the learner name June Pell.

## Seed facts

- Subject Reading, 18 correct of 20, learner name June Pell
- Filed line: `18 of 20, 90 percent.`
- scoreEnabled is on
- Additional slips: Spelling and Maps for June Pell, and Listening for Theo Marsh, so the parent folder and the full cabinet are different lists

Staff server actions refuse role edits and user deletion even if a form is changed in the browser. Staff may still enter scores and run SCORE_PCT.

## SCORE_PCT

The job reads each slip, divides the correct count by the total, rounds to the nearest whole percent, and stores:

`<correct> of <total>, <percent> percent.`

When scoreEnabled is off, the job records a skip and leaves filed lines unchanged. Turn the flag on under Admin, Settings, then run the job again.

## Routes

The public site covers the home page, about, how it works, features, the slip, the line, the folder, pricing, FAQ, a blog with three essays, contact, privacy, terms, accessibility, disclaimer, and the stamp book. Sign in and registration are public.

The desk covers the home view, slip list, new slip, slip detail, edit, folder, calendar, guide, CSV export, notices, and profile. Parents do not get the new-slip form.

Admin covers the cabinet, slips, filings, charts, accounts, roles, permissions, jobs, settings, audit, blog, messages, quotes, pricing, stamps, notices, and CSV. Error pages are `error.tsx`, `global-error.tsx`, `/forbidden`, and `/server-error`.

## Contact
Imran Ahmed
Email: me@imrandev.bd
GitHub: https://github.com/imranbru99
