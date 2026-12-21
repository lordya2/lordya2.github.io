---
layout: page
title: Research
permalink: /pages/research.html
hide_page_header: true
description: Research themes, methods, publications, working papers, and selected work in progress.
---
{% assign publications = site.data.publications %}
{% assign research_themes = site.data.research_themes %}
{% assign peer_reviewed = publications | where: "category", "peer_reviewed" %}
{% assign working_papers = publications | where: "category", "working_paper" %}
{% assign book_chapter = publications | where: "category", "book_chapter" %}
{% assign korean_publications = publications | where: "category", "korean_publication" %}
{% assign work_in_progress = publications | where: "category", "work_in_progress" %}

<section class="section page-section" aria-labelledby="research-title">
  <p class="eyebrow">Research</p>
  <h1 id="research-title">Research portfolio</h1>
  <nav class="page-jump-nav" aria-label="Research sections">
    <a href="#publications">Publications</a>
    <a href="{{ '/' | relative_url }}#videos">Research in 60 Seconds</a>
    <a href="#working-papers">Working Papers</a>
    <a href="#work-in-progress">Work in Progress</a>
  </nav>

  <h2>Research Themes</h2>
  <div class="card-grid card-grid--four">{% for theme in research_themes.themes %}{% assign area = site.data.research_areas | where: "title", theme.title | first %}<article class="card research-theme-card"><h3>{{ theme.title }}</h3>{% if area %}<p>{{ area.summary }}</p>{% endif %}<h4>Representative papers</h4><ul class="representative-paper-list">{% for paper_id in theme.representative_papers %}{% assign paper = publications | where: "id", paper_id | first %}{% if paper %}<li><a href="#publication-{{ paper.id }}">{{ paper.short_title | default: paper.title | default: paper.citation }}</a></li>{% endif %}{% endfor %}</ul></article>{% endfor %}</div>

  <h2>Methodology</h2>
  <ul class="pill-list">{% for method in research_themes.methodology %}<li>{{ method }}</li>{% endfor %}</ul>

  <h2 id="publications" class="publication-item">Peer-Reviewed Journal Publications</h2>
  <ol class="publication-list">
    {% for paper in peer_reviewed %}
      <li id="publication-{{ paper.id }}" class="publication-item">
        <p class="publication-citation">{{ paper.citation | replace: "Management Science", "<strong>Management Science</strong>" | replace: "Manufacturing & Service Operations Management", "<strong>Manufacturing &amp; Service Operations Management</strong>" | replace: "Journal of Operations Management", "<strong>Journal of Operations Management</strong>" | replace: "Production and Operations Management", "<strong>Production and Operations Management</strong>" }}</p>
        {% if paper.note %}<p class="muted">{{ paper.note }}</p>{% endif %}
        {% assign film = site.data.research_videos | where: "id", paper.id | first %}
        {% if paper.links or paper.explainer_url or film %}
          <p class="link-row publication-links">
            {% if film %}<a href="{{ '/' | relative_url }}?video={{ paper.id }}#videos" aria-label="Watch {{ paper.short_title | escape }}{% unless film.voice %} (captions only){% endunless %}">Watch video{% unless film.voice %} (captions only){% endunless %}</a>{% endif %}
            {% if paper.explainer_url %}<a href="{{ paper.explainer_url | relative_url }}" lang="ko" data-analytics-event="drug_shortage_explainer_click">Korean research insight</a>{% endif %}
            {% for link in paper.links %}<a href="{{ link.url }}" data-analytics-event="publication_click">{{ link.label }}</a>{% endfor %}
          </p>
        {% endif %}
      </li>
    {% endfor %}
  </ol>

  <h2 id="working-papers" class="publication-item">Working Papers</h2>
  <ol class="publication-list">
    {% for paper in working_papers %}
      <li id="publication-{{ paper.id }}" class="publication-item">
        <p class="publication-citation">{{ paper.citation }}</p>
        {% if paper.question %}<p><strong>Research question:</strong> {{ paper.question }}</p>{% endif %}
        <p><span class="status-badge">{{ paper.status }}</span></p>
        {% if paper.note %}<p class="muted">{{ paper.note }}</p>{% endif %}
        {% if paper.manuscript_request %}
          {% assign request_subject = 'Manuscript request: ' | append: paper.short_title %}
          <p class="link-row publication-links"><a href="mailto:{{ site.data.profile.email }}?subject={{ request_subject | uri_escape }}" aria-label="Request manuscript: {{ paper.short_title | escape }}">Request manuscript</a></p>
        {% endif %}
      </li>
    {% endfor %}
  </ol>

  <h2>Book Chapter</h2>
  <ol class="publication-list">{% for item in book_chapter %}<li id="publication-{{ item.id }}">{{ item.citation }}</li>{% endfor %}</ol>

  <h2>Publications in Korean with Students</h2>
  <ol class="publication-list">{% for item in korean_publications %}<li id="publication-{{ item.id }}">{{ item.citation }}</li>{% endfor %}</ol>

  <h2 id="work-in-progress" class="publication-item">Selected Work in Progress</h2>
  <ol class="publication-list">{% for item in work_in_progress %}<li id="publication-{{ item.id }}" class="publication-item"><p class="publication-citation">{{ item.citation | default: item.title }}</p>{% if item.status or item.target %}<p>{% if item.status %}<span class="status-badge">{{ item.status }}</span>{% endif %}{% if item.target %} <span class="muted">Target: {{ item.target }}.</span>{% endif %}</p>{% endif %}</li>{% endfor %}</ol>

  <p><a class="button" href="{{ site.data.profile.cv_url }}" data-analytics-event="cv_download">Download full CV</a></p>
</section>
