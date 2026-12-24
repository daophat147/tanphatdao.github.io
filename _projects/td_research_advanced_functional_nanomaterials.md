---
layout: page
title: "Advanced Functional Nanomaterials"
description: "Functionalized MXenes, graphene quantum dots and metal nanoparticles for rationally engineered heterostructures."
permalink: /projects/advanced-functional-nanomaterials/
importance: 1
category: research-portfolio
---

<link rel="stylesheet" href="{{ '/assets/css/td-research-portfolio.css' | relative_url }}">

<div class="td-rp">
<section class="td-detail td-blue" id="advanced-functional-nanomaterials">
<div class="td-cover">
  <div class="td-cover-label">2D MATERIALS &amp; INTERFACES</div>
  <div class="td-motif">MXene / GQDs / AgNPs</div>
</div>

<ul class="td-tags">
  <li>MXene</li>
  <li>Graphene quantum dots</li>
  <li>Heterostructures</li>
</ul>
<h2>Research overview</h2>
<p>My research focuses on the rational design of nanostructured materials with controllable surface chemistry and interfacial electronic coupling. I investigate Ti₃C₂Tₓ MXenes, graphene quantum dots and metallic nanoparticles as complementary building blocks for light harvesting, charge transfer and catalytic performance.</p>
<h2>Research objectives</h2>
<ul>
  <li>Engineer interfaces between two-dimensional materials, quantum dots and plasmonic nanoparticles.</li>
  <li>Identify how surface functionalization, composition and architecture influence electronic structure and stability.</li>
  <li>Develop reusable functional materials for energy and environmental applications.</li>
</ul>
<h2>Methodology</h2>
<ul>
  <li>Materials synthesis, surface functionalization and heterostructure assembly.</li>
  <li>Structural, chemical and optical characterization combined with electrochemical and photoelectrochemical measurements.</li>
  <li>Density functional theory to evaluate electronic states, interfacial charge transfer and adsorption energetics.</li>
</ul>
<div class="td-highlight">
  <h2>Research highlights</h2>
  <ul>
  <li>MXene–GQD–Ag nanoparticle heterostructures for enhanced light utilization.</li>
  <li>Integration of materials chemistry and computational analysis to connect interfaces with catalytic behavior.</li>
</ul>
</div>
<h2>Research outlook</h2>
<p>Extend interface engineering concepts to new catalytic and energy-conversion systems.</p>
{% assign mxene_project = site.projects | where: "title", "MXene-Based Photocatalysts" | first %}
{% if mxene_project %}
<p><a class="td-link" href="{{ mxene_project.url | relative_url }}">Read my MXene-based photocatalyst project <span aria-hidden="true">→</span></a></p>
{% endif %}
<div class="td-actions">
  <a class="td-link" href="{{ '/projects/' | relative_url }}"><span aria-hidden="true">←</span> All research projects</a>
  <a class="td-link" href="{{ '/publications/' | relative_url }}">Publications <span aria-hidden="true">→</span></a>
</div>
</section>
</div>
