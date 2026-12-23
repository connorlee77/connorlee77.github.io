// Initialize medium-zoom without jQuery.
document.addEventListener("DOMContentLoaded", () => {
  if (typeof mediumZoom === "undefined") return;
  const bg = getComputedStyle(document.documentElement).getPropertyValue("--global-bg-color").trim();
  window.medium_zoom = mediumZoom("[data-zoomable]", {
    background: bg ? `${bg}ee` : "rgba(0, 0, 0, 0.85)",
    margin: 24,
  });
});
