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
          I study how fluctuations, information, and interactions shape learning and physical systems.
          My current interests center on learning dynamics, reasoning, and AI-assisted scientific discovery.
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
          <img class="ai-home-landscape ai-home-pixel-scene" src="{{ '/assets/images/research-meadow.svg' | relative_url }}" alt="" aria-hidden="true" width="560" height="76" decoding="async" />
        </figure>

        <div class="ai-hero__meta ai-hero__meta--contact">
          <div class="ai-hero__affiliation">
            <strong>Lecturer of Physics · 物理学讲师</strong>
            <a href="http://english.xhu.edu.cn/_s69/58/7e/c3521a88190/page.psp">School of Science, Xihua University</a>
            <a class="ai-hero__lab" href="http://english.xhu.edu.cn/_s69/58/b5/c3522a88245/page.psp">Key Laboratory of High Performance Scientific Computation</a>
          </div>
          <div class="ai-hero__contact">
            <strong>Contact</strong>
            <span>kqliu-AT-xhu.edu.cn</span>
            <span>Office 6D416</span>
            <span>Chengdu, Sichuan, China 610039</span>
          </div>
        </div>
      </div>
    </section>
  </div>

  <section class="ai-section">
    <div class="ai-container">
      <div class="ai-section__head ai-research-head ai-reveal">
        <h2 class="ai-section__title">Research interests</h2>
      </div>

      <div class="ai-research-grid">
        <a class="ai-research-card ai-reveal" href="{{ '/research/' | relative_url }}#artificial-intelligence">
          <span class="ai-card__index">01</span>
          <span class="ai-card__title">Artificial Intelligence</span>
          <span class="ai-card__text">Stochastic optimization, training dynamics, reasoning, and scientific AI.</span>
          <span class="ai-card__arrow" aria-hidden="true">→</span>
        </a>

        <a class="ai-research-card ai-reveal" href="{{ '/research/' | relative_url }}#statistical-physics">
          <span class="ai-card__index">02</span>
          <span class="ai-card__title">Statistical Physics and Thermodynamics</span>
          <span class="ai-card__text">Classical and quantum nonequilibrium physics, fluctuation-response relations, and information thermodynamics.</span>
          <span class="ai-card__arrow" aria-hidden="true">→</span>
        </a>

        <a class="ai-research-card ai-reveal" href="{{ '/research/' | relative_url }}#quantum-physics">
          <span class="ai-card__index">03</span>
          <span class="ai-card__title">Quantum Physics and Information</span>
          <span class="ai-card__text">Quantum transport, dynamics, and information theory.</span>
          <span class="ai-card__arrow" aria-hidden="true">→</span>
        </a>

        <a class="ai-research-card ai-reveal" href="{{ '/research/' | relative_url }}#gravitation">
          <span class="ai-card__index">04</span>
          <span class="ai-card__title">Gravitation and Chaos</span>
          <span class="ai-card__text">Black-hole spacetimes, orbital instability, and chaos bounds.</span>
          <span class="ai-card__arrow" aria-hidden="true">→</span>
        </a>
      </div>
    </div>
  </section>

  <section class="ai-section">
    <div class="ai-container">
      <div class="ai-section__head ai-section__head--simple ai-reveal">
        <h2 class="ai-section__title">Selected work</h2>
        <a class="ai-section__more" href="{{ '/publications/' | relative_url }}">All publications <span aria-hidden="true">→</span></a>
      </div>

      <div class="ai-work-grid">
        <a class="ai-work-card ai-reveal" href="https://arxiv.org/abs/2612.06810" target="_blank" rel="noopener">
          <span class="ai-card__index">2027 · ARTIFICIAL INTELLIGENCE · AAAI-27 (ACCEPTED)</span>
          <span class="ai-card__title">The One-Step Symmetry Defect of Stochastic Gradient Descent: Where Noise-Only Diffusion Misleads</span>
          <span class="ai-card__arrow" aria-hidden="true">↗</span>
        </a>

        <a class="ai-work-card ai-reveal" href="https://www.nature.com/articles/s42005-025-01982-w" target="_blank" rel="noopener">
          <span class="ai-card__index">2025 · STATISTICAL PHYSICS</span>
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
      <div class="ai-section__head ai-section__head--simple ai-reveal">
        <h2 class="ai-section__title">Projects</h2>
        <a class="ai-section__more" href="{{ '/projects/' | relative_url }}">All projects <span aria-hidden="true">→</span></a>
      </div>

      <div class="ai-projects-grid">
        <article class="ai-project-feature ai-project-feature--group ai-reveal">
          <span class="ai-card__index">SCIENTIFIC AI · OPENRSI FOUNDATION</span>
          <h3><a href="{{ '/projects/' | relative_url }}#openrsi-physics">OpenRSI-Physics</a></h3>
          <div class="ai-project-subfeatures">
            <section class="ai-project-subfeature">
              <span class="ai-card__index">SCIENTIFIC AI · PROBLEM PROPOSER &amp; SOLVER</span>
              <h4>Physics Commons</h4>
              <p>Open physics problems for researchers and AI agents. Proposed eleven original problems, all formally accepted with proposer credit (PC-90007 to PC-90012, PC-90022, PC-90062, PC-90063, PC-90064, PC-90065).</p>
              <p><strong>Accepted solutions: 11</strong> · <a href="https://github.com/OpenRSI-Foundation/physics-commons/issues/326#issuecomment-7508319515">PC-3403</a> <strong>B (Advance)</strong> (AI-checked, partial result): sampled-data quantum feedback stability; <a href="https://github.com/OpenRSI-Foundation/physics-commons/issues/334#issuecomment-7516247380">PC-2620</a> <strong>A (Breakthrough)</strong> (Machine-verified, full solution, L4): higher-order Lindblad boundary-mode distillation; <a href="https://github.com/OpenRSI-Foundation/physics-commons/issues/303#issuecomment-7550049857">PC-2100</a> <strong>A (Breakthrough)</strong> (Audited, written negative result): sharp quadratic anticoncentration gate count in regularly connected random circuits; <a href="https://github.com/OpenRSI-Foundation/physics-commons/issues/438#issuecomment-7582405236">PC-3072</a> <strong>A (Breakthrough)</strong> (Machine-verified, full solution, L4): single-lift decomposition of local AKLT scar Hamiltonians; <a href="https://github.com/OpenRSI-Foundation/physics-commons/issues/327#issuecomment-7644679131">PC-1325</a> <strong>B (Advance)</strong> (AI-checked, partial result): certified number-variance lower bound within 1.064% of BCC; <a href="https://github.com/OpenRSI-Foundation/physics-commons/issues/331#issuecomment-7644679978">PC-7037</a> <strong>B (Advance)</strong> (AI-checked, negative result): counterexample to boundary-Hamiltonian locality from exponential clustering in injective PEPS; <a href="https://github.com/OpenRSI-Foundation/physics-commons/issues/493#issuecomment-7644709178">PC-2227</a> <strong>B (Advance)</strong> (AI-checked, partial result): exponential effective dimension and atypical-eigenvector bounds after a quantum quench; <a href="https://github.com/OpenRSI-Foundation/physics-commons/issues/1047#issuecomment-7734892902">PC-2675</a> <strong>B (Advance)</strong> (Machine-verified, full solution, L4): weak-disorder convergence to the clean Amoeba spectrum for two-dimensional diagonal-cut lattices; <a href="https://github.com/OpenRSI-Foundation/physics-commons/issues/1048#issuecomment-7736773920">PC-3070</a> <strong>B (Advance)</strong> (AI-checked, full solution): exact thermodynamic variational representation of the static discrete Wasserstein-2 distance; <a href="https://github.com/OpenRSI-Foundation/physics-commons/issues/1049#issuecomment-7736776437">PC-385</a> <strong>A (Breakthrough)</strong> (AI-checked, full solution): exact optimal adaptive symmetric error exponent and strict adaptive advantage in quantum illumination; <a href="https://github.com/OpenRSI-Foundation/physics-commons/issues/1104#issuecomment-7742554567">PC-4710</a> <strong>B (Advance)</strong> (AI-checked, full solution): interacting many-body twist winding, physical stacking obstruction, and robust surface topology of three-dimensional exceptional topological insulators.</p>
              <div class="ai-project-feature__actions">
                <a class="ai-button ai-button--primary" href="{{ '/projects/' | relative_url }}#physics-commons">Project and contributions →</a>
                <a class="ai-button" href="https://openrsi.foundation/openrsi-physics/#commons" target="_blank" rel="noopener">Project website ↗</a>
              </div>
            </section>
    
            <section class="ai-project-subfeature">
              <span class="ai-card__index">SCIENTIFIC AI · REVIEWING EXPERT</span>
              <h4>OpenPhysics-Bench</h4>
              <p>
                A benchmark of 50 physics research tasks, including 41 open problems. Across 1,200 autonomous runs, agents advanced existing results on 30 open problems and produced 35 independently verified new scientific results. Reviewed two Lean 4 tasks; both signed reports are public.
              </p>
    
              <div class="ai-project-feature__actions">
                <a class="ai-button ai-button--primary" href="{{ '/projects/' | relative_url }}#openphysics-bench">Project and contributions →</a>
                <a class="ai-button" href="{{ '/publications/' | relative_url }}#openphysics-bench-paper">Publication →</a>
                <a class="ai-button" href="https://openrsi.foundation/openrsi-physics/" target="_blank" rel="noopener">Project website ↗</a>
              </div>
            </section>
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

    </div>
  </section>
</div>
