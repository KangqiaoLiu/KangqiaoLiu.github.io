---
layout: default
permalink: /
title: "Kangqiao LIU 刘康桥"
excerpt: "Artificial intelligence, stochastic dynamics, and theoretical physics"
author_profile: false
redirect_from: 
  - /about/
  - /about.html
---

<div class="ai-home">
  <div class="ai-container">
    <section class="ai-hero" aria-labelledby="ai-home-title">
      <div class="ai-hero__copy ai-reveal">
        <p class="ai-eyebrow">Artificial Intelligence · Stochastic Dynamics · Theoretical Physics</p>
        <h1 class="ai-hero__title" id="ai-home-title">
          <span>Kangqiao Liu</span>
          <span class="ai-name-cn">刘康桥</span>
        </h1>
        <p class="ai-hero__lede">
          I study how learning and physical systems move through noisy, high-dimensional landscapes.
          My work spans stochastic optimization, nonequilibrium physics, quantum information, and
          complex dynamics, with current interests in reasoning and AI-assisted scientific discovery.
        </p>

        <div class="ai-hero__actions" aria-label="Primary links">
          <a class="ai-button ai-button--primary" href="{{ '/research/' | relative_url }}">Explore research</a>
          <a class="ai-button" href="{{ '/publications/' | relative_url }}">View publications</a>
          <a class="ai-button" href="{{ '/cv/' | relative_url }}">Curriculum vitae</a>
          <a class="ai-button" href="{{ '/files/Kangqiao_Liu_AI_Research_CV.pdf' | relative_url }}" download>AI Research CV (PDF)</a>
        </div>

        <div class="ai-home-links">
          <p class="ai-home-links__label">Academic profiles</p>
          {% include academic-links.html mode="hero" %}
        </div>
      </div>

      <div class="ai-home-media ai-reveal">
        <figure class="ai-home-photo-card">
          <img src="{{ '/images/IMG_6440-min.jpeg' | relative_url }}" alt="Portrait of Kangqiao Liu" loading="eager" fetchpriority="high" decoding="async" />
          <svg class="ai-home-landscape" viewBox="0 0 560 76" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
            <rect class="landscape-sky" width="560" height="76" />
            <circle class="landscape-sun" cx="455" cy="21" r="13" />
            <path class="landscape-cloud" d="M29 19c7-5 15-4 20 0 9-9 22-7 28 0 7-4 15-3 21 2H29Z M328 13c5-3 11-3 16 0 5-6 14-6 20 0 5-2 10-2 15 1h-51Z"/>
            <path class="landscape-far" d="M0 39C44 29 70 19 116 25c46 6 69 23 113 15 41-8 75-24 113-23 56 0 93 19 126 21 36 2 62-7 92-15V76H0Z"/>
            <path class="landscape-near" d="M0 53c67-25 119-19 185-3 57 14 99 7 155-6 85-21 151-7 220 3v29H0Z"/>
            <path class="landscape-path" d="M317 76c-3-10-20-16-37-21 28 5 56 12 68 21Z"/>
            <g class="landscape-grass" fill="none" stroke-linecap="round" stroke-linejoin="round">
              <path d="M22 75q0-21-9-35m9 24q-12-9-19-9m19 12q11-15 23-17M38 76q3-19 15-29m-13 17q-1-10-8-17M532 76q1-25-11-37m10 22q-12-8-20-10m20 12q8-12 19-15M549 76q-2-11 6-21"/>
              <path d="M104 76q3-7 9-13m-9 13q-3-9-8-12M478 76q-3-10-12-15m12 15q3-9 10-12"/>
            </g>
            <g class="landscape-flower"><circle cx="13" cy="40" r="2.5"/><circle cx="45" cy="50" r="2"/><circle cx="521" cy="39" r="2.5"/><circle cx="550" cy="48" r="2"/></g>
            <g class="landscape-bird" fill="none" stroke-linecap="round"><path d="M238 16q5-4 10 1 5-5 10-1M260 24q4-3 8 1 4-4 8-1"/></g>
          </svg>
        </figure>

        <div class="ai-hero__meta">
          <div>
            <strong>Lecturer of Physics</strong>
            School of Science, Xihua University
          </div>
          <div>
            <strong>Based in Chengdu</strong>
            Sichuan, China 610039
          </div>
        </div>
      </div>
    </section>
  </div>

  <section class="ai-section">
    <div class="ai-container">
      <div class="ai-section__head ai-reveal">
        <div>
          <p class="ai-section__kicker">Research landscape</p>
          <h2 class="ai-section__title">Dynamics across learning and physical systems.</h2>
        </div>
        <p class="ai-section__summary">
          The subjects have changed over time, but the questions have stayed surprisingly similar:
          what sets fluctuations, response, escape, transport, and instability?
        </p>
      </div>

      <div class="ai-research-grid">
        <a class="ai-research-card ai-reveal" href="{{ '/research/' | relative_url }}">
          <span class="ai-card__index">01 / LEARNING</span>
          <span class="ai-card__title">Stochastic learning and optimization</span>
          <span class="ai-card__text">Finite-learning-rate SGD, minibatch noise, escape dynamics, symmetry breaking, and the stochastic structure of learning.</span>
          <span class="ai-card__arrow" aria-hidden="true">→</span>
        </a>

        <a class="ai-research-card ai-reveal" href="{{ '/research/' | relative_url }}">
          <span class="ai-card__index">02 / NONEQUILIBRIUM &amp; QUANTUM</span>
          <span class="ai-card__title">Information, response, and transport</span>
          <span class="ai-card__text">Kinetic uncertainty relations, quantum response bounds, information engines, random access codes, and constrained transport.</span>
          <span class="ai-card__arrow" aria-hidden="true">→</span>
        </a>

        <a class="ai-research-card ai-reveal" href="{{ '/research/' | relative_url }}">
          <span class="ai-card__index">03 / COMPLEX DYNAMICS</span>
          <span class="ai-card__title">Instability and chaos</span>
          <span class="ai-card__text">Lyapunov bounds, competing dynamical scales, and instability in gravitating systems.</span>
          <span class="ai-card__arrow" aria-hidden="true">→</span>
        </a>
      </div>
    </div>
  </section>

  <section class="ai-section">
    <div class="ai-container">
      <div class="ai-section__head ai-reveal">
        <div>
          <p class="ai-section__kicker">Selected work</p>
          <h2 class="ai-section__title">A few points along the research trajectory.</h2>
        </div>
        <p class="ai-section__summary">
          These papers connect finite-learning-rate SGD, nonequilibrium response, and symmetry breaking in learning.
          The publications page contains the complete record.
        </p>
      </div>

      <div class="ai-work-grid">
        <a class="ai-work-card ai-reveal" href="https://arxiv.org/abs/2612.06810" target="_blank" rel="noopener">
          <span class="ai-card__index">2027 · ARTIFICIAL INTELLIGENCE · AAAI-27 (ACCEPTED)</span>
          <span class="ai-card__title">The One-Step Symmetry Defect of Stochastic Gradient Descent: Where Noise-Only Diffusion Misleads</span>
          <span class="ai-card__arrow" aria-hidden="true">↗</span>
        </a>

        <a class="ai-work-card ai-reveal" href="https://www.nature.com/articles/s42005-025-01982-w" target="_blank" rel="noopener">
          <span class="ai-card__index">2025 · NONEQUILIBRIUM DYNAMICS</span>
          <span class="ai-card__title">Dynamical activity universally bounds precision of response in Markovian nonequilibrium systems</span>
          <span class="ai-card__arrow" aria-hidden="true">↗</span>
        </a>

        <a class="ai-work-card ai-reveal" href="http://proceedings.mlr.press/v139/liu21ad.html" target="_blank" rel="noopener">
          <span class="ai-card__index">2021 · ARTIFICIAL INTELLIGENCE</span>
          <span class="ai-card__title">Noise and Fluctuation of Finite Learning Rate Stochastic Gradient Descent</span>
          <span class="ai-card__arrow" aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  </section>

  <section class="ai-section ai-projects-section">
    <div class="ai-container">
      <div class="ai-section__head ai-reveal">
        <div>
          <p class="ai-section__kicker">Research projects</p>
          <h2 class="ai-section__title">Research beyond publications.</h2>
        </div>
        <p class="ai-section__summary">
          Open scientific benchmarks, research datasets, and interactive learning resources that I develop or contribute to.
        </p>
      </div>

      <div class="ai-projects-grid">
        <article class="ai-project-feature ai-reveal">
          <span class="ai-card__index">SCIENTIFIC AI · REVIEWING EXPERT</span>
          <h3>OpenPhysics-Bench</h3>
          <p>
            A benchmark for AI agents on research-level physics problems, with executable checkers
            and formal proofs. Reviewed the quantum adiabatic theorem and steady-state
            thermodynamic uncertainty relation tasks; both signed reports are public.
          </p>

          <div class="ai-project-feature__actions">
            <a class="ai-button ai-button--primary" href="{{ '/projects/' | relative_url }}#openphysics-bench">Project and contributions →</a>
            <a class="ai-button" href="https://openrsi.foundation/openrsi-physics/" target="_blank" rel="noopener">Project website ↗</a>
          </div>
        </article>

        <article class="ai-project-feature ai-reveal">
          <span class="ai-card__index">OPEN COURSE · INTERACTIVE PHYSICS</span>
          <h3>Advanced Quantum Mechanics</h3>
          <p>
            Nine chapters of graduate-level lecture notes and 35 browser-based physics
            investigations, pairing derivations with reproducible numerical checks and
            questions for independent, AI-assisted study.
          </p>

          <div class="ai-project-feature__actions">
            <a class="ai-button ai-button--primary" href="{{ '/courses/advanced-quantum-mechanics/companion/' | relative_url }}">Explore experiments ↗</a>
            <a class="ai-button" href="{{ '/courses/advanced-quantum-mechanics/pdf/advanced-quantum-mechanics.pdf' | relative_url }}" target="_blank" rel="noopener">Lecture notes (PDF) ↗</a>
          </div>
        </article>

        <article class="ai-project-feature ai-reveal">
          <span class="ai-card__index">OPEN DATASET · EEG · CO-AUTHOR</span>
          <h3>NeuralEcho MACS EEG Dataset</h3>
          <p>
            High-density EEG from 30 participants across 32 imagined and executed vocalization and writing conditions.
            Contributed technical validation through classification and confusion-matrix analysis.
          </p>

          <div class="ai-project-feature__actions">
            <a class="ai-button ai-button--primary" href="{{ '/projects/' | relative_url }}#neuralecho-macs">Project and contributions →</a>
            <a class="ai-button" href="https://doi.org/10.18112/openneuro.ds008465.v1.0.0" target="_blank" rel="noopener">Dataset DOI ↗</a>
          </div>
        </article>
      </div>

      <p class="ai-projects-more">
        <a href="{{ '/projects/' | relative_url }}">More projects and resources <span aria-hidden="true">→</span></a>
      </p>
    </div>
  </section>

  <section class="ai-section">
    <div class="ai-container">
      <div class="ai-contact-panel ai-reveal">
        <div>
          <p class="ai-section__kicker">Affiliation</p>
          <h2 class="ai-section__title">Xihua University</h2>
          <p><a href="http://english.xhu.edu.cn/_s69/58/7e/c3521a88190/page.psp">School of Science</a></p>
          <p><a href="http://english.xhu.edu.cn/_s69/58/b5/c3522a88245/page.psp">Key Laboratory of High Performance Scientific Computation</a></p>
          <p>物理学讲师 · 西华大学理学院</p>
        </div>
        <div>
          <p class="ai-section__kicker">Contact</p>
          <p><strong>Email</strong><br />kqliu-AT-xhu.edu.cn <small>(replace -AT- by @)</small></p>
          <p><strong>Office</strong><br />6D416</p>
          <p><strong>Address</strong><br />Chengdu, Sichuan, China 610039</p>
        </div>
      </div>
    </div>
  </section>
</div>
