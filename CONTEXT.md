# redShift — full project context

This file is the memory dump for the project: idea, product rules, stack, folders, routes, content, payments, design, and what is left for later. Read it before changing anything on another machine.

---

## 1. What this project is

**redShift** is an independent beginner study website for a small set of AWS services.

- Tagline: **simplified and clean learning**
- Owner / builder: **EMTIAZ** (software engineer)
- Not Amazon Redshift the warehouse product. The brand name is a play on words; **Amazon Redshift is not a lesson**.
- Exact footer disclaimer (do not change the meaning):

  > redShift is an independent study tool. It is not affiliated with, endorsed by, or sponsored by Amazon Web Services.

- There is **no real AWS account** inside the app. Labs are teaching pictures / mock consoles, not live AWS.

---

## 2. The original idea

Build a clean beginner learning path for AWS, one service at a time:

1. **Learn** — a clear lesson with picture, steps, analogy, quiz, official links  
2. **Practice** — a lab for that service (or a task that only uses the services it needs)  
3. **Ask** — a tutor that answers from the lesson (later gated by Stripe test payment)

Dialects matter:

- **General** — overall idea of the service from current official AWS docs, plain language. Not centered on a data-engineer pipeline.
- **Data Engineer** — a separate lesson about how a data engineer uses that service. Different picture, steps, example, quizzes. Not a caption swap of General.

Rules that stay true for every service:

- Beginner only. Intermediate / Advanced exist in the UI but are disabled (“Later”).
- No dollar amounts in lessons.
- Do not copy AWS docs verbatim; link the official doc stored for that service.
- Official AWS Architecture Icons stay **unmodified** (`<img>`, never recolored / cropped / rotated / sketched, no `next/image` for those icons).
- Diagram labels stay short so text fits in the boxes.
- S3 is the pattern: General = any file, bucket, object, key. Data Engineer = bucket, key, and access path a pipeline uses.

Current live lessons: **IAM**, **S3**, **Glue** only. More services are planned gradually. The homepage orbit already shows a wider “horizon” of official icons so the hero is not locked to those three.

---

## 3. Tech stack (what is used)

| Layer | Choice |
| --- | --- |
| Framework | **Next.js 16.5.3** App Router (Turbopack in `next dev`) |
| UI | **React 19.3.1**, **React DOM 19.3.1** |
| Language | **TypeScript 5** |
| Styling | **Tailwind CSS 4.3.3** via `@tailwindcss/turbopack` + large custom CSS in `app/globals.css` |
| Fonts | **Virgil** (wordmark, titles, diagram labels) from `public/fonts/Virgil.woff2`; **Geist** / **Geist Mono** (body) via `next/font/google` |
| Payments | **stripe** npm package (`^23.3.0`) — Checkout Session, unlock cookie |
| AI (optional later) | **ai** SDK, `@ai-sdk/react`, `@ai-sdk/xai` — real tutor needs `XAI_API_KEY` |
| Package manager | npm (`package-lock.json` present) |

Important Next config (`next.config.ts`):

- `cacheComponents: true`
- `partialPrefetching: true`
- `devIndicators: false` (hides the bottom-left Next.js N / idle badge)
- Turbopack CSS rule for Tailwind

`AGENTS.md` reminds agents: this Next version may differ from training data; read `node_modules/next/dist/docs/` before changing conventions.

Cursor rule always applied: `.cursor/rules/lesson-dialects.mdc`.

---

## 4. How to run

```powershell
cd <project-folder>
npm install
npm run dev
```

Open `http://localhost:3000`.

Scripts in `package.json`:

- `npm run dev` — development
- `npm run build` — production build
- `npm run start` — production server
- `npm run lint` — ESLint

Windows PowerShell note used during build: do not chain with `&&`; use `;` and check `$LASTEXITCODE`. Prefer no `head` on Windows shells.

---

## 5. Environment variables

Files:

- `.env.example` — committed template (safe)
- `.env.local` — real local secrets (gitignored via `.env*` with `!.env.example`)

| Variable | Purpose |
| --- | --- |
| `STRIPE_SECRET_KEY` | Stripe **test** secret (`sk_test_...`). Required for Checkout. |
| `STRIPE_WEBHOOK_SECRET` | Optional for local; needed if using `stripe listen` + webhook route |
| `UNLOCK_SECRET` | HMAC secret for the tutor unlock cookie. Any long random string. |
| `NEXT_PUBLIC_APP_URL` | Base URL for Checkout success/cancel (local: `http://localhost:3000`) |
| `XAI_API_KEY` | Only for the **real** AI tutor API. Leave empty for the lesson-search demo chat. |
| `XAI_MODEL` | Default `grok-4.7` |

