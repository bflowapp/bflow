/* ═══════════════════════════════════════════════════════════════════════════
   Bflow Website Interactive Controller (`assets/app.js`)
   - Single-line Mac App Store URL configuration
   - Interactive Hero Focus Orb + Hydration + 20-20-20 Eye Horizon Demo
   - Persona Workflow Switcher
   - Instant Blog Search & 6-Category Filter
   - Reading Progress Bar, Scroll-Spy TOC & Share Link Copy
   ═══════════════════════════════════════════════════════════════════════════ */

window.BFLOW_SITE_CONFIG = {
  // Replace with live Mac App Store URL once approved (e.g. "https://apps.apple.com/app/bflow/idXXXXXXXXXX")
  macAppStoreUrl: "",
  supportEmail: "bflow.support@gmail.com",
  socialHandle: "@getbflow"
};

document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle
  const menuBtn = document.querySelector("[data-mobile-toggle]");
  const navLinks = document.querySelector("[data-nav-links]");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }

  // 2. Smart Mac Download CTA Handler
  const modal = document.getElementById("bflow-download-modal");
  document.querySelectorAll("[data-download-cta]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      if (window.BFLOW_SITE_CONFIG.macAppStoreUrl) {
        btn.setAttribute("href", window.BFLOW_SITE_CONFIG.macAppStoreUrl);
        return;
      }
      if (modal) {
        e.preventDefault();
        modal.classList.add("open");
      }
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => modal && modal.classList.remove("open"));
  });
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("open");
    });
  }

  // 3. Interactive macOS Bflow Hero Simulator
  const orbTimeEl = document.getElementById("sim-orb-time");
  const orbLabelEl = document.getElementById("sim-orb-label");
  const orbWrapEl = document.getElementById("sim-orb-wrap");
  const startBtn = document.getElementById("sim-start-btn");
  const resetBtn = document.getElementById("sim-reset-btn");
  const modeBtns = document.querySelectorAll("[data-sim-minutes]");
  const waterCountEl = document.getElementById("sim-water-count");
  const waterCups = document.querySelectorAll("[data-water-idx]");
  const addWaterBtn = document.getElementById("sim-add-water");
  const eyeBtn = document.getElementById("sim-eye-btn");
  const eyeToast = document.getElementById("sim-eye-toast");
  const eyeCountdownEl = document.getElementById("sim-eye-countdown");

  if (orbTimeEl && startBtn) {
    let baseMinutes = 25;
    let remainingSec = 25 * 60;
    let timerId = null;

    const formatTime = (sec) => {
      const m = Math.floor(sec / 60).toString().padStart(2, "0");
      const s = (sec % 60).toString().padStart(2, "0");
      return `${m}:${s}`;
    };

    const renderTimer = () => {
      orbTimeEl.textContent = formatTime(remainingSec);
    };

    modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        modeBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        baseMinutes = parseInt(btn.getAttribute("data-sim-minutes"), 10);
        const modeName = btn.getAttribute("data-sim-label") || "Standard Flow";
        if (orbLabelEl) orbLabelEl.textContent = modeName;
        if (timerId) {
          clearInterval(timerId);
          timerId = null;
          startBtn.textContent = "▶ Start";
          orbWrapEl && orbWrapEl.classList.remove("running");
        }
        remainingSec = baseMinutes * 60;
        renderTimer();
      });
    });

    startBtn.addEventListener("click", () => {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
        startBtn.textContent = "▶ Resume";
        orbWrapEl && orbWrapEl.classList.remove("running");
      } else {
        startBtn.textContent = "⏸ Pause";
        orbWrapEl && orbWrapEl.classList.add("running");
        timerId = setInterval(() => {
          if (remainingSec > 0) {
            remainingSec -= 1;
            renderTimer();
          }
        }, 1000);
      }
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (timerId) clearInterval(timerId);
        timerId = null;
        remainingSec = baseMinutes * 60;
        startBtn.textContent = "▶ Start";
        orbWrapEl && orbWrapEl.classList.remove("running");
        renderTimer();
      });
    }

    // Interactive Task Checkboxes
    document.querySelectorAll(".sim-task-item input").forEach((chk) => {
      chk.addEventListener("change", () => {
        chk.closest(".sim-task-item").classList.toggle("done", chk.checked);
      });
    });

    // Interactive 8-Glass Hydration Tray
    let glasses = 6;
    const syncWater = () => {
      waterCups.forEach((cup, i) => {
        cup.classList.toggle("filled", i < glasses);
      });
      if (waterCountEl) waterCountEl.textContent = `${glasses}/8 (${glasses * 250} ml)`;
    };
    waterCups.forEach((cup, idx) => {
      cup.addEventListener("click", () => {
        glasses = idx + 1 === glasses ? idx : idx + 1;
        syncWater();
      });
    });
    if (addWaterBtn) {
      addWaterBtn.addEventListener("click", () => {
        glasses = glasses >= 8 ? 1 : glasses + 1;
        syncWater();
      });
    }

    // 20-20-20 Guided Eye Horizon Preview (5s quick demo)
    if (eyeBtn && eyeToast) {
      let eyeInterval = null;
      eyeBtn.addEventListener("click", () => {
        let left = 5;
        eyeCountdownEl.textContent = `${left}s`;
        eyeToast.classList.add("active");
        if (eyeInterval) clearInterval(eyeInterval);
        eyeInterval = setInterval(() => {
          left -= 1;
          if (left <= 0) {
            clearInterval(eyeInterval);
            eyeToast.classList.remove("active");
          } else {
            eyeCountdownEl.textContent = `${left}s`;
          }
        }, 1000);
      });
      eyeToast.addEventListener("click", () => {
        if (eyeInterval) clearInterval(eyeInterval);
        eyeToast.classList.remove("active");
      });
    }
  }

  // 4. Tailored Workflows Switcher
  const wfTabs = document.querySelectorAll("[data-wf-tab]");
  const wfPanes = document.querySelectorAll("[data-wf-pane]");
  wfTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-wf-tab");
      wfTabs.forEach((t) => t.classList.remove("active"));
      wfPanes.forEach((p) => p.classList.toggle("active", p.getAttribute("data-wf-pane") === target));
      tab.classList.add("active");
    });
  });

  // 5. Blog Hub Search & 6-Category Filter (`/blog/`)
  const searchInput = document.getElementById("blog-search-input");
  const catBtns = document.querySelectorAll("[data-cat-filter]");
  const articleCards = document.querySelectorAll("[data-article-card]");
  const countLabel = document.getElementById("blog-results-count");
  const emptyState = document.getElementById("blog-empty-state");

  if (articleCards.length > 0) {
    let activeCat = "all";
    const applyBlogFilter = () => {
      const q = (searchInput ? searchInput.value : "").trim().toLowerCase();
      let shown = 0;
      articleCards.forEach((card) => {
        const cat = card.getAttribute("data-category");
        const text = card.textContent.toLowerCase();
        const matchCat = activeCat === "all" || cat === activeCat;
        const matchQ = !q || text.includes(q);
        const visible = matchCat && matchQ;
        card.style.display = visible ? "flex" : "none";
        if (visible) shown += 1;
      });
      if (countLabel) {
        countLabel.textContent = `Showing ${shown} article${shown === 1 ? "" : "s"}`;
      }
      if (emptyState) {
        emptyState.style.display = shown === 0 ? "block" : "none";
      }
    };

    catBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCat = btn.getAttribute("data-cat-filter");
        catBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        applyBlogFilter();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", applyBlogFilter);
    }

    // Support URL hash category deep-link (e.g. `/blog/index.html#cat=brain-state-science`)
    const hash = window.location.hash;
    if (hash.startsWith("#cat=")) {
      const slug = hash.replace("#cat=", "").trim();
      const targetBtn = document.querySelector(`[data-cat-filter="${slug}"]`);
      if (targetBtn) targetBtn.click();
    }
  }

  // 6. Article Detail: Reading Progress Bar, TOC Scroll-Spy & Copy Link
  const progressBar = document.getElementById("reading-progress");
  const tocLinks = document.querySelectorAll(".toc-list a");
  const headings = Array.from(document.querySelectorAll(".prose h2[id]"));

  if (progressBar) {
    window.addEventListener("scroll", () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
      progressBar.style.width = `${pct}%`;

      if (headings.length > 0 && tocLinks.length > 0) {
        let currentId = headings[0].id;
        for (const h of headings) {
          if (h.getBoundingClientRect().top <= 130) {
            currentId = h.id;
          }
        }
        tocLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
        });
      }
    }, { passive: true });
  }

  const copyBtn = document.querySelector("[data-copy-url]");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        const orig = copyBtn.textContent;
        copyBtn.textContent = "✓ Link Copied";
        setTimeout(() => { copyBtn.textContent = orig; }, 2000);
      } catch (_) {}
    });
  }
});
