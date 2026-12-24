---
layout: default
permalink: /blog/
title: blog
nav: true
nav_order: 1
---

<link rel="stylesheet" href="{{ '/assets/css/blog-research-notes.css' | relative_url }}">

{% assign research_notes = site.posts | where: "research_note", true %}
{% assign note_topics = research_notes | map: "note_topic" | uniq %}

<div class="td-notes" id="td-research-notes">
  <header class="td-notes-hero">
    <h1>Research Notes</h1>
    <p>Exploring the intersection of experimental chemistry, computational science and artificial intelligence.</p>
    <div class="td-notes-hero-footer">
      <span>Phat Tan Dao · Academic &amp; Scientific Blog</span>
      <a href="{{ '/research/' | relative_url }}">Research interests ↗</a>
    </div>
  </header>
  {% if research_notes.size > 0 %}
    <section class="td-notes-controls" id="td-notes-controls" aria-label="Find research notes" hidden>
      <div class="td-notes-search">
        <label for="td-notes-search">Search research notes</label>
        <input type="search" id="td-notes-search" autocomplete="off" placeholder="Search by title, keyword or topic">
      </div>
      <div class="td-notes-topics" role="group" aria-label="Filter by research topic">
        <button type="button" class="td-notes-filter td-note-blue" data-filter-topic="all" aria-pressed="true">All notes</button>
        {% for topic in note_topics %}
          {% assign topic_note = research_notes | where: "note_topic", topic | first %}
          {% if topic != blank %}
            <button type="button" class="td-notes-filter td-note-{{ topic_note.note_color | default: 'blue' }}" data-filter-topic="{{ topic | escape }}" aria-pressed="false">
              {{ topic | escape }}
            </button>
          {% endif %}
        {% endfor %}
      </div>
    </section>
    <section class="td-notes-list" aria-labelledby="td-notes-list-title">
      <div class="td-notes-section-head">
        <h2 id="td-notes-list-title">Latest research notes</h2>
        <span id="td-notes-result" role="status" aria-live="polite">{{ research_notes.size }} articles</span>
      </div>
      <div class="td-notes-grid" id="td-notes-grid">
        {% for post in research_notes %}
          {% assign read_time = post.content | strip_html | number_of_words | divided_by: 200 | plus: 1 %}
          <article class="td-notes-card td-note-{{ post.note_color | default: 'blue' }}{% if post.note_featured %} td-notes-featured{% endif %}" data-note-topic="{{ post.note_topic | escape }}" data-note-tags="{{ post.tags | join: ' ' | escape }}">
            <div class="td-notes-card-top">
              <span class="td-notes-topic-label">{{ post.note_topic | escape }}</span>
              {% if post.note_featured %}<span class="td-notes-feature-label">Featured</span>{% endif %}
            </div>
            <h3><a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a></h3>
            <p class="td-notes-summary">{{ post.description | escape }}</p>
            <div class="td-notes-meta">
              <span>{{ post.date | date: "%b %d, %Y" }} · {{ read_time }} min read</span>
              <a class="td-notes-read" href="{{ post.url | relative_url }}">Read article <span aria-hidden="true">→</span></a>
            </div>
          </article>
        {% endfor %}
      </div>
      <p class="td-notes-empty" id="td-notes-empty" hidden>No matching notes. Try another keyword or topic.</p>
    </section>
  {% else %}
    <p class="td-notes-empty">Research notes will appear here when the first article is added to the website.</p>
  {% endif %}
  <p class="td-notes-footer">For published scientific articles, see my <a href="{{ '/publications/' | relative_url }}">publications</a> or <a href="https://scholar.google.com/citations?user=G8zcmXgAAAAJ">Google Scholar profile</a>.</p>
</div>

<script src="{{ '/assets/js/blog-research-notes.js' | relative_url }}" defer></script>