Never paste real keys into chat. Restart `npm run dev` after editing `.env.local`.

---

## 6. Product map (routes)

| URL | What it is |
| --- | --- |
| `/` | Dark homepage landing |
| `/learn/[service]` | Lesson for `iam` \| `s3` \| `glue` |
| `/lab` | Lab hub (one-service cards + task dropdown) |
| `/lab/iam`, `/lab/s3`, `/lab/glue` | Per-service lab |
| `/lab/project` | Multi-service task lab from the dropdown |
| `/tutor` | Ask / tutor (paywall UI + unlocked chat) |

API routes:

| URL | Method | Role |
| --- | --- | --- |
| `/api/checkout` | POST | Creates Stripe Checkout Session ($1 USD = 100 cents, product name `redShift tutor`). Success → `/tutor?session_id={CHECKOUT_SESSION_ID}` |
| `/api/unlock` | POST | Body `{ sessionId }`. Confirms paid session with Stripe; sets unlock cookie |
| `/api/stripe/webhook` | POST | `checkout.session.completed` → remember paid session / cookie helper |
| `/api/tutor` | POST | Real AI stream; requires unlock cookie **and** `XAI_API_KEY` |

Lab routes are one optional catch-all so switching IAM/S3/Glue does not compile a separate page each time:

- `app/lab/[[...slug]]/page.tsx` + `components/lab-router.tsx`
- Do **not** recreate `app/lab/page.tsx` beside the catch-all (route conflict).

---

## 7. Folder structure (what lives where)

```
proj_idea/
├── AGENTS.md                 # Next agent / upgrade reminders
├── CONTEXT.md                # This file
├── README.md                 # Default create-next-app readme (generic)
├── package.json
├── next.config.ts
├── tsconfig.json
├── .env.example
├── .env.local                # Local secrets (not in git)
├── .cursor/rules/
│   └── lesson-dialects.mdc   # Always-on lesson dialect rules
├── app/
│   ├── layout.tsx            # Root layout, fonts, theme boot script, header/footer
│   ├── page.tsx              # Homepage
│   ├── globals.css           # Design tokens + almost all styling
│   ├── favicon.ico / icon.png / apple-icon.png
│   ├── learn/[service]/page.tsx
│   ├── lab/[[...slug]]/page.tsx
│   ├── tutor/page.tsx
│   └── api/
│       ├── checkout/route.ts
│       ├── unlock/route.ts
│       ├── tutor/route.ts
│       └── stripe/webhook/route.ts
├── components/               # Client/UI pieces (see §8)
├── content/                  # Lessons, services, UI strings, policies, analogies
├── lib/                      # Prefs, Stripe, unlock, lab plan, tutor prompt
├── public/
│   ├── brand/redshift-logo.png
│   ├── fonts/Virgil.woff2
│   └── icons/                # Official AWS Architecture Icons (SVG)
└── scripts/make-icons.py     # Regenerates favicon/icon from brand logo
```

---

## 8. Components (what each does)

| File | Role |
| --- | --- |
| `site-header.tsx` | Dark full-bleed nav: logo, Learn / Practice / Ask, Theme only. Dialect/level are **not** in the navbar. |
| `site-footer.tsx` | Disclaimer footer |
| `home-surface.tsx` | Sets `body data-home` / `data-study` from pathname (under Suspense) |
| `prefs-provider.tsx` | Cookie-backed prefs via `useSyncExternalStore`; `updatePrefs` reads snapshot then patches (avoids wiping theme) |
| `lesson-view.tsx` | Full lesson UI; dialect + level controls on the lesson page |
| `pipeline.tsx` | Lesson diagram / picture clusters |
| `analogy-bridge.tsx` | Analogy illustration + official service icon |
| `quiz.tsx` | Quiz choices + correct/wrong feedback tones |
| `lab-home.tsx` | Lab hub cards + task dropdown |
| `lab-router.tsx` | Routes `/lab`, `/lab/:service`, `/lab/project` |
| `lab-view.tsx` | Single-service lab steps |
| `project-lab.tsx` | Multi-service project lab for a chosen task |
| `use-lab-state.ts` | sessionStorage keys per lab |
| `console-screens.tsx` | Cloudscape-like teaching console mocks (stay light even on dark study pages) |
| `tutor-chat.tsx` | Tutor panel: paywall → chat. **Currently** “Any question” opens chat without Stripe (demo). Chat answers by searching lesson chunks (no API key). Stripe wiring kept for later. |
| `guide.tsx` / `service-mark.tsx` | Small UI helpers / marks |

