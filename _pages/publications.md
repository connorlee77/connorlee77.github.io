---
layout: page
permalink: /publications/
title: Research
description: Research publications, preprints, Ph.D. thesis, and patents by Connor Lee in robotics, computer vision, thermal perception, aerial robotics, spacecraft autonomy, and human motion prediction.
nav: true
nav_order: 2
---

<!-- _pages/publications.md -->
<div class="publications publications--archive">
  <div class="pub-controls" aria-label="Filter publications">
    <div class="pub-filter-tabs" role="group" aria-label="Filter by topic">
      <button type="button" class="filter-chip is-active" data-filter="all" aria-pressed="true">All</button>
      <button type="button" class="filter-chip" data-filter="thermal" aria-pressed="false">Thermal</button>
      <button type="button" class="filter-chip" data-filter="aerial" aria-pressed="false">Aerial</button>
      <button type="button" class="filter-chip" data-filter="space" aria-pressed="false">Space</button>
      <button type="button" class="filter-chip" data-filter="vision" aria-pressed="false">Vision</button>
      <button type="button" class="filter-chip" data-filter="datasets" aria-pressed="false">Datasets</button>
      <button type="button" class="filter-chip" data-filter="thesis-patent" aria-pressed="false">Thesis &amp; Patents</button>
    </div>

    <div class="pub-search-inline">
      <input
        id="pub-search"
        type="search"
        class="pub-search-input"
        placeholder="Filter publications..."
        aria-label="Filter publications"
        autocomplete="off"
      >
      <span id="pub-count" class="pub-count" aria-live="polite"></span>
    </div>
  </div>

  <p class="pub-equal-note">&#42; indicates equal contribution</p>

  <div id="pub-empty" class="pub-empty" hidden>
    <p>No publications match your current filter.</p>
    <button type="button" id="pub-reset-btn" class="pub-link-btn">Reset</button>
  </div>

  {% bibliography %}
</div>
