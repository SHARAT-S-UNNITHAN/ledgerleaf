<div align="center">
  <img src="docs/banner.png" alt="Ledgerleaf — Wealth, with clarity. A calm, fictional wealth-studio website template built with plain HTML, CSS and JavaScript." width="100%">
</div>

<h1 align="center">Ledgerleaf<span>.</span></h1>

<p align="center"><em><strong>Wealth, with clarity.</strong></em><br>
A calm, fictional wealth-studio website template — an original, fully responsive multi-page site built with plain HTML, CSS and vanilla JavaScript.</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/ZERO-DEPENDENCIES-0c1d18?style=for-the-badge" alt="Zero dependencies">
  <img src="https://img.shields.io/badge/GitHub%20Pages-READY-1e5c44?style=for-the-badge&logo=githubpages&logoColor=white" alt="GitHub Pages ready">
  <img src="https://img.shields.io/badge/RESPONSIVE-320px%20to%204K-2e8b68?style=for-the-badge" alt="Responsive">
  <img src="https://img.shields.io/badge/ACCESSIBLE-ARIA%20%2B%20KEYBOARD-1e5c44?style=for-the-badge" alt="Accessible">
  <img src="https://img.shields.io/badge/FICTIONAL-DEMO%20TEMPLATE-0c1d18?style=for-the-badge" alt="Fictional demo template">
</p>

<p align="center">
  <a href="https://sharat-s-unnithan.github.io/ledgerleaf/"><img src="https://img.shields.io/badge/%E2%96%B6%20LIVE%20DEMO-sharat--s--unnithan.github.io%2Fledgerleaf-c9f27a?style=for-the-badge&labelColor=0c1d18" alt="Live demo"></a>
  <a href="https://github.com/SHARAT-S-UNNITHAN/ledgerleaf"><img src="https://img.shields.io/badge/GITHUB-SHARAT--S--UNNITHAN%2Fledgerleaf-0c1d18?style=for-the-badge&logo=github&logoColor=white" alt="GitHub repository"></a>
</p>

