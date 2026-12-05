# Identity Kit & Week 3 Plan — Khalid.dev

## 1. Typography (2 Free Google Fonts)
* **Heading Font:** Plus Jakarta Sans (Semi-Bold 600, Bold 700)
* **Body Font:** Inter (Regular 400, Medium 500)

## 2. Color Palette (4 Colors)
| Role | Color Name | Hex Code | Usage |
| :--- | :--- | :--- | :--- |
| **Background** | Soft Off-White | `#F8FAFC` | Main page canvas |
| **Main / Surface** | Pure White | `#FFFFFF` | Project cards & containers (`#E2E8F0` 1px border) |
| **Near-Black Text** | Deep Slate | `#0F172A` | Headings & primary body copy |
| **Single Accent** | Royal Blue | `#2563EB` | Primary buttons, active links & live status badges |

## 3. Logo & Favicon
* **Wordmark:** **Khalid.**`dev` (set in *Plus Jakarta Sans* Bold, `#0F172A` with a `#2563EB` accent dot)
* **Favicon File:** `public/favicon.svg` (64×64 rounded `#0F172A` badge with a crisp `#F8FAFC` `K` monogram and `#2563EB` dot)

## 4. Two-Line Style Note
> Fonts: Plus Jakarta Sans (headings) and Inter (body); Palette: `#F8FAFC` background, `#FFFFFF` surface, `#0F172A` text, `#2563EB` accent.
> Mood: A quiet, editorial studio frame with generous whitespace and subtle borders so live software screenshots remain the loudest element on the page.

---

## 5. Content Map & Image Curation
* **One-Line Claim:** *"I build and deploy full-stack, AI-assisted web applications backed by live production proof—not just static mockups."*
* **Kept Visuals (Real Proof):**
  1. **Personal Headshot (`public/profile.jpg`):** Real photo of me for the About/Hero section to build human trust.
  2. **Project Screenshots:** Live browser captures of `capstone-web-omega.vercel.app` and its `/health` endpoint.
* **Rejected Visuals:** Rejected all AI-generated hero graphics because they looked generic and distracted from my actual code and deployments.

| Page | Section | Proof / Content | Call-to-Action (CTA) |
| :--- | :--- | :--- | :--- |
| **Home (`/`)** | Hero & Featured Work | One-line claim, personal headshot, and top featured builds (`capstone-web` & `my-portfolio`). | **View Featured Work** / **Get in Touch** |
| **Projects (`/projects`)** | Case Study Cards | Live Vercel links, GitHub repositories, and `/health` endpoint verification. | **Open Live Demo** / **Inspect GitHub Code** |
| **About (`/about`)** | Engineering Approach | How I pair AI tools with verification loops and clean deployments. | **See My Builds** |
| **Contact (`/contact`)** | Direct Links | Email, GitHub (`github.com/khalidDM2`), and LinkedIn. | **Send Message** |
## The Through-Line (`the-through-line`)

### 1. One-Line Claim
> **"I build and ship full-stack, AI-assisted web applications backed by live production proof—not just static mockups."**

*(Why this one wins: Out of 10 variations, this single sentence directly contrasts real, working deployments against empty AI prototypes and immediately tells a hiring manager what I prove.)*

---

### 2. Portfolio Content Map (Strongest Work Leads)
* **Primary Week 1 Goal (North-Star Action):** Get a recruiter, hiring manager, or client to review my shipped code and click **Get in Touch** to schedule an interview or project call.

| Page | Ordered Sections | Which Case / Proof Sits Here | Named Call-to-Action (CTA) |
| :--- | :--- | :--- | :--- |
| **1. Home (`/`)** | 1. Hero (One-line claim + `profile.jpg`)<br>2. Featured Work Spotlight (Lead Case)<br>3. Secondary Build Preview<br>4. Direct Contact Strip | **Lead Case (`capstone-web`):** Full-stack Next.js app with `/health` verification & live screenshot (`live-site.png`).<br>**Secondary (`my-portfolio`):** Clean studio portfolio site. | **Explore Featured Build** → `/projects`<br>**Get in Touch** → `/contact` |
| **2. Projects (`/projects`)** | 1. Lead Case Study (`capstone-web`)<br>2. Secondary Case Study (`my-portfolio`)<br>3. FlyRank AI Fluency Internship Log | **1st (Strongest):** `capstone-web` (Problem → Build → Live `/health` & UI proof → GitHub code).<br>**2nd:** `my-portfolio` (Identity Kit & responsive build).<br>**3rd:** Weekly shipped milestones (`WEEK-01` to `WEEK-03`). | **Inspect GitHub Code** (External Repo)<br>**Discuss a Similar Build** → `/contact` |
| **3. About (`/about`)** | 1. Who I Am (`profile.jpg` + background)<br>2. How I Build (AI + Verification Loop)<br>3. Core Stack & Standards | Proof of engineering discipline: pairing AI speed with `npm run build`, `/health` checks, and visual curation (`AGENTS.md`). | **See Proof in My Projects** → `/projects`<br>**Work With Me** → `/contact` |
| **4. Contact (`/contact`)** | 1. Clear Invitation ("Let's build something real")<br>2. Direct Links (Email, GitHub, LinkedIn)<br>3. Quick Message Form | Direct verification links (`github.com/khalidDM2`) so visitors can act immediately without friction. | **Send Message / Book a Call** *(Final Week 1 Conversion)* |

---

### 3. Still Need to Gather (Honest Pre-Build Checklist)
* [ ] **Public Production URL for `capstone-web`:** Re-verify or redeploy `capstone-web-omega.vercel.app` so the live public link opens reliably (currently captured locally on port `3000` in `public/screenshots/live-site.png`).
* [ ] **`/health` Endpoint Screenshot:** Capture a clean cropped screenshot of the `/health` route response (`health-check.png`) to pair with `live-site.png` on the lead case study.
* [ ] **Wire `profile.jpg` & `favicon.svg` Into Next.js Code:** Connect both files inside `src/app/layout.tsx` and the Home/About components during the Week 4 build.
* [ ] **Ongoing Internship Capstone Features (Weeks 4–8):** Complete the Dashboard, Tasks, and Settings modules (currently scaffolded in navigation) and record before/after performance or test metrics as they ship.
* [ ] **LinkedIn & Direct Email Verification:** Confirm public LinkedIn URL and primary contact email are active for the `/contact` page.