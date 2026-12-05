# Week 3: Map It & Give It a Face

## 1. The Through-Line: Content Map & CTAs
* **One-Line Claim:**  
  > *"I build and deploy full-stack, AI-assisted web applications backed by live production proof—not just static mockups."*
* **Goal of Every Page:** Guide visitors from seeing my live shipped work to inspecting the source code or contacting me for software engineering/AI internships.

| Page | Section | Proof / Content | Call-to-Action (CTA) |
| :--- | :--- | :--- | :--- |
| **Home (`/`)** | Hero & Featured Work | One-line claim, clean visual frame, and top 2 featured projects (`capstone-web` & `my-portfolio`) with live status badges. | **View Featured Work** / **Get in Touch** |
| **Projects (`/projects`)** | Case Study Cards | Live Vercel previews, GitHub repositories, architecture notes, and real `/health` endpoint verification for `capstone-web`. | **Open Live Demo** / **Inspect GitHub Code** |
| **About (`/about`)** | Engineering Approach | How I use AI workflows with human judgment, verification loops, and clean deployment pipelines. | **Download Resume** / **See My Builds** |
| **Contact (`/contact`)** | Direct Links | Email, GitHub (`github.com/khalidDM2`), LinkedIn, and a simple direct message prompt. | **Send Message** / **Connect on GitHub** |

* **Proof Still to Gather:**  
  * Final full-stack feature walkthrough screenshots for `capstone-web` (Dashboard & Tasks views).
  * Short 30-second screen recording demonstrating live deployment updates from GitHub to Vercel.

---

## 2. Decide Once: Identity Kit
* **Typography (2 Fonts Max):**
  * **Headings:** *Plus Jakarta Sans* (Bold/Semi-Bold — crisp, modern geometric clarity).
  * **Body & UI:** *Inter* (Regular/Medium — high legibility across screen sizes), paired with *JetBrains Mono* strictly for technical tags and endpoints.
* **Color Palette (4 Colors — High Contrast Verified):**
  * **Background:** `#F8FAFC` (Soft Off-White — clean canvas that never competes with project screenshots)
  * **Card Surface & Borders:** `#FFFFFF` surface with `#E2E8F0` border
  * **Primary Text:** `#0F172A` (Deep Slate — >15:1 contrast ratio on `#F8FAFC`)
  * **Single Accent Color:** `#2563EB` (Royal Blue — used strictly for primary buttons, active nav links, and live status indicators)
* **Logo / Mark:** Clean typographic wordmark (**`Khalid.dev`**) set in *Plus Jakarta Sans* Semi-Bold with a small `#2563EB` accent dot.
* **Two-Line Style Note:**  
  > *"Use generous whitespace, subtle `1px` borders, and consistent `12px` rounded corners so every card acts as a quiet picture frame around the work. Reserve `#2563EB` strictly for clickable actions and active states so the eye goes straight to project screenshots."*

---

## 3. Kill Your Darlings: Image Curation & Judgment Log
* **Image Needs List:**
  1. **Slot 1 (Hero / Profile):** Clean, well-lit headshot or minimal geometric abstract banner.
  2. **Slot 2 (`capstone-web` Card):** Real screenshot of the live deployed Next.js dashboard and `/health` endpoint (`200 OK`, `Environment: production`).
  3. **Slot 3 (`capstone-project` / `my-portfolio` Card):** Real screenshot of the live repository structure and UI layout.
* **Judgment Decisions (Kept vs. Rejected):**
  * **Kept (Real Screenshots):** Cropped `16:9` browser captures of my live Vercel deployments (`capstone-web-omega.vercel.app`). Real screenshots provide undeniable proof of working software, live routing, and production health checks—no generated graphic can replace real evidence.
  * **Rejected (AI-Generated Images):** Generated 4 AI hero illustrations (futuristic coding setups and glowing 3D neural networks) and **rejected all 4**. They looked generic, introduced neon colors that clashed with my `#F8FAFC` / `#2563EB` palette, and distracted from the actual software builds.