---

## 9. Content system

### Services (`content/types.ts`, `content/services.ts`)

`serviceIds = ["iam", "s3", "glue"]` — source of truth for lesson cards and learn routes.

Each service has: name, icon path, docUrl, videoUrl, card copy, whatItIs, whatItDoes, breakdown, example, lifecycle, bestPractice, costNote, quiz (EN + Banglish copy where typed as `Copy`).

Hardcoded official links:

| Service | Doc | Video |
| --- | --- | --- |
| IAM | https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html | https://www.youtube.com/watch?v=SXSqhTn2DuE |
| S3 | https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html | https://www.youtube.com/watch?v=e6w9LwZJFIA |
| Glue | https://docs.aws.amazon.com/glue/latest/dg/what-is-glue.html | https://www.youtube.com/watch?v=z0Owwd3u6Dw |

### Lessons (`content/lessons.ts`)

Per service × dialect (`general` | `data-engineer`): audience, what, use, picture, steps, breakdown, example, analogy, lifecycle, practice, cost, quiz.

UI shown language is forced toward **English** in the prefs display path (`shownPrefs`); Banglish strings still exist in content.

### Labs (`lib/lab-plan.ts`)

Explicit `labTasks` list (~30 tasks). Groups cover S3 store, IAM access, Glue prepare, and combined paths. **Future services do not auto-add lab tasks**; add entries to `labTasks` by hand.

sessionStorage keys (examples): `redshift-lab-iam`, `redshift-lab-s3`, `redshift-lab-glue`, `redshift-lab-project`, task id `redshift-lab-task`. Old key `redshift-lab` abandoned. Dialect does not change lab steps.

### Policies / analogies

- `content/policies.ts` — trust policy, data policy, Glue script teaching snippets for labs/tutor fact sheet  
- `content/analogies.ts` — analogy helpers  
- `lib/tutor-prompt.ts` — system prompt builder for the **real** AI tutor (fact sheet from lesson + policies)

### UI strings (`content/ui.ts`)

Nav labels: Learn / Practice / Ask. Homepage copy, section titles, “Any question”, “Later”, footer, etc.

---

## 10. Prefs, theme, surfaces

Cookie: `redshift_prefs` (JSON: dialect, language, service, theme).

Defaults: dialect `general`, language `en`, service `glue`, theme `light`.

Theme:

- Light tokens: paper `#efe6d2`, ink `#2a241c`, raised `#f7f1e4`
- Dark tokens: paper `#1c1712`, ink `#f3ead7`, raised `#2a231c`
- Service tones: IAM `#dd344c`, S3 `#7aa116`, Glue `#8c4fff`
- Study selected dialect/level pill: `#e10600` on white text

Homepage is **always dark** via `body[data-home="true"]` (boot script + `HomeSurface`). Do **not** use `:has(.home-landing)` — Next can keep a hidden previous route in the DOM and leak homepage dark styles onto other pages.

Study pages (`/learn`, `/lab`, `/tutor`) set `body[data-study="true"]`. Dark study background must use:

`html[data-theme="dark"] body[data-study="true"]`

because `data-theme` lives on `<html>`, not `<body>`.

`body` uses `suppressHydrationWarning` because the inline boot script sets `data-home` / `data-study` before React hydrates.

---

## 11. Homepage design (current)

- Dark landing (`#07080d` + red/purple radials)
- Brand logo: `public/brand/redshift-logo.png` (purple square mark + “Red” red / “Shift” white). Header img ~46px desktop / 40px mobile. Link `aria-label="redShift, home"`.
- Hero copy from `ui.home` (Virgil titles, Geist body)
- CTAs: Start learning → `#services`, Open the labs → `/lab`
- Hero **orbit**: dashed red ellipse + floating official icons for a **horizon** list (not the three lesson-only services): EC2, Lambda, VPC, RDS, DynamoDB, CloudFront, SQS, CloudWatch. Icons from `public/icons/*.svg` (official package). Cards float with `stage-float`; size tuned so the ring stays visible.
- Path cards: Learn / Practice / Ask
- Choose a service: mapped from `serviceIds` with official icons
- Favicon / apple icon generated from the purple brand mark (`app/favicon.ico`, `app/icon.png`, `app/apple-icon.png`)

