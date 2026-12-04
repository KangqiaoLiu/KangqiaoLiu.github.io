---
layout: archive
title: "PROJECTS"
permalink: /projects/
author_profile: true
---

This page brings together public research projects, scientific workflows, and interactive resources that I develop or contribute to. They share an emphasis on clear assumptions, reproducible tests, and scientific judgment.

<ol class="project-list" aria-label="Open projects">
  <li class="project-card" id="openphysics-bench">
    <div class="project-card__header">
      <div class="project-card__meta">
        <span class="project-card__category">Scientific AI · Benchmark · Reviewing expert · 2026.12</span>
      </div>
      <h2 class="project-card__title">OpenPhysics-Bench</h2>
      <p class="project-card__lede">
        An OpenRSI Foundation benchmark for evaluating AI agents on research-level physics problems
        through reproducible computational checks and machine-checked proofs.
      </p>
    </div>

    <div class="project-card__content">
      <p>
        The benchmark compares AI agents across problems drawn from the physics literature,
        using the best published results as reference points and executable checkers to assess
        the submitted solutions. It combines scientific reasoning, numerical computation, and
        formal verification with expert review of problem formulations and results.
      </p>
      <p class="project-card__scope">
        <strong>My contribution (reviewing expert):</strong> I reviewed the Lean 4 task formulations for
        the <a href="https://openrsi.foundation/openrsi-physics/#task-lean-adiabatic-theorem" target="_blank" rel="noopener">quantitative quantum adiabatic theorem (Problem 47)</a>
        and the <a href="https://openrsi.foundation/openrsi-physics/#task-lean-tur-steady-state" target="_blank" rel="noopener">steady-state thermodynamic uncertainty relation (Problem 48)</a>,
        checking the physical assumptions, mathematical definitions, theorem statements, and prior literature.
        My reviews led to clarification of Qatlib's existing Kato transport formalization and the addition of
        Maes and Netočný (2008) as a reference for finite-state large deviations. Both signed reports
        and the project's responses are publicly available on the respective problem pages.
      </p>
    </div>

    <div class="project-card__actions">
      <a class="ai-button ai-button--primary" href="https://openrsi.foundation/openrsi-physics/" target="_blank" rel="noopener">
        Project website <span aria-hidden="true">↗</span>
      </a>
      <a class="ai-button" href="https://github.com/OpenRSI-Foundation/openphysics-bench" target="_blank" rel="noopener">
        GitHub repository <span aria-hidden="true">↗</span>
      </a>
      <a class="ai-button" href="https://huggingface.co/datasets/OpenPhysics-Bench/openphysics-bench" target="_blank" rel="noopener">
        Hugging Face <span aria-hidden="true">↗</span>
      </a>
    </div>
  </li>

  <li class="project-card">
    <div class="project-card__header">
      <div class="project-card__meta">
        <span class="project-card__category">Open course materials · Interactive physics · 2026.10</span>
      </div>
      <h2 class="project-card__title">Advanced Quantum Mechanics</h2>
      <p class="project-card__lede">
        English graduate lecture notes paired with a browser-based companion for independent,
        quantitative exploration of quantum physics.
      </p>
    </div>

    <div class="project-card__content">
      <p>
        The nine-chapter course develops its mathematical foundations through fully worked
        derivations and concrete physical examples. A complementary collection of 35
        interactive investigations connects equations to spectra, dynamics, measurement
        probabilities, scattering, topology, and quantum learning. Each activity offers
        explicit model assumptions, independent numerical checks, and questions that
        students can examine further with computational tools or AI-assisted study.
        The lecture PDF also links each experiment at the relevant derivation, with a focused task for independent verification.
      </p>
      <p class="project-card__scope">
        The lecture notes and interactive materials are freely accessible in a browser.
        The public repository provides the underlying models and course materials for
        readers interested in inspecting the calculations or extending the exercises. See <a href="https://github.com/KangqiaoLiu/advanced-quantum-mechanics-lecture-note/blob/main/COPYRIGHT.md" target="_blank" rel="noopener">licenses and attribution</a>.
      </p>
    </div>

    <div class="project-card__actions">
      <a class="ai-button ai-button--primary" href="/courses/advanced-quantum-mechanics/companion/">
        Explore the interactive course <span aria-hidden="true">↗</span>
      </a>
      <a class="ai-button" href="/courses/advanced-quantum-mechanics/pdf/advanced-quantum-mechanics.pdf" target="_blank" rel="noopener" type="application/pdf">
        Lecture notes (PDF) <span aria-hidden="true">↗</span>
      </a>
      <a class="ai-button" href="https://github.com/KangqiaoLiu/advanced-quantum-mechanics-lecture-note" target="_blank" rel="noopener">
        Public repository <span aria-hidden="true">↗</span>
      </a>
    </div>
  </li>

  <li class="project-card" id="neuralecho-macs">
    <div class="project-card__header">
      <div class="project-card__meta">
        <span class="project-card__category">Open dataset · Brain-computer interfaces · Co-author · 2026.08.07</span>
      </div>
      <h2 class="project-card__title">NeuralEcho MACS high-density communication-related EEG dataset</h2>
      <p class="project-card__lede">
        An open high-density EEG dataset for neural communication and brain-computer interface research, covering imagined and executed vocalization and writing tasks.
      </p>
    </div>

    <div class="project-card__content">
      <p>
        The dataset contains 127-channel EEG recordings from 30 participants performing tasks involving four Chinese strokes and four English letters (a, b, c, d). Its factorial design spans 32 experimental conditions and 15,360 task events. Raw recordings, source data, and derivatives are organized in the Brain Imaging Data Structure (BIDS). OpenNeuro v1.0.0 was released on August 7, 2026, under CC0.
      </p>
      <p class="project-card__scope">
        <strong>My contribution (co-author):</strong> Conducted technical validation of the dataset through classification experiments and confusion-matrix analysis to assess the distinguishability of EEG signals across task conditions. The dataset is credited to Huang Jinfeng, Kangqiao Liu, Li Zhongjie, and Jin Yongdong.
      </p>
    </div>

    <div class="project-card__actions">
      <a class="ai-button ai-button--primary" href="https://doi.org/10.18112/openneuro.ds008465.v1.0.0" target="_blank" rel="noopener">
        OpenNeuro (DOI) <span aria-hidden="true">↗</span>
      </a>
      <a class="ai-button" href="https://www.nemar.org/dataset/on008465" target="_blank" rel="noopener">
        NEMAR mirror <span aria-hidden="true">↗</span>
      </a>
      <a class="ai-button" href="https://www.neuralecho.cn/data.html" target="_blank" rel="noopener">
        NeuralEcho Open Data <span aria-hidden="true">↗</span>
      </a>
      <a class="ai-button" href="https://github.com/OpenNeuroDatasets/ds008465" target="_blank" rel="noopener">
        GitHub repository <span aria-hidden="true">↗</span>
      </a>
    </div>
  </li>

  <li class="project-card">
    <div class="project-card__header">
      <div class="project-card__meta">
        <span class="project-card__category">Research tool · Scientific workflow · 2026.07</span>
      </div>
      <h2 class="project-card__title">Scientific Manuscript Audit</h2>
      <p class="project-card__lede">
        A manuscript-audit workflow for Codex and Claude Code that I use to stress-test
        claims, evidence, and revision decisions before submission.
      </p>
    </div>

    <div class="project-card__content">
      <p>
        The workflow starts from a paper's main claims and works backward to the evidence each
        claim actually needs. It checks technical correctness separately from novelty and
        significance, and keeps the final recommendation tied to the issues that would genuinely
        change a submission or revision decision.
      </p>

      <div class="project-card__workflow" aria-label="Review architecture">
        <span>Review architecture</span>
        <code>claim → burden of proof → inspected evidence → decision-relevant gap → bounded resolution → recommendation impact</code>
      </div>

      <ul class="project-card__features">
        <li>Traceable claim-to-evidence analysis</li>
        <li>Synthetic evaluation cases and automated validation</li>
        <li>Distribution packages for Codex and Claude Code</li>
        <li>Explicit confidentiality and responsible-use safeguards</li>
      </ul>

      <p class="project-card__scope">
        It is designed for author-owned, public, or explicitly authorized materials and is meant
        to support, rather than stand in for, scientific judgment.
      </p>
    </div>

    <div class="project-card__actions">
      <a class="ai-button ai-button--primary" href="https://github.com/KangqiaoLiu/scientific-manuscript-audit" target="_blank" rel="noopener">
        GitHub repository <span aria-hidden="true">↗</span>
      </a>
    </div>
  </li>
</ol>
