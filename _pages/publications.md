---
layout: page
permalink: /publications/
title: Publications
description: Research articles in reverse chronological order.
nav: true
nav_order: 2
---

<style>
  .tp-publications { --pub-accent: #17675e; --pub-line: #cadbd6; }
  html[data-theme="dark"] .tp-publications { --pub-accent: #96dace; --pub-line: #415654; }
  .tp-publications h2.bibliography { text-align: left; font: 500 2rem/1.2 Georgia, serif; letter-spacing: normal; color: var(--pub-accent); border: 0; border-bottom: 2px solid var(--pub-accent); margin: 2rem 0 0; padding: 0 0 .55rem; }
  .tp-publications ol.bibliography { list-style: decimal-leading-zero; padding-left: 2.6rem; margin: 0; }
  .tp-publications ol.bibliography > li { display: list-item; padding: 1.1rem 0 1.1rem .5rem; margin: 0; border-bottom: 1px solid var(--pub-line); }
  .tp-publications li::marker { color: var(--pub-accent); font: 600 .9rem/1.4 monospace; }
  .tp-publications li > .row { margin: 0; gap: .75rem; flex-wrap: nowrap; }
  .tp-publications .row > .abbr:not(:has(*)) { display: none; }
  .tp-publications .row > [id] { flex: 1; max-width: none; min-width: 0; padding: 0; }
  .tp-publications ol.bibliography li .title { font: 600 1.17rem/1.4 Georgia, serif; margin-bottom: .35rem; }
  .tp-publications .author { line-height: 1.55; }
  .tp-publications .author em { color: var(--pub-accent); font-style: normal; font-weight: 700; border: 0; }
  .tp-publications .periodical { margin-top: .25rem; }
  @media (max-width: 575px) {
    .tp-publications ol.bibliography { padding-left: 1.9rem; }
    .tp-publications li > .row { flex-wrap: wrap; }
    .tp-publications .row > [id] { flex-basis: 100%; }
  }
</style>

<!-- Bibsearch Feature -->

{% include bib_search.liquid %}

<div class="publications tp-publications">

{% bibliography %}

</div>
