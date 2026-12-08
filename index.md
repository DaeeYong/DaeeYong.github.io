---
layout: home
page_title: "DaeYong Kim · Academic CV"
page_description: "Research, publications, education, and teaching experience of DaeYong Kim at Ajou University."
image: "/assets/images/preview.png"
---

<section class="profile" id="about" aria-labelledby="profile-name">
  <img class="portrait" src="{{ '/assets/images/profile.jpg' | relative_url }}" width="999" height="999" alt="DaeYong Kim">
  <h1 id="profile-name">DaeYong Kim</h1>
  <div class="profile-copy">
    <p>Hi, I'm <strong>DaeYong Kim</strong>. I'm a MS student at <strong>Ajou University</strong>, advised by <strong>Prof. Ri Yu</strong>.</p>
    <p>I am interested in computer vision, image processing, and computer graphics. Currently, I am focusing on human motion research within computer graphics, particularly on video-based human pose estimation and motion generation using generative models.</p>
    <div class="profile-links">
      {% if site.email %}<a href="mailto:{{ site.email | escape }}">{{ site.email | escape }}</a>{% endif %}
      <a href="https://github.com/DaeeYong/">GitHub <span aria-hidden="true">↗</span></a>
      {% if site.linkedin_url %}<a href="{{ site.linkedin_url | escape }}">LinkedIn <span aria-hidden="true">↗</span></a>{% endif %}
      <a href="http://cgldragon.com/">Blog <span aria-hidden="true">↗</span></a>
    </div>
  </div>
</section>

<section class="cv-section" id="updates" aria-labelledby="updates-heading">
  <h2 id="updates-heading">Updates</h2>
  <ul class="dated-list">
    <li><time datetime="2024-09">Sep 2024</time><span>Our paper accepted to International Congress of Parkinson's Disease and Movement Disorders</span></li>
    <li><time datetime="2023-01">Jan 2023</time><span>Joined Computer Graphics Labs as a undergraduate research intern</span></li>
    <li><time datetime="2022-07">Jul 2022</time><span>Joined Visual Computing Labs as a undergraduate research intern</span></li>
  </ul>
</section>

<section class="cv-section" id="publications" aria-labelledby="publications-heading">
  <h2 id="publications-heading">Publications</h2>
  {% include publications.html %}
</section>

<section class="cv-section" id="academic" aria-labelledby="academic-heading">
  <h2 id="academic-heading">Academic</h2>
  <div class="academic-group" id="educations">
    <h3>Education</h3>
    {% include educations.html %}
  </div>
  <div class="academic-group" id="experiments">
    <h3>Teaching experience</h3>
    {% include experiments.html %}
  </div>
</section>

<section class="cv-section" id="seminars" aria-labelledby="seminars-heading">
  <h2 id="seminars-heading">Seminars</h2>
  <ul class="seminar-years">
    {% for year in site.data.seminars %}
      {% assign archive_path = '/seminars/' | append: year[0] | append: '/' %}
      <li><a href="{{ archive_path | relative_url }}">{{ year[0] }} Seminars <span aria-hidden="true">→</span></a></li>
    {% endfor %}
  </ul>
</section>