> [!NOTE]
> **Ledgerleaf is a made-up brand.** Every client persona, partner company, statistic, registration-style number, email address and phone number on the website is invented for demonstration. Nothing on the site is financial, tax or legal advice. The site was designed and built by **[Sharat S Unnithan](#contact)** — see the [demo notice](#demo-notice-and-disclaimer) for the full list of fictional details.

---

## Table of contents

- [A quick look](#a-quick-look)
- [Why this template feels different](#why-this-template-feels-different)
- [Design system](#design-system)
  - [Colour palette](#colour-palette)
  - [Typography](#typography)
  - [Shape, spacing and motion](#shape-spacing-and-motion)
- [Pages](#pages)
- [Interactions and motion](#interactions-and-motion)
- [The calculators](#the-calculators)
- [Project structure](#project-structure)
- [Quick start](#quick-start)
- [Deploy to GitHub Pages](#deploy-to-github-pages)
- [Make it yours](#make-it-yours)
- [Accessibility, performance and SEO](#accessibility-performance-and-seo)
- [Demo notice and disclaimer](#demo-notice-and-disclaimer)
- [License and reuse](#license-and-reuse)
- [Contact](#contact)

---

## A quick look

The heart of the home page is not a photo slider — it is a **live "Wealth projection" card**. Pick *Grow*, *Protect* or *Retire* and the figure, caption, bar chart and mini-stats all recalculate from the real SIP formula, right in the browser.

<div align="center">
  <img src="docs/hero-modes.gif" alt="Animated preview: the hero wealth-projection card switching between Grow, Protect and Retire modes" width="431" height="388">
  <br>
  <sub><em>Grow → Protect → Retire. No images, no libraries — the chart is DOM and CSS, the numbers are JavaScript.</em></sub>
</div>

Three working calculators live behind pill tabs, every step of "How we work" expands like a conversation, and the whole thing weighs less than a single stock photo.

<div align="center">
  <img src="docs/calculators.gif" alt="Animated preview: SIP, Lumpsum and Retirement calculators with sliders updating the results live" width="640">
  <br>
  <sub><em>SIP → Lumpsum → Retirement: drag a slider, watch the corpus move.</em></sub>
</div>

---

## Why this template feels different

| | |
| --- | --- |
| **🌿 A real point of view** | Dark evergreen ink, warm cream paper, lime and gold accents, a display serif with opinions (*Fraunces*) and a quiet sans (*Manrope*). It looks like a calm Sunday-morning money column, not a bank brochure. |
| **📊 The hero does something** | The wealth-projection card is a working mini-app with three scenarios, animated bars, floating chips and an "Emergency fund · 6 months covered" badge that make the promise tangible in the first second. |
| **🧩 A bento, not a wall of boxes** | Services are arranged in a 6-column bento grid: one dark feature card with an area sparkline, one full-width "Protection review" card with chips, and four lighter cards. Every card lifts on hover and flips its icon. |
| **🪜 "How we work" as an interaction** | A dark, sticky-copy section with a four-step accordion — **Listen → Map → Build → Tend** — each step carrying a week label, a short paragraph and deliverable chips. Keyboard friendly (↑ ↓ Home End). |
| **🧮 Calculators that actually calculate** | A small, reusable engine (`js/calculators.js`) powers the home-page SIP playground and three full planners: SIP, Lumpsum and Retirement. Live Indian-format currency, invested-vs-gains split bar, custom range sliders. |
| **✍️ Forms with manners** | Newsletter and contact forms validate in the browser using the Constraint Validation API, show a friendly confirmation and send nothing. Swap in a real endpoint in one place. |
| **♿ Accessible by default** | Semantic landmarks, skip link, visible focus rings, ARIA state on tabs and accordions, arrow-key support, and a full `prefers-reduced-motion` mode. |
| **📦 Boring to host, on purpose** | No build step, no framework, no `node_modules`, no cookies, no tracking. Three folders, eight HTML files and a `.nojekyll`. Drop it on GitHub Pages, Netlify, Cloudflare Pages or any static host. |

---

## Design system

Every token lives in `:root` at the top of [`css/styles.css`](css/styles.css). Change a value once and it cascades through every component, page and breakpoint.

### Colour palette

<div align="center">
  <img src="docs/palette.png" alt="Ledgerleaf colour palette: Evergreen ink #0c1d18, Pine #1e5c44, Moss #2e8b68, Mint #9fe0cd, Lime #c9f27a, Gold #e7b85e, Cream #f6f1e6, Paper #fffdf8" width="100%">
</div>

| Swatch | Token | Hex | Role |
| :---: | --- | --- | --- |
| 🟩 | `--ink` | `#0c1d18` | **Evergreen ink** — primary dark; hero, process section, footer, headings on light |
| 🟩 | `--ink-2` / `--ink-3` | `#10261e` / `#17382b` | Layered dark surfaces and gradients |
| 🌲 | `--pine` | `#1e5c44` | Links, icons, italic emphasis, hover states |
| 🌲 | `--moss` | `#2e8b68` | Secondary green — numerals, eyebrows, small accents |
| 🍃 | `--mint` | `#9fe0cd` | Cool highlight, used sparingly in gradients and tags |
| 🍋 | `--lime` | `#c9f27a` | **Primary accent** — CTAs, active states, gains, key figures on dark |
| 🟡 | `--gold` | `#e7b85e` | Warm secondary accent — "Protect" chart, gains segments, italic highlights |
| 🥛 | `--cream` | `#f6f1e6` | Warm light section base; gives the site its paper feel |
| ⚪ | `--paper` | `#fffdf8` | Cards, calculator panels, form surfaces |
| 🌿 | `--cream-2` | `#ece3d1` | Stats strip, chips, inset panels |
| ⚫ | `--text` / `--muted` | `#16241f` / `#5d6c65` | Body text and secondary text on light |
| ⚪ | `--muted-light` | `#a9bdb4` | Body text on dark surfaces |

> **Rule of thumb:** dark sections use the ink family with light text; light sections use cream/paper with evergreen text. Lime is reserved for what matters most on a screen — one primary action, the active tab, the headline number. Gold is the quieter companion, mostly for gains and warmth.

### Typography

<div align="center">
  <img src="docs/typography.png" alt="Typography pairings: Fraunces display serif for headlines and Manrope sans for body copy" width="100%">
</div>

| Typeface | Role | Weights | Where it appears |
| --- | --- | --- | --- |
| **Fraunces** | Display serif | 400 · 500 · 600 (+ italic) | `h1`–`h3`, big figures (`₹75,68,640`), stat counters, card names, selective `<em>` words in pine, lime or gold |
| **Manrope** | Body sans | 400 · 500 · 600 · 700 · 800 | Paragraphs, buttons, navigation, labels, eyebrows (uppercase, wide tracking), sliders and form fields |

Both are loaded from Google Fonts with `display=swap` and sensible system fallbacks (`Georgia` for the serif, `system-ui` for the sans), so the site still reads well offline or if you self-host the files later. Type scales fluidly with `clamp()` — no fixed font sizes at breakpoints.

### Shape, spacing and motion

| Token | Value | Used for |
| --- | --- | --- |
| `--radius` | `24px` | Cards, bento tiles, calculator shells, CTA panels |
| `--radius-sm` | `16px` | Inner panels, result boxes, floating chips |
| `--shadow-sm` / `--shadow` / `--shadow-lg` | soft evergreen-tinted shadows | Paper lift, hover cards, hero card depth |
| `--header-h` | `76px` | Fixed header height; also drives scroll offsets |
| `--ease` | `cubic-bezier(0.22, 0.61, 0.36, 1)` | Every hover, reveal and accordion transition |
| `--pill` radius | `999px` | Pills, chips, tabs, buttons |

- **Spacing:** sections breathe with `padding: clamp(72px, 9vw, 124px) 0`; content is capped by a centred `.container`.
- **Motion:** content fades and lifts in on scroll via `IntersectionObserver` (`.js` class gate keeps everything visible if JavaScript is off). Counters animate from zero, bars grow on mode change, icons rotate on hover. Everything is disabled under `prefers-reduced-motion: reduce`.
- **No images required:** every illustration — leaf logo, icons, sparkline, bar charts, avatars and the map placeholder — is inline SVG, CSS gradients or text. The site ships without a single raster photograph.

---

## Pages

Eight hand-built pages, one shared stylesheet and one shared script. Click any screenshot to open the full-resolution version in the repository.

### Home — `index.html`

The hero with the interactive projection card, the marquee ticker and fictional partner strip, the six-card services bento, the "How we work" accordion, the stats strip, the SIP playground, three demo stories, the FAQ, a closing CTA and the footer.

<p align="center">
  <a href="docs/screenshots/home.png"><img src="docs/screenshots/home-part-1.png" alt="Home page, top third: hero, ticker, partner strip, services bento" width="260"></a>
  <a href="docs/screenshots/home.png"><img src="docs/screenshots/home-part-2.png" alt="Home page, middle third: process accordion, stats, SIP calculator, client stories" width="260"></a>
  <a href="docs/screenshots/home.png"><img src="docs/screenshots/home-part-3.png" alt="Home page, bottom third: stories, FAQ, CTA band, footer" width="260"></a>
</p>

<p align="center"><sub><a href="docs/screenshots/home.png"><strong>Open the full-page capture (1440 × 6787) →</strong></a></sub></p>

### Services — `services.html`

Six anchored service sections — each with a number, a short label (Plan · Invest · Save · Retire · Protect · Pass on), a plain-English explanation, a "What's included" tick list and a "Good fit if…" line. Deep links: `#goals`, `#sip`, `#tax`, `#retire`, `#protect`, `#legacy`.

### About — `about.html`

The studio story, a dark "Four quiet rules we plan by" belief card, four value cards, the founder profile, a milestone timeline and a CTA.

| Services | About |
| :---: | :---: |
| <a href="docs/screenshots/services.png"><img src="docs/screenshots/preview/services.png" alt="Services page preview" width="440"></a> | <a href="docs/screenshots/about.png"><img src="docs/screenshots/preview/about.png" alt="About page preview" width="440"></a> |
| <sub><a href="docs/screenshots/services.png"><strong>Full page (1440 × 4239) →</strong></a></sub> | <sub><a href="docs/screenshots/about.png"><strong>Full page (1440 × 4055) →</strong></a></sub> |

### Calculators — `calculators.html`

Three planners behind accessible pill tabs, followed by a "How the maths works" panel. The page is deep-linkable by hash (`#panel-sip`, `#panel-lumpsum`, `#panel-retire`, or simply `#tab-retire`).

<p align="center">
  <a href="docs/screenshots/calculators.png"><img src="docs/screenshots/preview/calculators.png" alt="Calculators page preview with SIP, Lumpsum and Retirement tabs" width="820"></a>
</p>

<p align="center"><sub><a href="docs/screenshots/calculators.png"><strong>Open the full-page capture (1440 × 2748) →</strong></a></sub></p>

### Contact — `contact.html`

A validated demo form (name, email, optional phone, topic select, message), studio info cards with inline SVG icons and a decorative map placeholder. The header CTA on this page jumps straight to the form.

### 404 — `404.html`

A full-screen dark page with a giant lime "404", the header and two recovery buttons. GitHub Pages serves it automatically for unknown URLs.

| Contact | 404 |
| :---: | :---: |
| <a href="docs/screenshots/contact.png"><img src="docs/screenshots/preview/contact.png" alt="Contact page preview" width="440"></a> | <a href="docs/screenshots/404.png"><img src="docs/screenshots/preview/404.png" alt="404 page preview" width="440"></a> |
| <sub><a href="docs/screenshots/contact.png"><strong>Full page (1440 × 2093) →</strong></a></sub> | <sub><a href="docs/screenshots/404.png"><strong>View at 1440 × 900 →</strong></a></sub> |

### Privacy and Terms — `privacy.html`, `terms.html`

Short, readable sample legal pages that describe the demo accurately: no analytics, no cookies, nothing sent or stored, formulas instead of promises. Both are `noindex, follow` and linked from the footer of every page.

| Privacy | Terms |
| :---: | :---: |
| <a href="docs/screenshots/privacy.png"><img src="docs/screenshots/preview/privacy.png" alt="Privacy page preview" width="440"></a> | <a href="docs/screenshots/terms.png"><img src="docs/screenshots/preview/terms.png" alt="Terms page preview" width="440"></a> |
| <sub><a href="docs/screenshots/privacy.png"><strong>Full page (1440 × 2439) →</strong></a></sub> | <sub><a href="docs/screenshots/terms.png"><strong>Full page (1440 × 2707) →</strong></a></sub> |

### On a phone

The same pages on a 390 px viewport: collapsed navigation with a slide-down menu, stacked hero with full-width buttons, the projection card, the services bento, the calculator and the contact form.

<p align="center">
  <img src="docs/screenshots/preview/mobile/home.png" alt="Mobile home hero" width="215">
  <img src="docs/screenshots/preview/mobile/menu.png" alt="Mobile navigation open" width="215">
  <img src="docs/screenshots/preview/mobile/projection.png" alt="Mobile wealth projection card" width="215">
  <img src="docs/screenshots/preview/mobile/services.png" alt="Mobile services grid" width="215">
</p>
<p align="center">
  <img src="docs/screenshots/preview/mobile/calculator.png" alt="Mobile SIP calculator" width="215">
  <img src="docs/screenshots/preview/mobile/contact.png" alt="Mobile contact form" width="215">
</p>

<p align="center"><sub>All screenshots in this README were captured from the real pages in this repository at 1440 px (desktop) and 390 px (mobile).</sub></p>

---

## Interactions and motion

### How we work — the four-step accordion

<div align="center">
  <img src="docs/process.gif" alt="Animated preview: the four-step process accordion opening Listen, Map, Build and Tend in turn" width="680">
  <br>
  <sub><em>Listen · Map · Build · Tend — one open at a time, sticky copy on the left.</em></sub>
</div>

Each step is a real `<button class="acc-trigger">` with `aria-expanded` and `aria-controls`. The panel expands with a CSS grid-rows transition (no fixed heights, so text can wrap freely). The same component powers the FAQ on the home page.

### The hero projection card

| Mode | Story | Defaults | Accent |
| --- | --- | --- | --- |
| **Grow** | "Grow steadily" — projected corpus in 15 years | ₹15,000 / month · 12% p.a. · 15 years | Lime |
| **Protect** | "Protect what matters" — safety cushion in 10 years | ₹25,000 / month · 8% p.a. · 10 years | Gold |
| **Retire** | "Retire on your terms" — retirement corpus in 24 years | ₹20,000 / month · 11% p.a. · 24 years | Lime → Mint gradient |

Switching modes updates the title, label, figure, note, bar heights and the Monthly / Horizon / Risk mini-stats, and replays the bar growth animation. The scenarios live in a single `MODES` object in [`js/main.js`](js/main.js) — edit the numbers or add a fourth mode in minutes.

### A few smaller touches

- **Header** — transparent over the dark hero and page heroes; gains a solid ink background and soft shadow once you scroll. On mobile it collapses into a two-line toggle and a slide-down panel.
- **Ticker strip** — an edge-to-edge marquee of service phrases (pauses under reduced-motion) under the hero, followed by the "illustrative partners" row with fictional wordmarks and small geometric marks.
- **Scroll reveal** — `[data-reveal]` elements fade and rise in; stagger with inline `style="--delay:.12s"`. Hidden state only applies when JavaScript is available (`.js` class).
- **Count-up stats** — `[data-count]` numbers animate from zero when they scroll into view (1,200+ · ₹48 Cr* · 14 yrs · 98%*).
- **Newsletter + contact forms** — both validate locally and show status messages through `role="status"` / `aria-live="polite"` regions. No network requests.
- **Footer year** — `[data-year]` fills in the current year automatically.

---

## The calculators

Three engines share one interface. Mark up a container with `data-calculator="sip|lumpsum|retire"`, give sliders `data-input="…"` and outputs `data-out="…"`, and [`js/calculators.js`](js/calculators.js) does the rest on every `input` event.

| Planner | Inputs | Outputs |
| --- | --- | --- |
| **SIP** | Monthly investment (₹500 – ₹1,00,000), time horizon (1 – 40 yrs), expected return (4% – 18%) | Estimated corpus, amount invested, estimated gains, invested-vs-gains bar |
| **Lumpsum** | One-time investment (₹10,000 – ₹1,00,00,000), years (1 – 40), expected return (4% – 18%) | Estimated value, invested, gains, split bar |
| **Retirement** | Current age, retirement age, monthly expenses today, inflation, expected return before retirement | Corpus needed at retirement, years to grow, monthly expense then, monthly SIP needed |

**The formulas**

- **SIP future value:** `FV = P × [((1 + i)^n − 1) ÷ i] × (1 + i)`, where `i = annual rate ÷ 12 ÷ 100`, `n = years × 12`, contribution at the start of each month.
- **Lumpsum future value:** `FV = A × (1 + r)^t`.
- **Retirement:** inflate today's monthly expenses by `(1 + inflation)^years`, multiply the annual figure by 25 (the classic 4% rule of thumb) for the target corpus, then solve the SIP formula for `P`.

Currency uses `Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' })`, so figures display in the Indian grouping style (₹75,68,640). The engine exposes `window.LedgerleafCalc` (`money`, `sipFutureValue`, `lumpsumFutureValue`) if you want to reuse the maths elsewhere. Every result is clearly labelled as illustrative — real markets fluctuate and fees, taxes and inflation are never constant.

---

## Project structure

```text
ledgerleaf/
├── index.html                 # Home: hero, bento services, process, stats, SIP playground, stories, FAQ, CTA
├── services.html              # Six anchored service sections (#goals #sip #tax #retire #protect #legacy)
├── calculators.html           # Tabbed SIP / Lumpsum / Retirement planners + formula notes
├── about.html                 # Story, beliefs, values, founder profile, timeline
├── contact.html               # Demo form + studio info cards + map placeholder
├── privacy.html               # Sample privacy notice (noindex)
├── terms.html                 # Sample terms of use (noindex)
├── 404.html                   # Full-screen dark not-found page
├── .nojekyll                  # Tells GitHub Pages to serve files as-is
├── README.md                  # You are here
├── assets/
│   └── favicon.svg            # Leaf mark favicon
├── css/
│   └── styles.css             # Tokens, components, responsive breakpoints, motion, print styles
├── js/
│   ├── calculators.js         # Generic [data-calculator] engine (sip, lumpsum, retire)
│   └── main.js                # Header, nav, accordions, tabs, reveal, counters, hero card, forms
└── docs/                      # README artwork only — not required by the website
    ├── banner.png
    ├── palette.png
    ├── typography.png
    ├── hero-modes.gif
    ├── calculators.gif
    ├── process.gif
    └── screenshots/           # Desktop full pages, viewport previews and mobile captures
```

**Script order on every page:** `js/calculators.js` first, then `js/main.js`, both with `defer`-free plain `<script>` tags at the end of `<body>` (no modules, so the site works from `file://` too).

---

## Quick start

No build tools, no install, no terminal required — double-click `index.html` and it runs. For a local server that matches production paths:

```bash
# Python 3 (already on most machines)
python -m http.server 5500

# or Node
npx serve .
```

Then open **http://localhost:5500**. The site also works when opened directly from the file system, because every path is relative and nothing depends on a backend.

---

## Deploy to GitHub Pages

The repository is already set up for GitHub Pages: static files at the root, relative links and a `.nojekyll` file.

> [!NOTE]
> **Current status:** Pages is enabled for `SHARAT-S-UNNITHAN/ledgerleaf` from `main` / root, and the site is live at **https://sharat-s-unnithan.github.io/ledgerleaf/**. The steps below show how the setup was done — and how to reproduce it on any other repository or account.

1. **Push the folder** to your repository (already done for `SHARAT-S-UNNITHAN/ledgerleaf` on `main`):

   ```bash
   git init
   git add .
   git commit -m "Ledgerleaf: calm wealth-studio website template"
   git branch -M main
   git remote add origin https://github.com/SHARAT-S-UNNITHAN/ledgerleaf.git
   git push -u origin main
   ```

2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select branch **`main`** and folder **`/ (root)`**, then **Save**.
4. Within a minute or two the site is live at **https://sharat-s-unnithan.github.io/ledgerleaf/** — `404.html` is picked up automatically. Every future `git push` to `main` redeploys the site.

> [!TIP]
> Using a project page (like `/ledgerleaf/`) needs no configuration because every link and asset path is relative. If you later move the site to a custom domain, just add it under **Settings → Pages → Custom domain**.

---

## Make it yours

| What to change | Where |
| --- | --- |
| Colours, radii, shadows, fonts, header height | `:root` tokens at the top of `css/styles.css` |
| Brand name, leaf logo, favicon | `.brand` blocks in each page + `assets/favicon.svg` (the logo is a 6-line inline SVG) |
| Hero headline, paragraph, buttons, proof line | `.hero-copy` in `index.html` |
| Hero projection scenarios | `MODES` object in `js/main.js` |
| Ticker phrases and partner wordmarks | `.ticker` and `.partners` in `index.html` |
| Services (cards + detail sections) | `.bento` in `index.html` and `.svc-list` in `services.html` (keep the six anchor IDs in sync) |
| Process steps and FAQ | `#process` and `#faq` in `index.html` — duplicate a `.step` / `.faq-item` block |
| Stats | `data-count` attributes in the `.stats` section of `index.html` |
| Stories / personas | `#stories` in `index.html` |
| Founder profile | "Behind the studio" section of `about.html` (currently **Sharat S Unnithan**, avatar "SU") |
| Calculator ranges and defaults | `min`, `max`, `step`, `value` on each `input[type="range"]` in `index.html` and `calculators.html` |
| Contact details (fictional) | Footer "Say hello" column in every page + info cards and footer of `contact.html` |
| Footer credit | `footer-bottom` in every page (`Built by Sharat S Unnithan`) |
| Legal sample copy | `privacy.html` and `terms.html` |

**Wiring the forms to a real service.** Both demo forms are handled in `js/main.js`:

- `initNewsletter()` validates the email and prints a confirmation into `[data-newsletter-msg]`.
- `initContactForm()` checks validity with `reportValidity()` and shows `[data-form-success]` inside the form card.

Replace the success branch with a `fetch()` call to your endpoint (Formspree, Basin, Buttondown, your own API…) or remove `event.preventDefault()` and point the `<form>` at your handler. Remember to update the privacy page if you start collecting real data.

> [!IMPORTANT]
> Before publishing a real advisory or business site: replace every fictional name, figure and contact detail with verified information, have the legal pages reviewed by a qualified professional, and make sure your content complies with the rules of your industry and jurisdiction.

---

## Accessibility, performance and SEO

- **Semantics:** one `<h1>` per page, `<header>`, `<nav>`, `<main>`, `<section>` and `<footer>` landmarks, a skip link and meaningful `aria-label`s.
- **Widgets:** tabs and accordions are real `<button>` elements with ARIA state; tabs support ← → Home End, accordions support ↑ ↓ Home End, and panels toggle with `hidden` or grid-row expansion.
- **Focus and motion:** custom `:focus-visible` rings, reduced-motion support that disables reveals, marquee and count-up animations, and print styles that strip chrome.
- **Performance:** zero JavaScript dependencies, zero images (inline SVG and CSS only), one stylesheet, two small scripts. The only third-party request is Google Fonts; self-host them or swap the two custom properties for system fonts if you prefer.
- **SEO basics:** descriptive `<title>` and meta description per page, Open Graph-friendly structure, `lang="en"`, theme colour, favicon, breadcrumb navigation on inner pages and `noindex` on legal pages / 404.
- **Browser support:** modern evergreen browsers (Chrome, Edge, Firefox, Safari). Uses CSS custom properties, grid, `clamp()` and `Intl.NumberFormat` — all long-supported features.

---

## Demo notice and disclaimer

- **Fictional brand:** Ledgerleaf, its logo, taglines, services, figures, timelines and testimonials are invented for this template.
- **Fictional details on the website:** email `hello@ledgerleaf.example`, phone `+91 00000 00000`, address "Demo Studio, 4th Floor, Sample Plaza, Example City – 000000"; partners "Atlas Mutual, Beacon Capital, Cedar Funds, Driftwood AMC, Everest Trustees, Fernway General"; client personas "Ananya R.", "Vikram S.", "Meera & Dev K."; statistics such as 1,200+ households, ₹48 Cr*, 14 years, 98%*, 4.9 rating; dates 2012 · 2017 · 2022 · 2026. None of these describe a real firm, person or claim.
- **Founder credit:** the founder profile on the About page and the "Built by" credit in the footer name **Sharat S Unnithan** as the real designer and developer of this template. His profile there is a demo persona; the chips describe his role as creator, not a real financial credential.
- **No advice:** nothing on the site or in its calculators is financial, tax or legal advice. The calculators use simplified constant-rate formulas for illustration only.
- **Real contact:** the email address and WhatsApp number in the [Contact](#contact) section below are real and belong to the template's author. The `.example` contact details *inside the website* are intentionally fictional and go nowhere.

---

## License and reuse

Designed and built by **Sharat S Unnithan**. The HTML, CSS and JavaScript in this repository are provided as a starting point for your own projects — copy, adapt and build on them freely. If you publish a derivative, replace every fictional name, figure and contact detail with your own verified information and make sure the final content is accurate and compliant for your industry. A credit or link back is appreciated, never required.

---

## Contact

<div align="center">

### Need a website like this — or something completely different?

I design and build clean, fast, hand-coded websites: business and advisory sites, landing pages, portfolios, dashboards and interactive tools. Tell me what you have in mind and I will reply with honest ideas and a clear next step.

<a href="mailto:sharatsunnithan3@gmail.com">
  <img src="https://img.shields.io/badge/EMAIL-sharatsunnithan3%40gmail.com-0c1d18?style=for-the-badge&logo=gmail&logoColor=c9f27a" alt="Email sharatsunnithan3@gmail.com">
</a>
&nbsp;
<a href="https://wa.me/919061378596">
  <img src="https://img.shields.io/badge/WHATSAPP-%2B91%2090613%2078596-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="WhatsApp +91 90613 78596">
</a>

**Email:** [sharatsunnithan3@gmail.com](mailto:sharatsunnithan3@gmail.com) &nbsp;·&nbsp; **WhatsApp:** [+91 90613 78596](https://wa.me/919061378596)

<sub>Available for freelance projects, collaborations and full website builds.</sub>

</div>

---

<div align="center">
  <sub>© 2026 Ledgerleaf Studio (demo) · Designed &amp; built with care — and a lot of lime — by <strong>Sharat S Unnithan</strong>.</sub>
</div>
