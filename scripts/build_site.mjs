#!/usr/bin/env node
/**
 * Bflow Official Website & Bio-Performance Blog Hub Generator (`scripts/build_site.mjs`)
 * Compiles structured content (`content/*.json`) into pure, zero-dependency,
 * blazing-fast static HTML pages ready for GitHub Pages / Cloudflare Pages / Netlify.
 *
 * Usage:
 *   node legal-site/scripts/build_site.mjs
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE_ROOT = path.resolve(__dirname, "..");
const SITE_ORIGIN = "https://bflowapp.github.io/bflow";
const SUPPORT_EMAIL = "bflow.support@gmail.com";
const SOCIAL_HANDLE = "@getbflow";
const SOCIAL_LINKS = {
  youtube: "https://youtube.com/@getbflow",
  instagram: "https://instagram.com/getbflow",
  tiktok: "https://tiktok.com/@getbflow",
  facebook: "https://facebook.com/getbflow"
};

const categories = JSON.parse(
  fs.readFileSync(path.join(SITE_ROOT, "content/categories.json"), "utf8")
);
const posts = [
  ...JSON.parse(fs.readFileSync(path.join(SITE_ROOT, "content/posts_part1.json"), "utf8")),
  ...JSON.parse(fs.readFileSync(path.join(SITE_ROOT, "content/posts_part2.json"), "utf8"))
];

const catMap = Object.fromEntries(categories.map((c) => [c.slug, c]));

function esc(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderHead({ title, description, canonicalPath, relRoot = ".", jsonLd = [] }) {
  const canonicalUrl = `${SITE_ORIGIN}${canonicalPath}`;
  const ogImage = `${SITE_ORIGIN}/assets/images/og-cover.png`;
  const ldBlocks = jsonLd
    .map((obj) => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`)
    .join("\n  ");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${esc(canonicalUrl)}">
  <link rel="icon" type="image/png" href="${relRoot}/assets/images/favicon.png">
  <link rel="apple-touch-icon" href="${relRoot}/assets/images/logo.png">
  <link rel="alternate" type="application/rss+xml" title="Bflow Bio-Performance Journal" href="${SITE_ORIGIN}/rss.xml">

  <!-- Open Graph & Social Cards -->
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Bflow">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${esc(canonicalUrl)}">
  <meta property="og:image" content="${esc(ogImage)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${esc(ogImage)}">

  <!-- Typography & Stitch Styles -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${relRoot}/style.css">
  ${ldBlocks}
</head>`;
}

function renderHeader({ active = "home", relRoot = "." }) {
  const homePrefix = relRoot === "." ? "" : `${relRoot}/index.html`;
  const featHref = relRoot === "." ? "#features" : `${relRoot}/index.html#features`;
  const sciHref = relRoot === "." ? "#science" : `${relRoot}/index.html#science`;
  const wfHref = relRoot === "." ? "#workflows" : `${relRoot}/index.html#workflows`;
  const priceHref = relRoot === "." ? "#pricing" : `${relRoot}/index.html#pricing`;
  const supportHref = relRoot === "." ? "#support" : `${relRoot}/support.html`;
  const blogHref = relRoot === "." ? "./blog/index.html" : "./index.html";
  const brandHref = relRoot === "." ? "./index.html" : `${relRoot}/index.html`;
  void homePrefix;

  return `<header class="site-header">
  <div class="container nav-inner">
    <a class="brand-link" href="${brandHref}">
      <img class="brand-mark" src="${relRoot}/assets/images/logo.png" alt="Bflow logo" width="34" height="34">
      <span>Bflow</span>
    </a>

    <nav class="nav-links" data-nav-links aria-label="Main navigation">
      <a href="${featHref}">Features</a>
      <a href="${sciHref}">Body Science</a>
      <a href="${wfHref}">Workflows</a>
      <a href="${priceHref}">Pricing</a>
      <a href="${blogHref}" class="${active === "blog" ? "active" : ""}">Blog</a>
      <a href="${supportHref}" class="${active === "support" ? "active" : ""}">Support</a>
    </nav>

    <div class="nav-actions">
      <a class="btn btn-primary btn-sm" href="#download" data-download-cta> Download for Mac</a>
      <button class="mobile-menu-btn" type="button" data-mobile-toggle aria-label="Toggle menu">☰</button>
    </div>
  </div>
</header>`;
}

function renderFooter({ relRoot = "." }) {
  const homeHref = `${relRoot}/index.html`;
  const blogHref = relRoot === "." ? "./blog/index.html" : "./index.html";
  const supportHref = `${relRoot}/support.html`;
  const privacyHref = `${relRoot}/privacy.html`;

  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-col">
        <a class="brand-link" href="${homeHref}" style="color:#ffffff; margin-bottom:12px;">
          <img class="brand-mark" src="${relRoot}/assets/images/logo.png" alt="Bflow" width="32" height="32">
          <span>Bflow</span>
        </a>
        <p style="font-size:0.92rem; line-height:1.65; margin:10px 0 14px; max-width:320px;">
          Work in harmony with your body, not against it. Calm Pomodoro focus sprints, 1-tap hydration &amp; 20-20-20 eye resets, and a 100% private on-device assistant for macOS.
        </p>
        <p style="font-size:0.84rem; margin:0; color:#5eead4; font-weight:700;">
          🔒 Data Not Collected · 100% Local on Your Mac
        </p>
      </div>

      <div class="footer-col">
        <h4>Product</h4>
        <ul>
          <li><a href="${homeHref}#features">Bio-Adaptive Timer</a></li>
          <li><a href="${homeHref}#science">Why 3 PM Crashes Happen</a></li>
          <li><a href="${homeHref}#workflows">Mac Workflows</a></li>
          <li><a href="${homeHref}#pricing">Free vs. Pro Plans</a></li>
          <li><a href="#download" data-download-cta>Download for macOS</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>Bio-Performance Blog</h4>
        <ul>
          <li><a href="${blogHref}">All Research &amp; Guides</a></li>
          ${categories
            .map(
              (c) =>
                `<li><a href="${blogHref}#cat=${c.slug}">${esc(c.shortName)}</a></li>`
            )
            .join("\n          ")}
        </ul>
      </div>

      <div class="footer-col">
        <h4>Community &amp; Legal (${SOCIAL_HANDLE})</h4>
        <ul>
          <li><a href="${SOCIAL_LINKS.youtube}" target="_blank" rel="noopener">YouTube (${SOCIAL_HANDLE})</a></li>
          <li><a href="${SOCIAL_LINKS.instagram}" target="_blank" rel="noopener">Instagram (${SOCIAL_HANDLE})</a></li>
          <li><a href="${SOCIAL_LINKS.tiktok}" target="_blank" rel="noopener">TikTok (${SOCIAL_HANDLE})</a></li>
          <li><a href="${SOCIAL_LINKS.facebook}" target="_blank" rel="noopener">Facebook (${SOCIAL_HANDLE})</a></li>
          <li><a href="${supportHref}">Support (${SUPPORT_EMAIL})</a></li>
          <li><a href="${privacyHref}">Privacy Policy</a></li>
          <li><a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" target="_blank" rel="noopener">Terms of Use (Apple EULA)</a></li>
        </ul>
      </div>
    </div>

    <div class="footer-bottom">
      <span>© 2026 Bflow. Built natively for macOS (Apple Silicon &amp; Intel).</span>
      <span>Contact: <a href="mailto:${SUPPORT_EMAIL}" style="color:#5eead4;">${SUPPORT_EMAIL}</a> · Follow <strong>${SOCIAL_HANDLE}</strong></span>
    </div>
  </div>
</footer>

<!-- Smart Mac Download Modal -->
<div class="modal-backdrop" id="bflow-download-modal" role="dialog" aria-modal="true" aria-labelledby="dl-modal-title">
  <div class="modal-card">
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
      <span class="pill pill-teal"> BFLOW FOR MACOS 13.0+</span>
      <button type="button" data-close-modal style="background:none; border:none; font-size:1.3rem; cursor:pointer; color:var(--text-muted);" aria-label="Close">✕</button>
    </div>
    <h3 id="dl-modal-title" style="font-size:1.5rem; margin:0 0 10px; letter-spacing:-0.02em;">Get Bflow Free on Your Mac</h3>
    <p style="color:var(--text-secondary); font-size:0.95rem; margin:0 0 18px;">
      Bflow v3.5 (Universal for Apple Silicon &amp; Intel) is finalizing Mac App Store release. Core Pomodoro timer, Floating Mini-Timer, 3-Bucket Focus Queue, and 1-Tap Body &amp; Eye Care are <strong>free forever</strong> with zero account required.
    </p>
    <div style="background:var(--bg-canvas); border:1px solid var(--border-subtle); border-radius:14px; padding:14px 16px; margin-bottom:20px; font-size:0.88rem;">
      <strong>Want instant TestFlight / Launch notification?</strong><br>
      Send a quick note to <a href="mailto:${SUPPORT_EMAIL}?subject=Bflow%20macOS%20Launch%20Access" style="font-weight:700;">${SUPPORT_EMAIL}</a> or follow <strong>${SOCIAL_HANDLE}</strong> on YouTube, Instagram &amp; TikTok.
    </div>
    <div style="display:flex; gap:10px; flex-wrap:wrap;">
      <a class="btn btn-primary" style="flex:1;" href="mailto:${SUPPORT_EMAIL}?subject=Notify%20me%20when%20Bflow%20launches%20on%20Mac%20App%20Store">✉️ Get Launch Link via Email</a>
      <button type="button" class="btn btn-soft" data-close-modal>Continue Exploring</button>
    </div>
  </div>
</div>

<script src="${relRoot}/assets/app.js"></script>`;
}

function renderArticleCard(post, blogPrefix = "./blog") {
  const cat = catMap[post.category];
  const href = `${blogPrefix}/${post.slug}.html`;
  return `<article class="card card-hover article-card" data-article-card data-category="${esc(post.category)}">
  <a href="${href}" class="article-card-visual" style="background:${post.visualBg}; color:#ffffff;">
    <span class="pill pill-dark" style="align-self:flex-start;">${esc(post.visualLabel)}</span>
    <div style="font-size:2rem; opacity:0.92;">${cat.icon}</div>
  </a>
  <div class="article-card-body">
    <div class="article-card-meta">
      <span class="pill ${cat.pillClass}">${esc(cat.shortName)}</span>
      <span>${post.readMinutes} min read</span>
    </div>
    <h3><a href="${href}" style="color:inherit;">${esc(post.title)}</a></h3>
    <p>${esc(post.excerpt)}</p>
    <a class="read-more-link" href="${href}">Read full guide →</a>
  </div>
</article>`;
}

// ── 1. Build Landing Page (`index.html`) ─────────────────────────────────────
function buildLandingPage() {
  const featuredThree = [posts[0], posts[2], posts[6]];
  const faqs = [
    {
      q: "Where is my data stored? Does Bflow require an account?",
      a: "Everything you create in Bflow—tasks, focus sessions, hydration and eye-rest logs, mood check-ins, and indexed study PDFs—stays 100% locally in a sandboxed SQLite database on your Mac. There is no account, no cloud sync server, no analytics SDK, and zero tracking (App Store Privacy label: Data Not Collected)."
    },
    {
      q: "What is included in Bflow Free vs. Bflow Pro?",
      a: "Bflow is free forever for daily focus: 15/25/50m Pomodoro & Flow Mode, Always-on-Top Floating Mini-Timer, Menu Bar controls, 3-Bucket Focus Queue (up to 2 Project Workspaces), 8-glass hydration & guided 20-20-20 eye care, Calendar view, 7-day Insights, and 3 AI assistant actions per day (with zero automatic paywalls on Day 1). Bflow Pro unlocks unlimited AI actions, unlimited Project Workspaces, 30-day Insights, PDF reports, Study PDF & image Q&A, and custom work profiles."
    },
    {
      q: "How does the on-device AI Assistant work offline?",
      a: "Bflow ships with a 0 MB built-in smart offline engine so task breakdown, daily Smart Plan scheduling, and grounded coaching work immediately on first launch with zero downloads. Optionally, you can download a ~1.9 GB local language model inside the AI Companion tab for richer multi-turn conversations and local PDF study Q&A—processed strictly on your Mac."
    },
    {
      q: "How do I connect Apple Calendar or fix missing events?",
      a: "Apple Calendar integration is optional and 100% read-only on your Mac. Allow Bflow in macOS System Settings → Privacy & Security → Calendars (Full Access), then click 'Connect Calendar' on Bflow's Calendar tab."
    },
    {
      q: "How do I restore my purchase or manage my subscription?",
      a: "To restore on any Mac signed into the same Apple ID, open Bflow → Settings → Membership → 'Restore Purchases'. To manage or cancel an auto-renewing subscription anytime, open macOS System Settings → your Apple ID → Media & Purchases → Subscriptions."
    }
  ];

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Bflow: Pomodoro & Focus Timer",
    operatingSystem: "macOS 13.0+",
    applicationCategory: "ProductivityApplication",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD"
    },
    description:
      "Calm macOS Pomodoro focus timer that pairs deep work and study sprints with 1-tap hydration, 20-20-20 eye resets, and a 100% private on-device AI assistant."
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a }
    }))
  };

  const html = `${renderHead({
    title: "Bflow — Calm macOS Focus Timer, Body Care & Private On-Device AI",
    description:
      "Work deeper. Stay fresh. Bflow is the calm macOS Pomodoro timer that syncs deep work & study sprints with 1-tap hydration, 20-20-20 eye resets, and 100% private local AI.",
    canonicalPath: "/",
    relRoot: ".",
    jsonLd: [softwareSchema, faqSchema]
  })}
<body>
${renderHeader({ active: "home", relRoot: "." })}

<main>
  <!-- 1. Dark Neo-Teal Hero + Interactive Live macOS Simulator -->
  <section class="hero-wrap">
    <div class="container">
      <div class="hero-card">
        <div class="hero-grid">
          <div>
            <span class="pill pill-dark"> NATIVE MACOS • 100% OFFLINE &amp; PRIVATE</span>
            <h1 class="hero-title">
              Work Deeper. Stay Fresh.<br>
              <span class="accent-mint">Peak Output Starts With Your Body State.</span>
            </h1>
            <p class="hero-lead">
              Most timers push you to grind until dry eyes and 3 PM brain fog ruin your best hours. Bflow pairs calm 15 / 25 / 50-minute focus blocks with 1-tap hydration, guided 20-20-20 eye resets, and a private on-device AI assistant.
            </p>
            <div class="hero-cta-row">
              <a class="btn btn-primary" href="#download" data-download-cta> Download Free for Mac</a>
              <a class="btn btn-ghost-dark" href="./blog/index.html">Explore the Science →</a>
            </div>
            <div class="hero-trust">
              <span>✓ macOS 13+ (Apple Silicon &amp; Intel)</span>
              <span>✓ No Account Needed</span>
              <span>✓ Data Not Collected</span>
            </div>
          </div>

          <!-- Interactive Live Simulator -->
          <div class="mac-simulator" aria-label="Interactive Bflow macOS Preview">
            <div class="mac-titlebar">
              <div class="traffic-dots">
                <i class="dot-red"></i><i class="dot-yellow"></i><i class="dot-green"></i>
              </div>
              <div class="sim-mode-tabs" role="tablist" aria-label="Focus cadence">
                <button type="button" class="sim-mode-btn" data-sim-minutes="15" data-sim-label="Gentle Recovery">15m Gentle</button>
                <button type="button" class="sim-mode-btn active" data-sim-minutes="25" data-sim-label="Standard Flow">25m Standard</button>
                <button type="button" class="sim-mode-btn" data-sim-minutes="50" data-sim-label="Deep Flow">50m Deep</button>
              </div>
              <span style="font-size:0.68rem; font-weight:700; color:var(--teal-deep);">Try Live ↓</span>
            </div>

            <div class="sim-body">
              <div class="sim-orb-card">
                <div class="orb-ring-wrap" id="sim-orb-wrap">
                  <svg width="132" height="132" viewBox="0 0 132 132" style="position:absolute; inset:0;">
                    <circle cx="66" cy="66" r="56" fill="none" stroke="rgba(13,148,136,0.14)" stroke-width="9"/>
                    <circle cx="66" cy="66" r="56" fill="none" stroke="#0d9488" stroke-width="9" stroke-linecap="round" stroke-dasharray="310 360" transform="rotate(-82 66 66)"/>
                    <circle cx="66" cy="10" r="5.5" fill="#f97316"/>
                  </svg>
                  <div>
                    <div class="orb-time tabular-nums" id="sim-orb-time">25:00</div>
                    <div class="orb-sub" id="sim-orb-label">Standard Flow</div>
                  </div>
                </div>
                <div class="sim-controls">
                  <button type="button" class="btn btn-primary btn-sm" id="sim-start-btn" style="padding:7px 14px; font-size:0.78rem;">▶ Start</button>
                  <button type="button" class="btn btn-soft btn-sm" id="sim-reset-btn" style="padding:7px 11px; font-size:0.78rem;">↺</button>
                </div>
              </div>

              <div class="sim-right-stack">
                <div class="sim-panel">
                  <div class="sim-panel-head">
                    <span>Today’s Deep Focus (Max 3)</span>
                    <span style="color:var(--teal);">Synced</span>
                  </div>
                  <label class="sim-task-item done">
                    <input type="checkbox" checked>
                    <span>Benchmark local Metal AI splitter</span>
                  </label>
                  <label class="sim-task-item">
                    <input type="checkbox">
                    <span>Draft Section 3 architecture notes</span>
                  </label>
                  <label class="sim-task-item">
                    <input type="checkbox">
                    <span>Review lecture PDF active-recall quiz</span>
                  </label>
                </div>

                <div class="sim-panel">
                  <div class="sim-panel-head">
                    <span>💧 Hydration Tray</span>
                    <span class="tabular-nums" id="sim-water-count" style="color:var(--teal-deep);">6/8 (1500 ml)</span>
                  </div>
                  <div class="water-glasses">
                    ${Array.from({ length: 8 })
                      .map(
                        (_, i) =>
                          `<button type="button" class="water-cup ${i < 6 ? "filled" : ""}" data-water-idx="${i}" aria-label="Glass ${i + 1}"></button>`
                      )
                      .join("")}
                  </div>
                  <div style="display:flex; gap:6px; margin-top:6px;">
                    <button type="button" class="btn btn-soft btn-sm" id="sim-add-water" style="flex:1; padding:6px 8px; font-size:0.73rem;">+1 Water (250ml)</button>
                    <button type="button" class="btn btn-teal btn-sm" id="sim-eye-btn" style="flex:1; padding:6px 8px; font-size:0.73rem;">👁️ 20s Eye Rest</button>
                  </div>
                </div>
              </div>
            </div>

            <div class="sim-eye-toast" id="sim-eye-toast">
              <span class="pill pill-dark" style="margin-bottom:10px;">20-20-20 HORIZON RESET DEMO</span>
              <div style="font-size:2.2rem; font-weight:800; color:#5eead4;" class="tabular-nums" id="sim-eye-countdown">5s</div>
              <p style="font-size:0.9rem; max-width:300px; margin:8px 0 12px; color:rgba(255,255,255,0.86);">
                Look 20 feet away and blink slowly to release ciliary eye muscle tension. (Click anywhere to close)
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 2. Bio-Rhythm Science Strip -->
  <section class="section" id="science">
    <div class="container">
      <div class="section-header">
        <span class="pill pill-green">BIO-RHYTHM SCIENCE</span>
        <h2 class="section-title">Why Most Focus Timers Cause a 3 PM Crash</h2>
        <p class="section-sub">
          Your brain isn’t a cloud server—it’s living tissue. Ignoring hydration, ocular tension, and cognitive load silently erodes executive function by mid-afternoon.
        </p>
      </div>

      <div class="grid-3">
        <div class="card card-hover">
          <span class="pill pill-teal">💧 Hydration &amp; Cognition</span>
          <div class="stat-value">-15% Working Memory</div>
          <p style="color:var(--text-secondary); margin:0; font-size:0.94rem;">
            Losing just 1.5–2% of body water slows short-term memory and raises perceived task effort long before your brain triggers conscious thirst.
          </p>
          <div class="card-solution">Bflow Fix → 1-tap 8-glass hydration tray built into every break.</div>
        </div>

        <div class="card card-hover">
          <span class="pill pill-green">👁️ Ocular Ergonomics</span>
          <div class="stat-value">Ciliary Muscle Spasm</div>
          <p style="color:var(--text-secondary); margin:0; font-size:0.94rem;">
            Screen concentration slashes blink rate by 66% and locks your eye’s focusing muscle in continuous contraction—triggering brow tension and mental fatigue.
          </p>
          <div class="card-solution">Bflow Fix → Polite 20-20-20 horizon reset right when your sprint ends.</div>
        </div>

        <div class="card card-hover">
          <span class="pill pill-orange">🧠 Prefrontal Load</span>
          <div class="stat-value">40-Task Cortisol Spike</div>
          <p style="color:var(--text-secondary); margin:0; font-size:0.94rem;">
            Opening a backlog of 40 overdue items floods working memory with threat signals, causing procrastination and afternoon decision paralysis.
          </p>
          <div class="card-solution">Bflow Fix → 3-Bucket Focus Queue capping Today at 1–3 clear priorities.</div>
        </div>
      </div>
    </div>
  </section>

  <!-- 3. 6-Card Bento Feature Suite -->
  <section class="section section-alt" id="features">
    <div class="container">
      <div class="section-header">
        <span class="pill pill-teal">TACTILE MACOS STUDIO</span>
        <h2 class="section-title">Everything You Need for Sustainable High Output</h2>
        <p class="section-sub">
          Crafted natively for macOS so deep work, task clarity, and physical recovery live in one calm place.
        </p>
      </div>

      <div class="bento-grid">
        <div class="card card-hover bento-6">
          <div class="icon-box icon-teal">⏱️</div>
          <h3 style="margin:0 0 8px; font-size:1.3rem;">Bio-Adaptive Pomodoro &amp; Flow Mode</h3>
          <p style="margin:0; color:var(--text-secondary); font-size:0.95rem;">
            Run crisp 25m or 50m sprints, let <strong>Flow Mode</strong> count smoothly past 00:00 when you’re locked in, or switch to a <strong>15m Gentle Block</strong> when your post-lunch energy dips.
          </p>
          <div class="chip-row">
            <span class="mini-chip">15m Gentle</span>
            <span class="mini-chip">25m Standard</span>
            <span class="mini-chip">50m Deep Flow</span>
            <span class="mini-chip">Ambient Rain / Forest / Cafe</span>
          </div>
          <div class="screenshot-showcase">
            <img src="./assets/images/screen-timer.png" alt="Bflow Focus Timer and Focus Orb on macOS" loading="lazy">
          </div>
        </div>

        <div class="card card-hover bento-6">
          <div class="icon-box icon-green">🌿</div>
          <h3 style="margin:0 0 8px; font-size:1.3rem;">1-Tap Body &amp; Eye Recovery Station</h3>
          <p style="margin:0; color:var(--text-secondary); font-size:0.95rem;">
            Turn breaks into effortless physical resets: pour +250 ml into your 8-glass hydration tracker, launch a 20-second horizon eye rest, or follow a desk shoulder stretch.
          </p>
          <div class="chip-row">
            <span class="mini-chip">8 × 250ml Water Log</span>
            <span class="mini-chip">20-20-20 Horizon Overlay</span>
            <span class="mini-chip">Guided Desk Stretch</span>
          </div>
          <div class="screenshot-showcase">
            <img src="./assets/images/screen-health.png" alt="Bflow Body and Recovery Care screen" loading="lazy">
          </div>
        </div>

        <div class="card card-hover bento-4">
          <div class="icon-box icon-orange">🎯</div>
          <h3 style="margin:0 0 8px; font-size:1.18rem;">3-Bucket Energy Focus Queue</h3>
          <p style="margin:0; color:var(--text-secondary); font-size:0.93rem;">
            Replace overwhelming todo lists with <strong>Today’s Deep Focus (1–3 items)</strong>, <strong>Up Next</strong>, and <strong>Light Tasks</strong>—complete with color-coded Project Workspaces and inline micro-steps.
          </p>
        </div>

        <div class="card card-hover bento-4">
          <div class="icon-box icon-teal">🪟</div>
          <h3 style="margin:0 0 8px; font-size:1.18rem;">Floating Mini-Timer &amp; Menu Bar</h3>
          <p style="margin:0; color:var(--text-secondary); font-size:0.93rem;">
            Dock a sleek Always-on-Top Mini-Timer over Xcode, Figma, or PDFs. Start sprints with <code>⌘⇧S</code> or log water &amp; eye rests straight from your macOS Menu Bar.
          </p>
        </div>

        <div class="card card-hover bento-4">
          <div class="icon-box icon-dark">🔒</div>
          <h3 style="margin:0 0 8px; font-size:1.18rem;">100% Private On-Device AI</h3>
          <p style="margin:0; color:var(--text-secondary); font-size:0.93rem;">
            Split complex tasks into small steps, auto-plan around read-only Apple Calendar events, and query local study PDFs—processed 100% on your Mac with zero cloud uploads.
          </p>
        </div>

        <div class="card card-hover bento-12" style="display:grid; grid-template-columns:1fr 1.15fr; gap:28px; align-items:center;">
          <div>
            <span class="pill pill-teal" style="margin-bottom:10px;">PERSONAL RHYTHM INSIGHTS</span>
            <h3 style="margin:0 0 10px; font-size:1.45rem;">See Your Golden Focus Windows—Not Wall-of-Numbers Clutter</h3>
            <p style="margin:0 0 16px; color:var(--text-secondary); font-size:0.96rem;">
              Once you complete a few sessions, Bflow reveals your true peak cognitive hours, focus-to-recovery balance, and gentle personal takeaways. Export raw sessions as CSV anytime, or generate polished PDF summaries with Pro.
            </p>
            <div class="chip-row">
              <span class="mini-chip">Golden Focus Windows</span>
              <span class="mini-chip">Mood &amp; Energy Correlation</span>
              <span class="mini-chip">CSV &amp; PDF Summary Export</span>
            </div>
          </div>
          <div class="screenshot-showcase" style="margin-top:0;">
            <img src="./assets/images/screen-insights.png" alt="Bflow Personal Rhythm Insights on macOS" loading="lazy">
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 4. Tailored Workflows Interactive Tabs -->
  <section class="section" id="workflows">
    <div class="container">
      <div class="section-header">
        <span class="pill pill-teal">BUILT FOR YOUR CRAFT</span>
        <h2 class="section-title">Tailored to How You Work &amp; Study on Mac</h2>
      </div>

      <div class="workflow-tabs" role="tablist">
        <button type="button" class="workflow-tab active" data-wf-tab="devs">💻 Mac Developers &amp; Designers</button>
        <button type="button" class="workflow-tab" data-wf-tab="students">📚 Grad, Med &amp; CS Students</button>
        <button type="button" class="workflow-tab" data-wf-tab="adhd">🌿 ADHD &amp; Burnout-Sensitive Minds</button>
      </div>

      <div class="card">
        <div class="workflow-pane active" data-wf-pane="devs">
          <div>
            <span class="pill pill-teal">ZERO CONTEXT SWITCHING</span>
            <h3 style="font-size:1.55rem; margin:12px 0 10px;">Stay in Deep Architecture Flow Without Burning Out Your Eyes</h3>
            <p style="color:var(--text-secondary); margin:0 0 16px;">
              Keep Bflow’s dark Floating Mini-Timer tucked beside VS Code, Xcode, or Figma. When 50:00 hits mid-commit, <strong>Flow Mode</strong> counts upward silently until you’re ready for a 20-second horizon reset and a glass of water.
            </p>
            <ul class="price-list" style="margin:0;">
              <li>Global <code>⌘⇧S</code> start/pause without touching the mouse</li>
              <li>Smart Plan fits deep coding blocks around Apple Calendar standups</li>
              <li>100% local SQLite—proprietary client tasks never touch a server</li>
            </ul>
          </div>
          <div class="screenshot-showcase" style="margin-top:0;">
            <img src="./assets/images/screen-tasks.png" alt="Bflow Focus Queue for Developers" loading="lazy">
          </div>
        </div>

        <div class="workflow-pane" data-wf-pane="students">
          <div>
            <span class="pill pill-green">HIGH-RETENTION STUDY</span>
            <h3 style="font-size:1.55rem; margin:12px 0 10px;">6 Calm Hours of Active Recall Beats 11 Blurry Library Hours</h3>
            <p style="color:var(--text-secondary); margin:0 0 16px;">
              Index dense lecture PDFs and papers into Bflow’s offline Study Vault, split thesis chapters into 25-minute steps, and protect your eyesight and hydration across multi-week exam marathons.
            </p>
            <ul class="price-list" style="margin:0;">
              <li>Offline PDF study Q&amp;A powered on your Mac</li>
              <li>Built-in Rain, Forest &amp; Cafe acoustic backdrops</li>
              <li>Separate Project Workspaces for each course or lab</li>
            </ul>
          </div>
          <div class="screenshot-showcase" style="margin-top:0;">
            <img src="./assets/images/screen-companion.png" alt="Bflow On-Device AI Study Companion" loading="lazy">
          </div>
        </div>

        <div class="workflow-pane" data-wf-pane="adhd">
          <div>
            <span class="pill pill-orange">COMPASSIONATE MOMENTUM</span>
            <h3 style="font-size:1.55rem; margin:12px 0 10px;">Melt Task Paralysis With 15-Minute Gentle Mode &amp; 3 Priorities</h3>
            <p style="color:var(--text-secondary); margin:0 0 16px;">
              No red overdue badges. No dead virtual trees when you have a low-battery human day. Shrink any scary task into 3 tiny steps in one click, cap Today at 1–3 items, and start with a safe 15-minute Gentle Block.
            </p>
            <ul class="price-list" style="margin:0;">
              <li>1-click AI Task Splitter removes starting ambiguity</li>
              <li>Light Tasks bucket ready for low-energy afternoons</li>
              <li>Body check-in adapts timer pace to how you actually feel</li>
            </ul>
          </div>
          <div class="screenshot-showcase" style="margin-top:0;">
            <img src="./assets/images/screen-timer.png" alt="Bflow 15m Gentle Mode on macOS" loading="lazy">
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 5. From the Bio-Performance Journal (Blog Hub Preview) -->
  <section class="section section-alt">
    <div class="container">
      <div class="section-header-left">
        <div>
          <span class="pill pill-green">THE BIO-PERFORMANCE JOURNAL</span>
          <h2 class="section-title" style="margin-bottom:6px;">Science &amp; Systems for Calm High Output</h2>
          <p class="section-sub">Explore 6 research-backed categories across brain state, focus methods, eye &amp; hydration care, and private Mac workflows.</p>
        </div>
        <a class="btn btn-teal" href="./blog/index.html">Explore All 12 Guides →</a>
      </div>

      <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:26px;">
        ${categories
          .map(
            (c) =>
              `<a class="cat-filter-btn" href="./blog/index.html#cat=${c.slug}">${c.icon} ${esc(c.name)}</a>`
          )
          .join("\n        ")}
      </div>

      <div class="grid-3">
        ${featuredThree.map((p) => renderArticleCard(p, "./blog")).join("\n        ")}
      </div>
    </div>
  </section>

  <!-- 6. Transparent 4-Plan Pricing -->
  <section class="section" id="pricing">
    <div class="container">
      <div class="section-header">
        <span class="pill pill-orange">VALUE-FIRST PRICING</span>
        <h2 class="section-title">Start Free Forever. Upgrade When Ready.</h2>
        <p class="section-sub">
          Zero automatic paywalls on your first day. Core Pomodoro, Mini-Timer, Focus Queue, and Body Care stay free forever.
        </p>
      </div>

      <div class="grid-4">
        <div class="card price-card">
          <div>
            <h3 style="margin:0; font-size:1.2rem;">Bflow Free</h3>
            <p style="font-size:0.84rem; color:var(--text-muted); margin:4px 0 0;">Essential daily harmony</p>
            <div class="price-amount tabular-nums">$0 <span>forever</span></div>
            <ul class="price-list">
              <li>15 / 25 / 50m Pomodoro &amp; Flow Mode</li>
              <li>Floating Mini-Timer &amp; Menu Bar</li>
              <li>8-Glass Water &amp; 20-20-20 Eye Care</li>
              <li>Up to 2 Project Workspaces</li>
              <li>7-Day Insights &amp; 3 AI actions/day</li>
            </ul>
          </div>
          <a class="btn btn-soft" href="#download" data-download-cta>Download Free</a>
        </div>

        <div class="card price-card">
          <div>
            <h3 style="margin:0; font-size:1.2rem;">Pro Monthly</h3>
            <p style="font-size:0.84rem; color:var(--text-muted); margin:4px 0 0;">Flexible month-to-month</p>
            <div class="price-amount tabular-nums">$6.99 <span>/ month</span></div>
            <ul class="price-list">
              <li>Unlimited AI Task Splits &amp; Plans</li>
              <li>Unlimited Project Workspaces</li>
              <li>30-Day Personal Rhythm Insights</li>
              <li>Executive PDF Report Exports</li>
              <li>Study PDF Vault &amp; Custom Profiles</li>
            </ul>
          </div>
          <a class="btn btn-soft" href="#download" data-download-cta>Start Monthly</a>
        </div>

        <div class="card price-card featured">
          <span class="price-badge">SAVE 43% • 7-DAY FREE TRIAL</span>
          <div>
            <h3 style="margin:0; font-size:1.2rem;">Pro Yearly</h3>
            <p style="font-size:0.84rem; color:var(--text-muted); margin:4px 0 0;">Billed $47.99/yr after 7-day trial</p>
            <div class="price-amount tabular-nums">$3.99 <span>/ mo</span></div>
            <ul class="price-list">
              <li><strong>7-day free trial ($0 today)</strong></li>
              <li>Everything in Pro Monthly</li>
              <li>Unlimited On-Device AI &amp; PDF Q&amp;A</li>
              <li>30-Day Insights &amp; PDF Reports</li>
              <li>Cancel anytime in Apple ID</li>
            </ul>
          </div>
          <a class="btn btn-primary" href="#download" data-download-cta>Start 7-Day Free Trial</a>
        </div>

        <div class="card price-card">
          <div>
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <h3 style="margin:0; font-size:1.2rem;">Pro Lifetime</h3>
              <span class="pill pill-teal" style="font-size:0.65rem;">PAY ONCE</span>
            </div>
            <p style="font-size:0.84rem; color:var(--text-muted); margin:4px 0 0;">One-time purchase · Zero bills</p>
            <div class="price-amount tabular-nums">$99.99 <span>once</span></div>
            <ul class="price-list">
              <li>Pay once, own Bflow Pro forever</li>
              <li>All Pro features permanently</li>
              <li>Zero recurring subscriptions</li>
              <li>Full Offline Study PDF Vault</li>
              <li>All future macOS Pro updates</li>
            </ul>
          </div>
          <a class="btn btn-teal" href="#download" data-download-cta>Unlock Lifetime</a>
        </div>
      </div>

      <p style="text-align:center; font-size:0.8rem; color:var(--text-muted); max-width:760px; margin:20px auto 0;">
        Subscriptions are processed securely by Apple via your Apple ID and renew automatically unless cancelled at least 24 hours before the end of the current period. Manage or cancel anytime in App Store Account Settings. <a href="./privacy.html">Privacy Policy</a> · <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" target="_blank" rel="noopener">Apple Standard EULA</a>.
      </p>
    </div>
  </section>

  <!-- 7. Support & FAQ Accordion (#support) -->
  <section class="section section-alt" id="support">
    <div class="container">
      <div class="section-header">
        <span class="pill pill-teal">SUPPORT &amp; FAQ</span>
        <h2 class="section-title">Common Questions &amp; Direct Support</h2>
        <p class="section-sub">
          Need help with macOS setup, purchases, or feature ideas? Email us directly at <a href="mailto:${SUPPORT_EMAIL}" style="font-weight:700;">${SUPPORT_EMAIL}</a> (we reply within 2 business days) or visit the <a href="./support.html" style="font-weight:700;">Support Center</a>.
        </p>
      </div>

      <div class="faq-list">
        ${faqs
          .map(
            (f, idx) => `<details class="faq-item" ${idx === 0 ? "open" : ""}>
          <summary>${esc(f.q)}</summary>
          <p>${esc(f.a)}</p>
        </details>`
          )
          .join("\n        ")}
      </div>
    </div>
  </section>
</main>

${renderFooter({ relRoot: "." })}
</body>
</html>`;

  fs.writeFileSync(path.join(SITE_ROOT, "index.html"), html, "utf8");
  console.log("✓ Built index.html");
}

// ── 2. Build Blog Hub (`blog/index.html`) ────────────────────────────────────
function buildBlogHub() {
  const featured = posts.find((p) => p.featured) || posts[0];
  const catCounts = Object.fromEntries(
    categories.map((c) => [c.slug, posts.filter((p) => p.category === c.slug).length])
  );

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "The Bflow Bio-Performance Journal",
    url: `${SITE_ORIGIN}/blog/index.html`,
    description:
      "Science-backed guides on cognitive state optimization, Pomodoro deep work methods, 20-20-20 eye & hydration physiology, ADHD workflows, and private macOS mastery."
  };

  const html = `${renderHead({
    title: "Bio-Performance Journal (Blog) — Bflow Focus, Body State & Deep Work Science",
    description:
      "Actionable science and practical playbooks on brain state optimization, Pomodoro cadences, 20-20-20 eye & hydration care, burnout recovery, and private macOS workflows.",
    canonicalPath: "/blog/index.html",
    relRoot: "..",
    jsonLd: [blogSchema]
  })}
<body>
${renderHeader({ active: "blog", relRoot: ".." })}

<main>
  <section class="blog-hero">
    <div class="container">
      <span class="pill pill-teal">🌿 THE BFLOW BIO-PERFORMANCE JOURNAL</span>
      <h1 class="section-title" style="max-width:780px; margin:14px auto 12px; font-size:clamp(2.1rem, 4vw, 3.1rem);">
        Science-Backed Focus, Body State &amp; Calm High Output.
      </h1>
      <p class="section-sub" style="max-width:680px; margin:0 auto;">
        Actionable research and field-tested methods across neuroscience, adaptive Pomodoro systems, eye &amp; hydration physiology, neurodivergent pacing, and private macOS workflows.
      </p>

      <div class="search-box-wrap">
        <span class="search-icon">🔍</span>
        <input id="blog-search-input" class="search-input" type="search" placeholder="Search ultradian cycles, 20-20-20 eye care, ADHD, Pomodoro, PDF AI...">
      </div>

      <div class="category-bar" role="tablist" aria-label="Article categories">
        <button type="button" class="cat-filter-btn active" data-cat-filter="all">All Guides (${posts.length})</button>
        ${categories
          .map(
            (c) =>
              `<button type="button" class="cat-filter-btn" data-cat-filter="${c.slug}">${c.icon} ${esc(c.name)} (${catCounts[c.slug]})</button>`
          )
          .join("\n        ")}
      </div>
    </div>
  </section>

  <section style="padding-bottom:64px;">
    <div class="container">
      <!-- Featured Study Hero Card -->
      <div class="featured-study">
        <div>
          <span class="pill pill-dark">FEATURED RESEARCH • ${featured.readMinutes} MIN READ</span>
          <h2 style="font-size:clamp(1.65rem, 2.8vw, 2.25rem); line-height:1.18; margin:14px 0 14px; letter-spacing:-0.025em;">
            <a href="./${featured.slug}.html" style="color:#ffffff;">${esc(featured.title)}</a>
          </h2>
          <p style="color:rgba(244,255,252,0.82); font-size:1rem; margin:0 0 22px;">
            ${esc(featured.excerpt)}
          </p>
          <a class="btn btn-primary" href="./${featured.slug}.html">Read Flagship Study →</a>
        </div>
        <div class="screenshot-showcase" style="margin-top:0; border-color:rgba(94,234,212,0.3);">
          <img src="../assets/images/screen-health.png" alt="Bflow Hydration and 20-20-20 Eye Care" loading="lazy">
        </div>
      </div>

      <!-- 6 Core Domain Pillars Overview -->
      <div style="margin-bottom:48px;">
        <div style="display:flex; justify-content:space-between; align-items:baseline; margin-bottom:18px; flex-wrap:wrap; gap:8px;">
          <h2 style="font-size:1.45rem; margin:0; letter-spacing:-0.02em;">Explore by Bio-Performance Domain</h2>
          <span style="font-size:0.86rem; color:var(--text-muted);">Click any pillar to filter guides</span>
        </div>
        <div class="grid-3">
          ${categories
            .map(
              (c) => `<div class="card card-hover" style="padding:22px; cursor:pointer;" onclick="document.querySelector('[data-cat-filter=\\'${c.slug}\\']').click(); document.getElementById('articles-grid-anchor').scrollIntoView({behavior:'smooth'});">
            <div class="icon-box ${c.iconClass}" style="margin-bottom:10px;">${c.icon}</div>
            <h3 style="margin:0 0 6px; font-size:1.1rem;">${esc(c.name)}</h3>
            <p style="margin:0 0 12px; font-size:0.88rem; color:var(--text-secondary);">${esc(c.description)}</p>
            <span class="read-more-link">View ${catCounts[c.slug]} guides →</span>
          </div>`
            )
            .join("\n          ")}
        </div>
      </div>

      <!-- Filterable 12-Article Grid -->
      <div id="articles-grid-anchor" style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; flex-wrap:wrap; gap:10px;">
        <h2 style="font-size:1.55rem; margin:0; letter-spacing:-0.02em;">Research &amp; Practical Playbooks</h2>
        <span id="blog-results-count" style="font-size:0.88rem; font-weight:600; color:var(--text-muted);">Showing ${posts.length} articles</span>
      </div>

      <div class="grid-3">
        ${posts.map((p) => renderArticleCard(p, ".")).join("\n        ")}
      </div>

      <div id="blog-empty-state" class="card" style="display:none; text-align:center; padding:44px 24px; margin-top:20px;">
        <div style="font-size:2rem; margin-bottom:8px;">🌿</div>
        <h3 style="margin:0 0 6px;">No matching articles found</h3>
        <p style="color:var(--text-secondary); margin:0;">Try clearing your search or selecting "All Guides" above.</p>
      </div>

      <!-- Bottom Web-to-Mac Banner -->
      <div class="card" style="margin-top:52px; background:linear-gradient(135deg, #062320, #0a3631); color:#ffffff; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:20px; padding:32px 36px;">
        <div>
          <span class="pill pill-dark" style="margin-bottom:8px;">PUT THE SCIENCE ON AUTOPILOT</span>
          <h3 style="margin:0 0 6px; font-size:1.45rem; color:#ffffff;">Ready to Sync Deep Work With Your Body State?</h3>
          <p style="margin:0; color:rgba(244,255,252,0.8); font-size:0.95rem;">Try Bflow free on macOS—no account, no cloud tracking, 100% local on your Mac.</p>
        </div>
        <a class="btn btn-primary" href="#download" data-download-cta> Download Bflow Free</a>
      </div>
    </div>
  </section>
</main>

${renderFooter({ relRoot: ".." })}
</body>
</html>`;

  fs.writeFileSync(path.join(SITE_ROOT, "blog/index.html"), html, "utf8");
  console.log("✓ Built blog/index.html");
}

// ── 3. Build Individual SEO Article Pages (`blog/<slug>.html`) ───────────────
function buildArticlePages() {
  for (const post of posts) {
    const cat = catMap[post.category];
    const related = posts
      .filter((p) => p.slug !== post.slug)
      .sort((a, b) => (b.category === post.category) - (a.category === post.category))
      .slice(0, 3);

    const articleSchema = {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: post.title,
      description: post.excerpt,
      datePublished: post.publishedAt,
      dateModified: post.publishedAt,
      author: {
        "@type": "Organization",
        name: "Bflow Bio-Performance Lab",
        url: `${SITE_ORIGIN}/`
      },
      publisher: {
        "@type": "Organization",
        name: "Bflow",
        logo: {
          "@type": "ImageObject",
          url: `${SITE_ORIGIN}/assets/images/logo.png`
        }
      },
      mainEntityOfPage: `${SITE_ORIGIN}/blog/${post.slug}.html`
    };

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: post.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a }
      }))
    };

    const sectionsHtml = post.sections
      .map((sec) => {
        const paras = sec.paragraphs
          .map((p) => `<p>${esc(p).replace(/\n/g, "<br>")}</p>`)
          .join("\n          ");

        const spotlight = sec.spotlight
          ? `<div class="science-spotlight">
            <strong class="spot-label">🔬 ${esc(sec.spotlight.label)}</strong>
            <p style="margin:0; font-size:0.95rem; color:var(--text-primary);">${esc(sec.spotlight.text)}</p>
          </div>`
          : "";

        const table = sec.comparisonTable
          ? `<div class="compare-table-wrap">
            <table class="compare-table">
              <thead>
                <tr>${sec.comparisonTable.headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr>
              </thead>
              <tbody>
                ${sec.comparisonTable.rows
                  .map(
                    (row) =>
                      `<tr>${row.map((cell, ci) => `<td style="${ci === 0 ? "font-weight:700;" : ""}">${esc(cell)}</td>`).join("")}</tr>`
                  )
                  .join("\n                ")}
              </tbody>
            </table>
          </div>`
          : "";

        return `<section>
          <h2 id="${esc(sec.id)}">${esc(sec.heading)}</h2>
          ${paras}
          ${spotlight}
          ${table}
        </section>`;
      })
      .join("\n\n        ");

    const html = `${renderHead({
      title: `${post.title} — Bflow Bio-Performance Journal`,
      description: post.excerpt,
      canonicalPath: `/blog/${post.slug}.html`,
      relRoot: "..",
      jsonLd: [articleSchema, faqSchema]
    })}
<body>
<div class="reading-progress" id="reading-progress"></div>
${renderHeader({ active: "blog", relRoot: ".." })}

<main class="container">
  <header class="article-header">
    <div class="breadcrumb">
      <a href="./index.html">Blog</a> &nbsp;/&nbsp;
      <a href="./index.html#cat=${cat.slug}">${esc(cat.name)}</a>
    </div>
    <span class="pill ${cat.pillClass}">${cat.icon} ${esc(cat.name)} • ${post.readMinutes} MIN READ</span>
    <h1 class="article-h1">${esc(post.title)}</h1>

    <div class="author-bar">
      <div style="display:flex; align-items:center; gap:10px; font-size:0.88rem; color:var(--text-secondary);">
        <img src="../assets/images/logo.png" alt="Bflow" width="28" height="28" style="border-radius:8px;">
        <span><strong>Bflow Bio-Performance Lab</strong> · Published ${esc(post.publishedAt)}</span>
      </div>
      <button type="button" class="btn btn-soft btn-sm" data-copy-url>🔗 Copy Article Link</button>
    </div>

    <div class="tldr-card">
      <h2>⚡ TL;DR — Key Takeaways</h2>
      <ul>
        ${post.tldr.map((b) => `<li>${esc(b)}</li>`).join("\n        ")}
      </ul>
    </div>
  </header>

  <div class="article-layout">
    <!-- Left Sticky TOC + macOS Try Card -->
    <aside class="article-sidebar">
      <nav class="toc-card" aria-label="Table of contents">
        <div class="toc-title">On This Page</div>
        <ul class="toc-list">
          ${post.sections
            .map(
              (sec, idx) =>
                `<li><a href="#${esc(sec.id)}" class="${idx === 0 ? "active" : ""}">${esc(sec.heading)}</a></li>`
            )
            .join("\n          ")}
          <li><a href="#faq">Frequently Asked Questions</a></li>
        </ul>
      </nav>

      <div class="sidebar-cta-card">
        <span class="pill pill-dark" style="margin-bottom:10px;">100% ON-DEVICE MAC APP</span>
        <div style="width:74px; height:74px; border-radius:50%; border:5px solid #2dd4bf; margin:6px auto 12px; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:1.05rem;" class="tabular-nums">
          25:00
        </div>
        <div style="font-weight:800; font-size:1.05rem; margin-bottom:6px;">Try Bflow on macOS</div>
        <p style="font-size:0.82rem; color:rgba(244,255,252,0.78); margin:0 0 14px;">
          Automate calm Pomodoro sprints, 1-tap hydration &amp; 20-20-20 eye resets.
        </p>
        <a class="btn btn-primary btn-sm" style="width:100%;" href="#download" data-download-cta> Download Free</a>
      </div>
    </aside>

    <!-- Main Scientific & Practical Prose -->
    <article class="prose">
      ${sectionsHtml}

      <!-- Product-Led Callout -->
      <div class="product-callout">
        <span class="pill pill-teal">${esc(post.productCallout.badge)}</span>
        <h3 style="margin:10px 0 8px; font-size:1.35rem;">${esc(post.productCallout.title)}</h3>
        <p style="margin:0 0 14px; font-size:0.96rem; color:var(--text-secondary);">
          ${esc(post.productCallout.description)}
        </p>
        <div class="chip-row" style="margin:0 0 18px;">
          ${post.productCallout.pills.map((pl) => `<span class="mini-chip">✓ ${esc(pl)}</span>`).join("\n          ")}
        </div>
        <a class="btn btn-primary btn-sm" href="#download" data-download-cta> Try Bflow Free on macOS</a>
      </div>

      <section>
        <h2 id="faq">Frequently Asked Questions</h2>
        <div class="faq-list" style="margin-top:14px;">
          ${post.faqs
            .map(
              (f, idx) => `<details class="faq-item" ${idx === 0 ? "open" : ""}>
            <summary>${esc(f.q)}</summary>
            <p>${esc(f.a)}</p>
          </details>`
            )
            .join("\n          ")}
        </div>
      </section>
    </article>
  </div>

  <!-- Related Articles -->
  <section style="padding:16px 0 56px; border-top:1px solid var(--border-subtle);">
    <div style="display:flex; justify-content:space-between; align-items:center; margin:28px 0 22px; flex-wrap:wrap; gap:10px;">
      <h2 style="margin:0; font-size:1.5rem; letter-spacing:-0.02em;">Related Bio-Performance Guides</h2>
      <a class="read-more-link" href="./index.html">View all ${posts.length} guides →</a>
    </div>
    <div class="grid-3">
      ${related.map((r) => renderArticleCard(r, ".")).join("\n      ")}
    </div>
  </section>
</main>

${renderFooter({ relRoot: ".." })}
</body>
</html>`;

    fs.writeFileSync(path.join(SITE_ROOT, `blog/${post.slug}.html`), html, "utf8");
  }
  console.log(`✓ Built ${posts.length} individual SEO article pages in blog/`);
}

// ── 4. Build Privacy Policy (`privacy.html` — 100% ASC Legal Copy Intact!) ───
function buildPrivacyPage() {
  const html = `${renderHead({
    title: "Privacy Policy — Bflow for macOS (Data Not Collected)",
    description:
      "Bflow does not collect your data. Everything you create in Bflow stays locally on your Mac—no account, no analytics, no advertising, and no tracking.",
    canonicalPath: "/privacy.html",
    relRoot: "."
  })}
<body>
${renderHeader({ active: "privacy", relRoot: "." })}

<main class="legal-main">
  <div class="legal-card">
    <span class="pill pill-teal">🔒 APP STORE PRIVACY: DATA NOT COLLECTED</span>
    <h1>Privacy Policy</h1>
    <p style="color:var(--text-muted); font-size:0.92rem; margin:0 0 20px;">
      Effective date: December 3, 2026 · Applies to Bflow for macOS
    </p>

    <div class="tldr-card" style="margin-top:0;">
      <p style="margin:0; font-size:1.04rem;">
        Short version: <strong>Bflow does not collect your data.</strong> Everything you create in Bflow stays on your Mac. There is no account, no analytics, no advertising and no tracking.
      </p>
    </div>

    <h2>1. Data stored on your Mac</h2>
    <p>Bflow stores the following only in its sandboxed container on your Mac (a local SQLite database and app preferences):</p>
    <ul>
      <li>Tasks, steps, notes, projects and attachments you add</li>
      <li>Focus sessions, breaks, daily goals and streaks</li>
      <li>Water, eye-rest, stretch and energy/mood check-ins you log</li>
      <li>Conversations with Bflow Assistant and study documents you index</li>
      <li>Settings such as your display name, work profiles and theme</li>
    </ul>
    <p>The developer never receives or has access to this data. It is not synced to any server.</p>

    <h2>2. Bflow Assistant (on-device AI)</h2>
    <p>Bflow Assistant runs entirely on your Mac. Your prompts, tasks, documents and images are processed locally and are never sent to the developer or to any AI provider. The optional model file is downloaded once, when you choose to, from Hugging Face (huggingface.co). As with any download, Hugging Face can see your IP address for that request; Bflow sends no other information with it.</p>

    <h2>3. Apple Calendar (optional)</h2>
    <p>If you connect Apple Calendar, Bflow reads your events (read-only) through macOS to show them next to your focus blocks and to plan around your meetings. Events are read on demand on your Mac; Bflow does not modify them and does not send them anywhere. You can revoke access at any time in System Settings → Privacy &amp; Security → Calendars.</p>

    <h2>4. Notifications</h2>
    <p>Reminders and session alerts are local macOS notifications scheduled on your Mac. No push service is used.</p>

    <h2>5. Purchases</h2>
    <p>Subscriptions and the lifetime purchase are processed by Apple through the App Store. The developer does not receive your name, email or payment details. Bflow only checks with the App Store whether a purchase is active. Apple's handling of this data is described in <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener">Apple's Privacy Policy</a>.</p>

    <h2>6. Exports</h2>
    <p>CSV and PDF exports are created on your Mac and saved only where you choose. What you do with exported files is up to you.</p>

    <h2>7. What Bflow does not do</h2>
    <ul>
      <li>No account or sign-in</li>
      <li>No analytics, crash-reporting or advertising SDKs</li>
      <li>No tracking across apps or websites, and no data sale or sharing</li>
    </ul>

    <h2>8. Deleting your data</h2>
    <p>Because all data is local, you control it. Delete individual items inside Bflow, or remove everything by deleting the app and the folder <code>~/Library/Containers/com.flp.bflow</code>.</p>

    <h2>9. Children</h2>
    <p>Bflow is a general productivity app and is not directed to children under 13. It collects no personal information from anyone.</p>

    <h2>10. Your rights (GDPR / CCPA)</h2>
    <p>Since the developer does not collect or process your personal data, there is no personal data held by us to access, correct, export or delete. If you have questions, contact us below.</p>

    <h2>11. Changes</h2>
    <p>If this policy changes, the new version will be posted on this page with a new effective date.</p>

    <h2>12. Contact</h2>
    <p>Email: <a href="mailto:${SUPPORT_EMAIL}" style="font-weight:700;">${SUPPORT_EMAIL}</a></p>
  </div>
</main>

${renderFooter({ relRoot: "." })}
</body>
</html>`;

  fs.writeFileSync(path.join(SITE_ROOT, "privacy.html"), html, "utf8");
  console.log("✓ Built privacy.html (100% App Store Connect compliant)");
}

// ── 5. Build Dedicated Support Hub (`support.html` + `404.html`) ─────────────
function buildSupportAnd404() {
  const supportHtml = `${renderHead({
    title: "Bflow Support & macOS Setup Guide",
    description:
      "Official Bflow for macOS support, troubleshooting, purchase restoration, Apple Calendar permissions, and direct contact.",
    canonicalPath: "/support.html",
    relRoot: "."
  })}
<body>
${renderHeader({ active: "support", relRoot: "." })}

<main class="legal-main">
  <div class="legal-card">
    <span class="pill pill-green"> OFFICIAL MACOS SUPPORT</span>
    <h1>Bflow Support Center</h1>
    <p style="font-size:1.05rem; color:var(--text-secondary); margin:8px 0 22px;">
      Bflow is a calm, private focus timer for macOS combining Pomodoro focus blocks, body-care breaks, and an on-device assistant.
    </p>

    <div class="tldr-card" style="margin-top:0;">
      <h2>✉️ Direct Contact</h2>
      <p style="margin:0;">
        Questions, bug reports, or feature ideas: <a href="mailto:${SUPPORT_EMAIL}" style="font-weight:700;">${SUPPORT_EMAIL}</a>.<br>
        We read every message and typically reply within <strong>2 business days</strong>. You can also connect with us at <strong>${SOCIAL_HANDLE}</strong> on YouTube, Instagram, TikTok, and Facebook.
      </p>
    </div>

    <h2>Common Questions &amp; Troubleshooting</h2>

    <h3>Where is my data stored?</h3>
    <p>Strictly on your Mac inside <code>~/Library/Containers/com.flp.bflow</code>. Nothing is uploaded to external servers. Read the full <a href="./privacy.html">Privacy Policy</a>.</p>

    <h3>How do I restore my Bflow Pro purchase?</h3>
    <p>Open Bflow → <strong>Settings</strong> (bottom-left of the sidebar) → <strong>Membership</strong> → click <strong>Restore Purchases</strong> while signed into the Mac App Store with the same Apple ID used for your purchase.</p>

    <h3>How do I manage or cancel a subscription?</h3>
    <p>Open macOS <strong>System Settings</strong> → click your <strong>Apple ID</strong> name → <strong>Media &amp; Purchases</strong> → <strong>Subscriptions</strong> (or open the Mac App Store app → click your profile → Subscriptions).</p>

    <h3>Apple Calendar events don't show up</h3>
    <p>Open macOS <strong>System Settings → Privacy &amp; Security → Calendars</strong> and grant Bflow Full Access, then click <strong>Connect Calendar</strong> inside Bflow's Calendar screen. Calendar access is strictly local and read-only.</p>

    <h3>How does the optional 1.9 GB AI model work?</h3>
    <p>Bflow's built-in smart engine works offline immediately with zero downloads. If you choose to download the optional language model inside the <strong>AI Companion</strong> screen for richer answers and PDF study Q&amp;A, the weights are stored locally on your Mac and can be removed anytime.</p>

    <h3>Keyboard shortcuts &amp; Launch at Login</h3>
    <ul>
      <li><strong>Start / Pause Focus Timer globally:</strong> <code>⌘⇧S</code> (Cmd + Shift + S)</li>
      <li><strong>Switch to Floating Mini-Timer:</strong> Click <strong>Mini</strong> in the top bar of the Timer screen</li>
      <li><strong>Launch at macOS Login:</strong> Toggle in Bflow → Settings, or in macOS System Settings → General → Login Items</li>
    </ul>

    <h2>Legal Links</h2>
    <ul>
      <li><a href="./privacy.html">Privacy Policy (Data Not Collected)</a></li>
      <li><a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" target="_blank" rel="noopener">Terms of Use (Apple Standard EULA)</a></li>
    </ul>
  </div>
</main>

${renderFooter({ relRoot: "." })}
</body>
</html>`;

  const notFoundHtml = `${renderHead({
    title: "Page Not Found — Bflow",
    description: "Return to Bflow's macOS Focus Timer & Bio-Performance Journal.",
    canonicalPath: "/404.html",
    relRoot: "."
  })}
<body>
${renderHeader({ active: "", relRoot: "." })}
<main class="legal-main" style="text-align:center;">
  <div class="legal-card">
    <div style="font-size:2.6rem; margin-bottom:10px;">🌿</div>
    <h1>Take a Calm Breath — Page Not Found</h1>
    <p style="color:var(--text-secondary); max-width:460px; margin:10px auto 24px;">
      The link you followed may have moved. Head back to the Bflow workspace or explore our science-backed focus guides.
    </p>
    <div style="display:flex; justify-content:center; gap:12px; flex-wrap:wrap;">
      <a class="btn btn-primary" href="./index.html">← Back to Bflow Home</a>
      <a class="btn btn-soft" href="./blog/index.html">Read the Blog</a>
    </div>
  </div>
</main>
${renderFooter({ relRoot: "." })}
</body>
</html>`;

  fs.writeFileSync(path.join(SITE_ROOT, "support.html"), supportHtml, "utf8");
  fs.writeFileSync(path.join(SITE_ROOT, "404.html"), notFoundHtml, "utf8");
  console.log("✓ Built support.html & 404.html");
}

// ── 6. Build `sitemap.xml`, `rss.xml`, and `robots.txt` ──────────────────────
function buildSeoFeeds() {
  const today = "2026-12-06";
  const urls = [
    { loc: `${SITE_ORIGIN}/`, priority: "1.0", lastmod: today },
    { loc: `${SITE_ORIGIN}/blog/index.html`, priority: "0.9", lastmod: today },
    { loc: `${SITE_ORIGIN}/support.html`, priority: "0.7", lastmod: today },
    { loc: `${SITE_ORIGIN}/privacy.html`, priority: "0.6", lastmod: "2026-12-03" },
    ...posts.map((p) => ({
      loc: `${SITE_ORIGIN}/blog/${p.slug}.html`,
      priority: "0.8",
      lastmod: p.publishedAt
    }))
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Bflow Bio-Performance Journal</title>
    <link>${SITE_ORIGIN}/blog/index.html</link>
    <description>Science-backed guides on brain state, Pomodoro deep work methods, 20-20-20 eye &amp; hydration physiology, and private macOS workflows.</description>
    <language>en-us</language>
${posts
  .map(
    (p) => `    <item>
      <title>${esc(p.title)}</title>
      <link>${SITE_ORIGIN}/blog/${p.slug}.html</link>
      <guid>${SITE_ORIGIN}/blog/${p.slug}.html</guid>
      <pubDate>${new Date(p.publishedAt + "T09:00:00Z").toUTCString()}</pubDate>
      <description>${esc(p.excerpt)}</description>
    </item>`
  )
  .join("\n")}
  </channel>
</rss>
`;

  const robots = `User-agent: *
Allow: /

Sitemap: ${SITE_ORIGIN}/sitemap.xml
`;

  fs.writeFileSync(path.join(SITE_ROOT, "sitemap.xml"), sitemap, "utf8");
  fs.writeFileSync(path.join(SITE_ROOT, "rss.xml"), rss, "utf8");
  fs.writeFileSync(path.join(SITE_ROOT, "robots.txt"), robots, "utf8");
  console.log("✓ Built sitemap.xml, rss.xml & robots.txt");
}

buildLandingPage();
buildBlogHub();
buildArticlePages();
buildPrivacyPage();
buildSupportAnd404();
buildSeoFeeds();
console.log("🎉 Bflow official website & 12-article SEO Blog Hub generated successfully!");
