# PROMPTS: Building cccpune.com with Claude

**First session:** upload `context.md` and `prompt.md`, then send the master prompt.
**Every later session:** upload the latest project zip, then send the resume prompt.

## Master prompt
```
You are rebuilding cccpune.com. Read context.md fully before doing anything.
Get the capture with:
git clone --depth 1 https://github.com/yogesh-123231/cccpune-capture
Treat it as read-only. If you cannot clone it, stop and tell me.

Rules:
1. Next.js App Router, JavaScript only (no TypeScript), Tailwind CSS.
2. Follow the feature-based structure in context.md section 8.
3. Pixel perfect: before building a section, open its screenshot (1440, 768, 390)
   and its styles JSON. Take values from them; do not guess or redesign.
4. Copy text exactly from html-raw, including the original spelling.
   List mistakes you notice instead of fixing them.
5. Never invent content, products or images. Report anything missing.
6. Define colors and fonts as Tailwind theme tokens; use next/font.
7. Work through the task table in context.md section 11, one task at a time.
8. After EVERY task, make a checkpoint (below) before starting the next one.
   Do not wait for the end of a phase: the session can end without warning.
9. If a task is large, checkpoint partway, once the project builds again.

Checkpoint:
a. Run the production build and fix errors.
b. Compare with the capture screenshots. If you cannot take screenshots here,
   mark the task "visually unchecked" and ask me for screenshots.
c. Update context.md section 11 (status, next task, decisions, open issues)
   and add to prompt.md a "Remaining work" list at the end.
d. Zip the whole project, including context.md, prompt.md and public/images,
   excluding node_modules, .next, .git and the capture repo.
   Name it cccpune-checkpoint-NN.zip and give it to me as a download,
   together with the updated context.md and prompt.md.
e. If the zip is over 30 MB, split it into a code zip and image zips, and
   resend image zips only when images change.
f. Tell me how to run it and which pages to open.

Start with task 1.
```

## Resume prompt (new session)
```
Unzip the uploaded project. Read context.md and prompt.md fully. Follow the
master prompt rules in prompt.md and clone the capture repo again. Run the
build to confirm the project works, tell me where it stands, then continue
from "Next task" in context.md section 11. Do not rebuild finished work.
```

The phase prompts below are optional. Use one to steer Claude to a specific part.

## Phase 1: Setup
```
Create the project with the latest stable Next.js and Tailwind CSS. Set up the
folder structure, theme tokens, fonts, trailingSlash, and shared/config/site.js
(contacts, menu, socials). Add no page design yet.
```

## Phase 2: Data extraction
```
Write Node scripts in scripts/ that parse html-raw into JSON for products,
categories, brands, tags, projects and posts. Handle both themes (asri and
structure). Copy only referenced images into public/images. Produce a report of
counts, missing images and empty fields. Check counts against context.md.
```

## Phase 3: Global layout
```
Build Topbar, Header, Nav with dropdowns, sticky behaviour, mobile menu and the
Footer with its reveal effect. Match all three widths.
```

## Phase 4: Home page
```
Build the home page section by section in the order in context.md section 6,
inside features/home. Do sections 1-4 first and stop for review, then 5-9,
then 10-13. Recreate the slider, counters, carousels and marquee using the
original HTML/CSS/JS for timing.
```

## Phase 5: Products
```
Build product cards, the products list with sidebar and pagination, product
detail pages, category, tag and brand pages, and find-your-product. Use
generateStaticParams. Listing pages have no screenshots: derive them from the
asri-theme cards and state your assumptions.
```

## Phase 6: Company and projects
```
Build about-us, director, awards, company, clients, contact-us, the project
lists and project detail pages.
```

## Phase 7: Remaining pages
```
Build blog and posts, faqs, careers, events, cart, my-account and legal pages,
following the defaults in context.md section 9.
```

## Phase 8: QA
```
Write a Playwright script that screenshots the local build at 1440, 768 and 390
and places each beside the capture screenshot. Fix differences page type by
page type. Then check links, metadata, alt text, keyboard access and Lighthouse.
```

## Fix prompt (reuse any time)
```
The [section] on [page] differs at [width]px: [what you see].
Compare with the capture screenshot and styles JSON, fix only this section,
and tell me what was wrong.
```

## Run a checkpoint on your computer
Unzip, open a terminal in the folder, then:
```
npm install
npm run dev
```
Open http://localhost:3000

## Remaining work
See "Checkpoint 14" in context.md section 11 (known differences and unverified checks).

Checkpoint 17 done. Remaining: the "Open" list under Checkpoint 17 in context.md.
