# Bflow — Official Marketing Website, Bio-Performance Blog Hub & Legal Site

Static, zero-dependency, SEO-optimized website for **Bflow for macOS** (`https://bflowapp.github.io/bflow/`), combining:
1. **Official Landing Page (`index.html`)** — 9 conversion sections + interactive live Focus Orb, 8-glass hydration & 20-20-20 eye-reset browser demo + `#support` FAQ.
2. **The Bio-Performance Journal (`blog/index.html` + `blog/*.html`)** — Instant search, 6 directed categories (*Brain & State Science*, *Deep Work & Study Methods*, *Body, Eye & Hydration Care*, *Burnout & ADHD Rhythm*, *Private AI & Mac Workflows*, *Playbooks & Challenges*), and 12 full-length SEO guides with `Article` + `FAQPage` JSON-LD Schema.
3. **App Store Connect Legal & Support Pages (`privacy.html` & `support.html`)** — 100% aligned with Bflow's `"Data Not Collected"` App Privacy declaration and `work_assistant/lib/core/constants/app_links.dart`.
4. **SEO Feeds** — `sitemap.xml`, `rss.xml`, `robots.txt`, and OpenGraph social share cards.

## Official Brand & Contact Info
- **Unified Social Handle:** `@getbflow` (YouTube, Instagram, TikTok, Facebook)
- **Support Email:** `bflow.support@gmail.com`

## Adding Blog Articles or Updating Mac App Store Link
- **Switch CTA to Live Mac App Store URL (once approved):** Open `assets/app.js` and paste your live Mac App Store link into `macAppStoreUrl: "https://apps.apple.com/..."`.
- **Add / Edit Blog Posts:** Add a post object to `content/posts_part1.json` or `content/posts_part2.json`, then rebuild static HTML:
  ```bash
  node legal-site/scripts/build_site.mjs
  ```

## Deploy (Free Static Hosting)
- **GitHub Pages:** Commit and push the contents of `legal-site/` to your `bflow` repository (`Settings → Pages → Deploy from branch main / root`). Both `https://bflowapp.github.io/bflow/` and `https://bflowapp.github.io/bflow/privacy.html` work out of the box.
- **Cloudflare Pages / Netlify Drop:** Drag-and-drop `legal-site/` directly—no server runtime required.
