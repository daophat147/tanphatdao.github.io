---
layout: page
permalink: /repositories/
title: repositories
description: Scientific code and research tools for computational chemistry, materials science and data-driven discovery.
nav: true
nav_order: 4
---

<link rel="stylesheet" href="{{ '/assets/css/repositories-color.css' | relative_url }}">

{% assign repo_data = site.data.repositories %}
{% assign profile = repo_data.profile %}

<div class="td-repos" id="td-repositories">
  <section class="td-repos-profile" aria-label="GitHub profile">
    <div class="td-repos-avatar" aria-hidden="true"><i class="fa-brands fa-github"></i></div>
    <div class="td-repos-profile-text">
      <h2>{{ profile.name | escape }}</h2>
      <p class="td-repos-handle">@{{ profile.username | escape }}</p>
      <p>{{ profile.description | escape }}</p>
    </div>
    <a class="td-repos-button td-repos-button-primary" href="https://github.com/{{ profile.username | escape }}">
      GitHub profile <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
    </a>
  </section>
  <section class="td-repos-section" aria-labelledby="td-public-repos">
    <div class="td-repos-section-head">
      <h2 id="td-public-repos">Public repositories</h2>
      <a href="https://github.com/{{ profile.username | escape }}?tab=repositories">All on GitHub <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
    </div>
    <div class="td-repos-grid">
      {% for repo in repo_data.github_repos %}
        {% assign details = repo_data.repository_details[repo] %}
        {% assign repo_name = repo | split: '/' | last %}
        <article class="td-repos-card td-repos-{{ details.color | default: 'blue' }}">
          <div class="td-repos-card-meta">
            <span class="td-repos-icon"><i class="fa-solid fa-code-branch" aria-hidden="true"></i></span>
            {% if details.category %}<span class="td-repos-category">{{ details.category | escape }}</span>{% endif %}
          </div>
          <h3><a href="https://github.com/{{ repo | escape }}">{{ details.title | default: repo_name | escape }}</a></h3>
          <p class="td-repos-slug">{{ repo | escape }}</p>
          {% if details.description %}<p>{{ details.description | escape }}</p>{% endif %}
          {% if details.tags %}
            <ul class="td-repos-tags" aria-label="Technologies">
              {% for tag in details.tags %}<li>{{ tag | escape }}</li>{% endfor %}
            </ul>
          {% endif %}
          <a class="td-repos-card-link" href="https://github.com/{{ repo | escape }}">View repository <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
        </article>
      {% endfor %}
    </div>
  </section>
  <section class="td-repos-section" aria-labelledby="td-workflow-areas">
    <div class="td-repos-section-head">
      <h2 id="td-workflow-areas">Research code &amp; workflow areas</h2>
    </div>
    <p class="td-repos-intro">Research methods and potential topics for future code sharing. These areas are not listed as public GitHub repositories.</p>
    <div class="td-repos-grid">
      {% for area in repo_data.research_areas %}
        <article class="td-repos-card td-repos-{{ area.color | default: 'blue' }}">
          <div class="td-repos-card-meta">
            <span class="td-repos-icon"><i class="fa-solid fa-{{ area.icon }}" aria-hidden="true"></i></span>
          </div>
          <h3>{{ area.title | escape }}</h3>
          <p>{{ area.description | escape }}</p>
          <ul class="td-repos-tags" aria-label="Research topics">
            {% for tag in area.tags %}<li>{{ tag | escape }}</li>{% endfor %}
          </ul>
        </article>
      {% endfor %}
    </div>
  </section>
</div>
