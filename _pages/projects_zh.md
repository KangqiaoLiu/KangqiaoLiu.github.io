---
layout: archive
title: "项目"
permalink: /projects_zh/
author_profile: true
---

<ol class="project-list" aria-label="开放项目">
  <li class="project-card" id="openphysics-bench">
    <div class="project-card__header">
      <div class="project-card__meta">
        <span class="project-card__category">科学智能 · 基准评测 · 审核专家 · 2026.12</span>
      </div>
      <h2 class="project-card__title">OpenPhysics-Bench</h2>
      <p class="project-card__lede">OpenRSI Foundation 的研究级物理 AI 评测基准，使用可执行验证程序、已发表结果和机器验证证明评估智能体的科学推理能力。</p>
    </div>

    <div class="project-card__content">
      <p class="project-card__scope">
        <strong>我的贡献（审核专家）：</strong> 我负责审核
        <a href="https://openrsi.foundation/openrsi-physics/#task-lean-adiabatic-theorem" target="_blank" rel="noopener">定量量子绝热定理（第 47 题）</a>及
        <a href="https://openrsi.foundation/openrsi-physics/#task-lean-tur-steady-state" target="_blank" rel="noopener">稳态热力学不确定性关系（第 48 题）</a>的 Lean 4 形式化任务设定，
        核查物理假设、数学定义、定理陈述和相关文献。
        项目方根据我的审核意见，补充了对 Qatlib 已有 Kato 输运形式化成果的说明，以及
        Maes 与 Netočný (2008) 关于有限状态大偏差理论的文献。
        两份署名审核报告及项目方的处理结果均已在相应题目页面公开。
      </p>
    </div>

    <div class="project-card__actions">
      <a class="ai-button ai-button--primary" href="https://openrsi.foundation/openrsi-physics/" target="_blank" rel="noopener">
        项目官网 <span aria-hidden="true">↗</span>
      </a>
      <a class="ai-button" href="https://github.com/OpenRSI-Foundation/openphysics-bench" target="_blank" rel="noopener">
        GitHub 仓库 <span aria-hidden="true">↗</span>
      </a>
      <a class="ai-button" href="https://huggingface.co/datasets/OpenPhysics-Bench/openphysics-bench" target="_blank" rel="noopener">
        Hugging Face <span aria-hidden="true">↗</span>
      </a>
    </div>
  </li>

  <li class="project-card">
    <div class="project-card__header">
      <div class="project-card__meta">
        <span class="project-card__category">开放课程资源 · 交互式物理学习 · 2026.10</span>
      </div>
      <h2 class="project-card__title">Advanced Quantum Mechanics · 高等量子力学</h2>
      <p class="project-card__lede">九章全英文研究生讲义及 35 个交互实验，涵盖能谱、动力学、量子测量、散射、拓扑和量子学习，配套完整推导、独立数值检验和探索性问题。</p>
    </div>

    <div class="project-card__content">
      <p class="project-card__scope"><a href="https://github.com/KangqiaoLiu/advanced-quantum-mechanics-lecture-note/blob/main/COPYRIGHT.md" target="_blank" rel="noopener">版权与许可说明</a></p>
    </div>

    <div class="project-card__actions">
      <a class="ai-button ai-button--primary" href="/courses/advanced-quantum-mechanics/companion/">
        交互式课程 <span aria-hidden="true">↗</span>
      </a>
      <a class="ai-button" href="/courses/advanced-quantum-mechanics/pdf/advanced-quantum-mechanics.pdf" target="_blank" rel="noopener" type="application/pdf">
        英文讲义 PDF <span aria-hidden="true">↗</span>
      </a>
      <a class="ai-button" href="https://github.com/KangqiaoLiu/advanced-quantum-mechanics-lecture-note" target="_blank" rel="noopener">
        公开仓库 <span aria-hidden="true">↗</span>
      </a>
    </div>
  </li>

  <li class="project-card" id="neuralecho-macs">
    <div class="project-card__header">
      <div class="project-card__meta">
        <span class="project-card__category">开放数据集 · 脑机接口 · 共同作者 · 2026.08.07</span>
      </div>
      <h2 class="project-card__title">NeuralEcho MACS high-density communication-related EEG dataset</h2>
      <p class="project-card__lede">面向神经通信与脑机接口研究的开放数据集，涵盖发声与书写的想象和执行任务。</p>
    </div>

    <div class="project-card__content">
      <p>
        数据集包含 30 名受试者的 127 导脑电记录，任务涉及中文笔画“横、竖、撇、捺”及英文字母 a、b、c、d，共 32 种实验条件和 15,360 个任务事件。原始记录、源数据和衍生数据按脑成像数据结构（BIDS）组织。OpenNeuro v1.0.0 于 2026 年 8 月 7 日发布，采用 CC0 许可。
      </p>
      <p class="project-card__scope">
        <strong>我的贡献（共同作者）：</strong> 负责数据集的技术验证，通过分类实验及混淆矩阵分析评估不同任务条件下脑电信号的可区分性。数据集署名为 Huang Jinfeng、Kangqiao Liu、Li Zhongjie 和 Jin Yongdong。
      </p>
    </div>

    <div class="project-card__actions">
      <a class="ai-button ai-button--primary" href="https://doi.org/10.18112/openneuro.ds008465.v1.0.0" target="_blank" rel="noopener">
        OpenNeuro（DOI） <span aria-hidden="true">↗</span>
      </a>
      <a class="ai-button" href="https://www.nemar.org/dataset/on008465" target="_blank" rel="noopener">
        NEMAR 镜像 <span aria-hidden="true">↗</span>
      </a>
      <a class="ai-button" href="https://www.neuralecho.cn/data.html" target="_blank" rel="noopener">
        NeuralEcho 开放数据平台 <span aria-hidden="true">↗</span>
      </a>
      <a class="ai-button" href="https://github.com/OpenNeuroDatasets/ds008465" target="_blank" rel="noopener">
        GitHub 仓库 <span aria-hidden="true">↗</span>
      </a>
    </div>
  </li>

  <li class="project-card">
    <div class="project-card__header">
      <div class="project-card__meta">
        <span class="project-card__category">科研工具 · 科学工作流 · 2026.07</span>
      </div>
      <h2 class="project-card__title">Scientific Manuscript Audit</h2>
      <p class="project-card__lede">面向 Codex 与 Claude Code 的稿件审查工作流，追踪论文主张所需证据，分别评估技术正确性、创新性和科学意义。</p>
    </div>

    <div class="project-card__content">

      <div class="project-card__workflow" aria-label="审查结构">
        <span>审查结构</span>
        <code>主张 → 证明责任 → 已检查证据 → 决策相关缺口 → 有边界的解决方案 → 对投稿建议的影响</code>
      </div>

      <ul class="project-card__features">
        <li>可追踪的主张—证据分析</li>
        <li>合成评测案例与自动化校验</li>
        <li>Codex 与 Claude Code 分发包</li>
        <li>明确的保密性与负责任使用保护</li>
      </ul>

      <p class="project-card__scope">适用材料：作者自有、公开或明确授权的稿件。</p>
    </div>

    <div class="project-card__actions">
      <a class="ai-button ai-button--primary" href="https://github.com/KangqiaoLiu/scientific-manuscript-audit" target="_blank" rel="noopener">
        GitHub 仓库 <span aria-hidden="true">↗</span>
      </a>
    </div>
  </li>
</ol>
