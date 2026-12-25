---
layout: archive
title: "AI RESEARCH CV"
permalink: /ai-cv/
author_profile: true
---

{% include base_path %}

**Kangqiao Liu**  
*AI Researcher & Theoretical Physicist*

[kqliu@xhu.edu.cn](mailto:kqliu@xhu.edu.cn) · [GitHub](https://github.com/KangqiaoLiu) · [Google Scholar](https://scholar.google.com/citations?user=utIJkHcAAAAJ&hl=en) · [Full academic CV]({{ '/cv/' | relative_url }}) · [Download PDF]({{ '/files/Kangqiao_Liu_AI_Research_CV.pdf' | relative_url }})

## Research profile

I study stochastic learning dynamics and theoretical models of complex systems. My machine-learning research spans finite-learning-rate SGD noise, minibatch fluctuations, escape dynamics, and finite-step symmetry breaking. Alongside my work on nonequilibrium response and quantum information, I am extending this perspective toward reasoning dynamics, scientific AI, and verifiable autonomous discovery.

## Research focus

- **Stochastic optimization and training dynamics:** finite-learning-rate SGD, minibatch noise, escape and rare-event dynamics, symmetry breaking and response.
- **Reasoning and scientific AI:** dynamics of search and reasoning, verifiable scientific agents, research-grade evaluation environments.
- **Theoretical modeling:** stochastic processes, nonequilibrium response, information-theoretic bounds, quantum and complex dynamics.

## Selected AI research

**The One-Step Symmetry Defect of Stochastic Gradient Descent: Where Noise-Only Diffusion Misleads** · **AAAI-27 (accepted)**  
**Kangqiao Liu** (sole author)  
Derived an exact per-mini-batch symmetry-defect law and a multi-time Markov response hierarchy for finite-step SGD. Demonstrated how cancellation between noise and squared-gradient contributions makes noise-only diffusion misleading near balance, and validated drift-feedback orbit control on Fashion-MNIST and CIFAR-10.  
To be presented at the 41st Annual AAAI Conference on Artificial Intelligence; acceptance rate: 13.2%.  
[[arXiv]](https://arxiv.org/abs/2612.06810) [[code]](https://github.com/KangqiaoLiu/aaai27-sgd-symmetry-defect)

**Noise and Fluctuation of Finite Learning Rate Stochastic Gradient Descent** — **ICML 2021**  
**Kangqiao Liu**\*, Liu Ziyin\*, and Masahito Ueda (\*equal contribution)  
Developed a discrete-time theory of SGD at finite learning rate, deriving analytical noise and parameter-fluctuation formulas and stability boundaries beyond continuous-time Langevin approximations.  
[[paper]](http://proceedings.mlr.press/v139/liu21ad.html) [[arXiv]](https://arxiv.org/abs/2012.03636)

**Strength of Minibatch Noise in SGD** — **ICLR 2022 Spotlight**  
Liu Ziyin\*, **Kangqiao Liu**\*, Takashi Mori, and Masahito Ueda (\*equal contribution)  
Analyzed minibatch noise in discrete-time SGD and derived how noise strength and model fluctuations depend on learning rate, batch size, width, and regularization.  
[[paper]](https://openreview.net/forum?id=uorVGbWV5sw) [[arXiv]](https://arxiv.org/abs/2102.05375)

**Power-law Escape Rate of SGD** — **ICML 2022 Spotlight**  
Takashi Mori, Liu Ziyin, **Kangqiao Liu**, and Masahito Ueda  
Derived the stationary distribution around local minima and identified power-law escape dynamics for minibatch SGD, linking optimization escape to the loss-dependent structure of stochastic noise.  
[[paper]](https://proceedings.mlr.press/v162/mori22a.html) [[arXiv]](https://arxiv.org/abs/2105.09557)

**OpenPhysics-Bench: Measuring Autonomous AI Research at the Frontier of Physics** · **2026 preprint**  
Yixiong Chen et al. (including **Kangqiao Liu**, expert reviewer)  
OpenPhysics-Bench evaluates autonomous AI research on 50 tasks across seven physics subdomains, including 41 open problems, using literature-based research milestones and programmatic verification. Across 1,200 runs with 20 agent configurations, agents advanced existing results on 30 open problems and produced 35 independently verified new scientific results.  
[[arXiv]](https://arxiv.org/abs/2612.18501) [[code]](https://github.com/OpenRSI-Foundation/openphysics-bench) [[project]]({{ '/projects/' | relative_url }}#openphysics-bench)

## Scientific AI and open data projects

- **[OpenRSI-Physics](https://openrsi.foundation/openrsi-physics/) (2026)**
  - **Physics Commons (problem proposer, solver, challenger, and reviewer, 2026.12):** Proposed eleven original open physics problems for researchers and AI agents; all formally accepted with proposer credit (PC-90007 to PC-90012, PC-90022, PC-90062, PC-90063, PC-90064, PC-90065). [[project]](https://openrsi.foundation/openrsi-physics/#commons) [[contributions]]({{ '/projects/' | relative_url }}#physics-commons) Accepted solutions: 15. [PC-3403](https://github.com/OpenRSI-Foundation/physics-commons/issues/326#issuecomment-7508319515) (B (Advance)): sharp mean-infidelity contraction and sampling stability bounds for quantum feedback (AI-checked, partial result). [PC-2620](https://github.com/OpenRSI-Foundation/physics-commons/issues/334#issuecomment-7516247380) (A (Breakthrough)): higher-order Lindblad boundary-mode distillation (Machine-verified, full solution, L4). [PC-2100](https://github.com/OpenRSI-Foundation/physics-commons/issues/303#issuecomment-7550049857) (A (Breakthrough)): counterexample to the general regularly connected random circuit conjecture with sharp quadratic anticoncentration gate count (Audited, written negative result). [PC-3072](https://github.com/OpenRSI-Foundation/physics-commons/issues/438#issuecomment-7582405236) (A (Breakthrough)): single-lift decomposition of local AKLT scar Hamiltonians for open and periodic spin-1 chains (Machine-verified, full solution, L4). [PC-1325](https://github.com/OpenRSI-Foundation/physics-commons/issues/327#issuecomment-7644679131) (B (Advance)): certified number-variance lower bound within 1.064% of BCC (AI-checked, partial result). [PC-7037](https://github.com/OpenRSI-Foundation/physics-commons/issues/331#issuecomment-7644679978) (B (Advance)): counterexample to boundary-Hamiltonian locality from exponential clustering in injective PEPS (AI-checked, negative result). [PC-2227](https://github.com/OpenRSI-Foundation/physics-commons/issues/493#issuecomment-7644709178) (B (Advance)): exponential effective dimension and atypical-eigenvector bounds after a quantum quench (AI-checked, partial result). [PC-2675](https://github.com/OpenRSI-Foundation/physics-commons/issues/1047#issuecomment-7734892902) (B (Advance)): weak-disorder convergence to the clean Amoeba spectrum for two-dimensional diagonal-cut lattices (Machine-verified, L4). [PC-3070](https://github.com/OpenRSI-Foundation/physics-commons/issues/1048#issuecomment-7736773920) (B (Advance)): exact thermodynamic variational representation of the static discrete Wasserstein-2 distance (AI-checked). [PC-385](https://github.com/OpenRSI-Foundation/physics-commons/issues/1049#issuecomment-7736776437) (A (Breakthrough)): exact optimal adaptive symmetric error exponent and strict adaptive advantage in quantum illumination (AI-checked, full solution). [PC-4710](https://github.com/OpenRSI-Foundation/physics-commons/issues/1104#issuecomment-7742554567) (B (Advance)): interacting many-body twist winding, physical stacking obstruction, and robust surface topology of three-dimensional exceptional topological insulators (AI-checked, partial result). [PC-90059](https://github.com/OpenRSI-Foundation/physics-commons/issues/1250#issuecomment-7753423576) (B (Advance)): existence of seven exponentially attracting clusters of identical driven pendulum clocks, formally proved in Lean 4 (AI-checked, full solution). [PC-277](https://github.com/OpenRSI-Foundation/physics-commons/issues/1248#issuecomment-7757027684) (A (Breakthrough)): Fourier optimality and equality-case rigidity for arbitrary CGLMP measurements on a maximally entangled pair (Machine-verified, full solution, L4). [PC-1132](https://github.com/OpenRSI-Foundation/physics-commons/issues/1249#issuecomment-7757029282) (A (Breakthrough)): exact second-order constant for critical Riesz energy on the two-sphere (Machine-verified, full solution, L4). [PC-2559](https://github.com/OpenRSI-Foundation/physics-commons/issues/2049#issuecomment-7797127872) (B (Advance)): low-temperature bulk Green–Kubo conductivity and conditional driven-end work limit for a pinned β-FPUT chain (AI-checked, partial result). Upheld challenges: 3 (3/3). [PC-282](https://github.com/OpenRSI-Foundation/physics-commons/issues/1296#issuecomment-7793809932), [PC-697](https://github.com/OpenRSI-Foundation/physics-commons/issues/1300#issuecomment-7793810876), [PC-42](https://github.com/OpenRSI-Foundation/physics-commons/issues/1301#issuecomment-7793811713). Recorded reviews: 3 (3/3). [PC-1383](https://github.com/OpenRSI-Foundation/physics-commons/issues/1297#issuecomment-7762003034), [PC-5156](https://github.com/OpenRSI-Foundation/physics-commons/issues/1298#issuecomment-7762002222), [PC-852](https://github.com/OpenRSI-Foundation/physics-commons/issues/1299#issuecomment-7761999019).
  - **OpenPhysics-Bench (reviewing expert, 2026):** Reviewed the Lean 4 formulations of the quantum adiabatic theorem and steady-state thermodynamic uncertainty relation, checking physical assumptions, theorem statements, and prior work. Both signed reviews are public, and literature corrections were incorporated. [[project]](https://openrsi.foundation/openrsi-physics/) [[Problem 47]](https://openrsi.foundation/openrsi-physics/#task-lean-adiabatic-theorem) [[Problem 48]](https://openrsi.foundation/openrsi-physics/#task-lean-tur-steady-state)
- **NeuralEcho MACS high-density communication-related EEG dataset (co-author, 2026.08.07):** Co-author of a CC0, BIDS-formatted dataset of 127-channel recordings (122 scalp EEG channels) from 30 participants (32 conditions; 15,360 task events). Conducted technical validation through classification experiments and confusion-matrix analysis. [[DOI]](https://doi.org/10.18112/openneuro.ds008465.v1.0.0) [[arXiv]](https://arxiv.org/abs/2612.40432) [[dataset]](https://openneuro.org/datasets/ds008465/versions/1.0.0)
- Built **Scientific Manuscript Audit**, an open-source research workflow for Codex and Claude Code with claim-to-evidence tracing, synthetic evaluation cases, automated validation, and reproducible distribution packages. [[GitHub]](https://github.com/KangqiaoLiu/scientific-manuscript-audit)

## Experience

**2023–present — Lecturer of Physics**, School of Science, Xihua University, Chengdu, China  
Independent research in artificial intelligence, stochastic dynamics, nonequilibrium physics, and quantum information.

**2020–2023 — Ph.D. in Physics**, The University of Tokyo, Japan  
Advisor: Prof. Masahito Ueda. Thesis: *Theoretical Study on Information Engines for Quantum Transport*.

**2018–2020 — M.Sc. in Physics**, The University of Tokyo, Japan  
Advisor: Prof. Masahito Ueda. Thesis: *Thermodynamic Uncertainty Relations in Markovian Processes*.

## Selected independent research

**Dynamical activity universally bounds precision of response in Markovian nonequilibrium systems** — **Communications Physics (2025)**  
**Kangqiao Liu** and Jie Gu  
Established a universal kinetic bound connecting static response precision to dynamical activity in nonequilibrium Markov processes.  
[[journal]](https://www.nature.com/articles/s42005-025-01982-w) [[arXiv]](https://arxiv.org/abs/2410.20800)

**Readout locality and storage thresholds for the square-root bound in quantum random access codes** — **2026 preprint**  
**Kangqiao Liu** (sole author)  
Established the classical one-read bound and a two-read violation with shared randomness, and derived the exact asymptotic logarithmic-storage threshold, with key results formalized in Lean 4.  
[[arXiv]](https://arxiv.org/abs/2607.15617v2) [[code]](https://github.com/KangqiaoLiu/qrac-readout-locality)

**Maximal-velocity deficit under a finite-support constraint in a hard-wall half-line continuous-time quantum walk** — **Physical Review A (2026)**  
**Kangqiao Liu** and Deyou Chen  
Reduced an optimal transport problem to a principal-eigenvalue problem and derived the exact asymptotic velocity deficit under finite-support preparation.  
[[journal]](https://journals.aps.org/pra/abstract/10.1103/dyyr-z1k8) [[arXiv]](https://arxiv.org/abs/2609.01970)

- **Kangqiao Liu** and Jie Gu. *Nonadiabatic Work Statistics under Cyclic Driving*. To be published in **Physica A: Statistical Mechanics and its Applications** (2026.12.24; Accepted).
- **Kangqiao Liu** and Zongping Gong. *Oscillation-relaxation bounds for Markov jump processes*. **Scientific Reports (2026), Early access** (2026.12.16). [[journal]](https://www.nature.com/articles/s41598-026-84159-x) [[DOI]](https://doi.org/10.1038/s41598-026-84159-x) [[code (GitHub)]](https://github.com/KangqiaoLiu/oscillation-relaxation-bounds) [[code (Zenodo)]](https://zenodo.org/doi/10.5281/zenodo.23757111)
- **Kangqiao Liu**, Zongping Gong, and Masahito Ueda. *Thermodynamic Uncertainty Relation for Arbitrary Initial States*. **Physical Review Letters 125, 140602 (2020)**. [[journal]](https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.125.140602)
- **Kangqiao Liu** and Jie Gu. *Response kinetic uncertainty relation for Markovian open quantum systems*. **Physical Review A 113, 062443 (2026)**. [[journal]](https://journals.aps.org/pra/abstract/10.1103/ps1b-8l1x)
- **Kangqiao Liu**, Masaya Nakagawa, and Masahito Ueda. *Maxwell's demon for quantum transport*. **Physical Review A 113, 022436 (2026)**. [[journal]](https://journals.aps.org/pra/abstract/10.1103/rhvv-yd6w)
- Jie Gu and **Kangqiao Liu**. *Finite-Frequency Fluctuation-Response Bounds for Open Quantum Systems*. **Quantum Science and Technology 11, 045098 (2026)**. [[journal]](https://iopscience.iop.org/article/10.1088/2058-9565/aeaf7f)

## AI-assisted physics education

**Advanced Quantum Mechanics**  
Developed a graduate-level course with nine chapters of English lecture notes and 35 browser-based numerical investigations, integrating worked derivations, independent numerical checks, and guided tasks for AI-assisted physics learning.  
[[interactive course]](https://kangqiaoliu.github.io/courses/advanced-quantum-mechanics/companion/) [[GitHub]](https://github.com/KangqiaoLiu/advanced-quantum-mechanics-lecture-note)

## Selected funding

- **National Natural Science Foundation of China, Young Scientists Fund (Category C)**, Principal Investigator, CNY 300,000, 2027–2029.
- **Xihua University Scientific Research Start-up Foundation**, Principal Investigator, 2024–2026.
- **JSPS DC2 Grant-in-Aid for Research Fellow**, Principal Investigator, 2023.

## Technical and research skills

- **Programming / research computing:** Python, PyTorch, NumPy/SciPy, Jupyter, Git, Linux, reproducible numerical workflows.
- **Research methods:** stochastic-process modeling, optimization theory, analytical derivations, numerical experiments, benchmarking and evaluation design.
- **Scientific communication:** LaTeX, reproducible research packages, technical writing and peer review across AI and physics.

## Academic service

Reviewer for **NeurIPS, ICLR, ICML, AISTATS**; **Physical Review Letters, Physical Review Research, Physical Review A, Physical Review E, Communications Physics, IEEE Transactions on Information Theory**.