Do **not** add Sign In, search, Track progress, Explore, “Powered by AWS”, dollar amounts, or fake services on the homepage.

---

## 12. Tutor / Stripe (current vs later)

### Current behavior (as left before laptop move)

- `/tutor` shows the paywall card with sample questions and an **Any question** button.
- Clicking **Any question** opens the chat **immediately** (payment treated as already done for UI demo). Stripe Checkout is **not** called from that button right now.
- Chat answers by matching the question against **existing lesson content** (what, steps, breakdown, example, analogy, lifecycle, practice, cost, quiz). No `XAI_API_KEY` required.
- If nothing in the lesson matches: “That question leaves this lesson.” + official guide link.
- Conversation remembers the last discussed service so follow-ups like “what is it’s lifecycle?” stay on S3 after an S3 question.

### Stripe flow already coded (wire button back later)

1. POST `/api/checkout` → Stripe Checkout URL  
2. Test card `4242 4242 4242 4242`  
3. Return `/tutor?session_id=...`  
4. POST `/api/unlock` with sessionId → cookie `redshift_tutor` (HMAC, ~12 hours)  
5. Real `/api/tutor` only works when unlocked (+ AI key)

Checkout amount in code: **100 cents USD** ($1). Do not invent a different price in UI copy unless the code changes.

Tomorrow / laptop plan (already written for EMTIAZ):

1. Fill `.env.local` with `sk_test_...` and `UNLOCK_SECRET`  
2. Restart `npm run dev`  
3. Wire **Any question** back to Checkout  
4. Test unlock → chat  

Publishable Stripe key is **not** required for this Checkout-on-server pattern.

---

## 13. Icons and brand assets

Official AWS Architecture Icons (unmodified SVG) under `public/icons/`:

- Lesson services: `iam.svg`, `s3.svg`, `glue.svg`
- Also present: `athena.svg`
- Homepage horizon: `ec2`, `lambda`, `vpc`, `rds`, `dynamodb`, `cloudfront`, `sqs`, `cloudwatch`

Brand: `public/brand/redshift-logo.png`  
Font: `public/fonts/Virgil.woff2`  
Leftover create-next-app SVGs may still sit in `public/` (`next.svg`, `vercel.svg`, etc.) — not part of the product UI.

---

## 14. Design / polish decisions that must not regress

- Homepage fonts match study pages: Virgil for titles, Geist for body  
- Nav: Learn / Practice / Ask only + Theme  
- Dialect + level only on learn pages  
- Console mocks stay light/white  
- No AWS smile drawn into new icons; brand images may show smile only if the supplied logo file includes it  
- Do not put stick-figure guide back on lab header  
- Prefetch of lab routes is a no-op in development (`createPrefetchURL` returns null); unifying lab catch-all fixed click delay  
- Do not commit unless asked  
- Do not edit plan files unless asked  

---

## 15. Moving the project to another laptop

Preferred: lighter zip (includes `.env.local`, excludes `node_modules` and `.next`):

```powershell
cd F:\proj_idea
$dest = "$env:USERPROFILE\Desktop\redshift-project.zip"
if (Test-Path $dest) { Remove-Item $dest }
Compress-Archive -Path (Get-ChildItem -Force | Where-Object { $_.Name -notin @('node_modules','.next') }) -DestinationPath $dest
```

On the laptop:

```powershell
Expand-Archive .\redshift-project.zip -DestinationPath .\proj_idea
cd .\proj_idea
npm install
npm run dev
```

There is currently **no git remote**. Git ignores `.env*`; a zip is how secrets travel with the folder.

---

## 16. What is intentionally unfinished / next

- Reconnect **Any question** → Stripe Checkout after keys are set  
- Optional: Stripe webhook via `stripe listen` + `STRIPE_WEBHOOK_SECRET`  
- Optional: real AI tutor with `XAI_API_KEY` (scripted lesson search works without it)  
- Add more lesson services over time (`serviceIds` + lessons + icons + optionally `labTasks`)  
- Intermediate / Advanced levels remain disabled  
- Banglish content exists; shown UI language is English-focused  
- Generic `README.md` from create-next-app is still the default scaffold text; this `CONTEXT.md` is the real project brief  

---

## 17. One-line summary

**redShift** is a Next.js beginner AWS study app (IAM / S3 / Glue) with Learn → Practice → Ask, dual dialects, official icons, dark branded homepage, mock labs, Stripe-ready tutor unlock, and a lesson-grounded demo chat that runs without an AI key until you plug keys in on the laptop.
