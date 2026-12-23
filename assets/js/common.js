// Zero-dependency vanilla JS for navbar, publication drawers, BibTeX copy, author expansion, and filtering.
document.addEventListener("DOMContentLoaded", () => {
  // 1. Accessible mobile navbar toggle
  const navToggle = document.getElementById("navbar-toggler");
  const navCollapse = document.getElementById("navbarNav");
  if (navToggle && navCollapse) {
    const setNavOpen = (open) => {
      navCollapse.classList.toggle("show", open);
      navToggle.classList.toggle("collapsed", !open);
      navToggle.setAttribute("aria-expanded", String(open));
    };

    navToggle.addEventListener("click", () => {
      const isOpen = navCollapse.classList.contains("show");
      setNavOpen(!isOpen);
    });

    navCollapse.querySelectorAll("a.nav-link").forEach((link) => {
      link.addEventListener("click", () => setNavOpen(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && navCollapse.classList.contains("show")) {
        setNavOpen(false);
        navToggle.focus();
      }
    });
  }

  // 2. Expand/collapse remaining authors
  document.querySelectorAll(".more-authors-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
      btn.textContent = expanded ? btn.dataset.less : btn.dataset.more;
    });
  });

  // 3. Toggle Abstract & BibTeX drawers
  document.querySelectorAll(".js-toggle-panel").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".pub-card");
      if (!card) return;
      const panelType = btn.dataset.panel;
      const targetPanel = card.querySelector(`.pub-drawer--${panelType}`);
      if (!targetPanel) return;

      const isOpening = targetPanel.hidden;

      // Close sibling drawers in the same card
      card.querySelectorAll(".pub-drawer").forEach((drawer) => {
        drawer.hidden = true;
      });
      card.querySelectorAll(".js-toggle-panel").forEach((b) => {
        b.setAttribute("aria-expanded", "false");
        b.classList.remove("is-active");
      });

      if (isOpening) {
        targetPanel.hidden = false;
        btn.setAttribute("aria-expanded", "true");
        btn.classList.add("is-active");
      }
    });
  });

  // 4. One-click Copy BibTeX (supports both card drawer and detail page)
  document.querySelectorAll(".copy-bibtex-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const container = btn.closest(".pub-drawer--bibtex, .pub-detail-section");
      const code = container ? container.querySelector("code") : null;
      if (!code) return;
      const text = code.textContent.trim();

      let copied = false;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(text);
          copied = true;
        } catch {
          copied = false;
        }
      }

      if (!copied) {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try {
          copied = document.execCommand("copy");
        } catch {
          copied = false;
        }
        document.body.removeChild(ta);
      }

      if (copied) {
        const label = btn.querySelector("span");
        const icon = btn.querySelector("i");
        btn.classList.add("copied");
        if (label) label.textContent = "Copied!";
        if (icon) icon.className = "fa-solid fa-check";
        window.setTimeout(() => {
          btn.classList.remove("copied");
          if (label) label.textContent = "Copy";
          if (icon) icon.className = "fa-regular fa-copy";
        }, 1800);
      }
    });
  });

  // 5. Interactive publication topic filter & live search (/publications/)
  const archiveRoot = document.querySelector(".publications--archive");
  if (archiveRoot) {
    const searchInput = document.getElementById("pub-search");
    const chips = Array.from(archiveRoot.querySelectorAll(".filter-chip"));
    const countEl = document.getElementById("pub-count");
    const emptyEl = document.getElementById("pub-empty");
    const resetBtn = document.getElementById("pub-reset-btn");
    const items = Array.from(archiveRoot.querySelectorAll("ol.bibliography > li"));
    const yearLists = Array.from(archiveRoot.querySelectorAll("ol.bibliography"));

    let activeTag = "all";

    const updateFilter = () => {
      const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
      let visibleCount = 0;

      items.forEach((li) => {
        const card = li.querySelector(".pub-card");
        if (!card) return;
        const tags = (card.dataset.tags || "").split(/\s+/).filter(Boolean);
        const searchBlob = card.dataset.search || "";
        const matchesTag = activeTag === "all" || tags.includes(activeTag);
        const matchesQuery = !query || searchBlob.includes(query);
        const visible = matchesTag && matchesQuery;
        li.classList.toggle("is-hidden", !visible);
        if (visible) visibleCount++;
      });

      // Hide year headings whose lists have zero visible entries
      yearLists.forEach((ol) => {
        const hasVisible = Array.from(ol.children).some((li) => !li.classList.contains("is-hidden"));
        ol.classList.toggle("is-hidden", !hasVisible);
        const prev = ol.previousElementSibling;
        if (prev && prev.matches("h2.bibliography")) {
          prev.classList.toggle("is-hidden", !hasVisible);
        }
      });

      if (countEl) {
        countEl.textContent =
          visibleCount === items.length
            ? `${items.length} entries`
            : `${visibleCount} of ${items.length} entries`;
      }

      if (emptyEl) {
        emptyEl.hidden = visibleCount > 0;
      }
    };

    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        activeTag = chip.dataset.filter || "all";
        chips.forEach((c) => {
          const isCurrent = c === chip;
          c.classList.toggle("is-active", isCurrent);
          c.setAttribute("aria-pressed", String(isCurrent));
        });
        updateFilter();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", updateFilter);
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        activeTag = "all";
        if (searchInput) searchInput.value = "";
        chips.forEach((c) => {
          const isAll = c.dataset.filter === "all";
          c.classList.toggle("is-active", isAll);
          c.setAttribute("aria-pressed", String(isAll));
        });
        updateFilter();
      });
    }

    updateFilter();
  }
});
