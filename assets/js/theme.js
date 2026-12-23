// Loaded synchronously in <head> to prevent flash of wrong theme.
(() => {
  const STORAGE_KEY = "theme";

  const getSystemTheme = () =>
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

  const getSavedTheme = () => {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return value === "dark" || value === "light" ? value : null;
    } catch {
      return null;
    }
  };

  const updateSyntaxHighlight = (theme) => {
    const lightSheet = document.getElementById("highlight_theme_light");
    const darkSheet = document.getElementById("highlight_theme_dark");
    if (!lightSheet || !darkSheet) return;
    if (theme === "dark") {
      lightSheet.media = "none";
      darkSheet.media = "";
    } else {
      darkSheet.media = "none";
      lightSheet.media = "";
    }
  };

  const applyTheme = (theme, persist = false) => {
    document.documentElement.setAttribute("data-theme", theme);
    updateSyntaxHighlight(theme);

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, theme);
      } catch {
        // Ignore storage errors in restricted contexts.
      }
    }

    const btn = document.getElementById("light-toggle");
    if (btn) {
      const next = theme === "dark" ? "light" : "dark";
      btn.setAttribute("aria-label", `Switch to ${next} theme`);
      btn.setAttribute("title", `Switch to ${next} theme`);
    }

    if (typeof window.medium_zoom !== "undefined") {
      const bg = getComputedStyle(document.documentElement).getPropertyValue("--global-bg-color").trim();
      window.medium_zoom.update({ background: bg ? `${bg}ee` : "rgba(0,0,0,0.85)" });
    }
  };

  // Apply immediately before first paint.
  applyTheme(getSavedTheme() || getSystemTheme(), false);

  // Follow OS theme changes if user has not manually chosen a theme.
  if (window.matchMedia) {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handleSystemChange = (e) => {
      if (!getSavedTheme()) {
        applyTheme(e.matches ? "dark" : "light", false);
      }
    };
    if (mq.addEventListener) {
      mq.addEventListener("change", handleSystemChange);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.getElementById("light-toggle");
    if (!toggle) return;
    const current = document.documentElement.getAttribute("data-theme") || "light";
    toggle.setAttribute("aria-label", `Switch to ${current === "dark" ? "light" : "dark"} theme`);
    toggle.setAttribute("title", `Switch to ${current === "dark" ? "light" : "dark"} theme`);

    toggle.addEventListener("click", () => {
      const active = document.documentElement.getAttribute("data-theme") || "light";
      applyTheme(active === "dark" ? "light" : "dark", true);
    });
  });
})();
