---
layout: archive
title: "研究方向"
permalink: /research_zh/
author_profile: true
redirect_from:
  - /resume
---

{% include base_path %}

* <strong id="artificial-intelligence">人工智能</strong>
  * <span id="neuralecho-macs-research"></span> 我们发布了**NeuralEcho MACS 高密度脑电数据集**，涵盖 30 名受试者对中文笔画及英文字母的想象与执行发声、书写任务，共 32 种条件和 15,360 个任务事件。我负责数据集的技术验证，在三种预处理方案、四种神经网络基线及九类解码任务上开展受试者内与受试者间评估，并分析符号解码的误差结构。 [[arXiv:2612.40432]](https://arxiv.org/abs/2612.40432) [[dataset]](https://openneuro.org/datasets/ds008465/versions/1.0.0) [[论文]]({{ '/publications_zh/' | relative_url }}#neuralecho-macs-paper) [[项目]]({{ '/projects_zh/' | relative_url }}#neuralecho-macs)
  * <span id="openphysics-bench-research"></span> 我们提出了面向物理前沿问题的**自主 AI 科研评测基准（OpenPhysics-Bench）**，通过文献参照、分级研究里程碑和程序化验证评估科研进展。在 50 项任务、1,200 次自主科研实验中，AI 智能体在 41 个开放问题中的 30 个上超越已有成果，并产生 35 项经独立核查的新科学结果。作为审核专家，我参与了量子绝热定理与稳态热力学不确定性关系的 Lean 4 任务审核。[[arXiv:2612.18501]](https://arxiv.org/abs/2612.18501) [[论文]]({{ '/publications_zh/' | relative_url }}#openphysics-bench-paper) [[项目]]({{ '/projects_zh/' | relative_url }}#openphysics-bench)
  * 我建立了有限步长 SGD 的精确**单步对称性缺陷（one-step symmetry defect）**，统一对称性漂移中的噪声项与平方梯度项，并证明了多时刻 Markov 响应关系。在两项近抵消区域，仅考虑噪声的扩散近似会误判漂移和轨道控制效果；基于观测漂移的反馈则能抑制神经网络训练中的对称轨道偏移。[[AAAI-27]](https://arxiv.org/abs/2612.06810)
  * 对局部极小值附近的 minibatch SGD，我们推导了**稳态分布**并发现了**幂律逃逸率**。[[ICML 2022 Spotlight]](https://proceedings.mlr.press/v162/mori22a.html)
  * 我们解析研究了离散时间 SGD 中**小批量噪声（minibatch noise）的基本性质**。[[ICLR 2022 Spotlight]](https://openreview.net/forum?id=uorVGbWV5sw)
  * 对*有限学习率随机梯度下降（SGD）*，我们推导了噪声与模型涨落的解析公式，把离散更新尺度本身作为动力学的一部分来处理。[[ICML 2021]](http://proceedings.mlr.press/v139/liu21ad.html)

* <strong id="statistical-physics">统计物理与热力学</strong>
  * 我们证明了单热浴瞬时细致平衡条件下，周期驱动的长时间逐周期**功累积量生成函数**在任意驱动速度下完全由*循环态全计数统计度量*决定，动力学项与曲率项均消失。在慢驱动极限下，该度量的一阶计数场导数恢复非负热力学摩擦张量及热力学长度界。 (Physica A, accepted)
  * 我们建立了有限状态马尔可夫跳跃过程的**模式分辨振荡-弛豫界（ORBs）**，证明振荡频率的平方与衰减速率之比受*弛豫模式所采样的稳态耗散*限制。耗散非均匀性与模式局域化共同决定其相对全局熵产生界的偏离，高度对称网络中则恢复全局界。[[Sci. Rep. (2026)]](https://www.nature.com/articles/s41598-026-84159-x)
  * 我们建立了马尔可夫开放量子系统**输入输出框架**下的**有限频涨落响应界**，证明任意探测器的锁相响应精度受输出场*量子费舍尔信息*限制，并在耗散耦合调制下进一步受*信号通道活跃度*限制。[[Quantum Sci. Technol. **11**, 045098 (2026)]](https://iopscience.iop.org/article/10.1088/2058-9565/aeaf7f)
  * 我们建立了适用于连续监测马尔可夫开放量子系统稳态的**量子响应动力学不确定性关系（QR-KUR）**，证明轨迹观测量的*静态响应精度*受到常规量子动力学活性以及由外部微扰诱导的跨子空间跃迁项共同约束；后者在经典极限中消失，并可通过对称性分解和扇区选择定则进一步刻画。[[Phys. Rev. A **113**, 062443 (2026)]](https://arxiv.org/abs/2501.04895)
  * 基于*量子测量与反馈控制（即量子麦克斯韦妖）*，我们构建了**新型量子信息热机**并研究了其功率与效率等性质。[[Phys. Rev. A **113**, 022436 (2026)]](https://journals.aps.org/pra/abstract/10.1103/rhvv-yd6w)
  * 对一般非平衡马尔可夫过程，我们证明了**动力学活性（dynamical activity）**对静态响应的普适约束，得到**响应动力学不确定性关系（R-KUR）**。[[Commun. Phys. **8**, 62 (2025)]](https://www.nature.com/articles/s42005-025-01982-w)
  * 基于*62量子比特超导电路*，我们**实验实现了麦克斯韦妖**，这是首个基于**孤立量子多体系统**的相关实验。[[Phys. Rev. A **109**, 062614 (2024)]](https://journals.aps.org/pra/abstract/10.1103/PhysRevA.109.062614)
  * 我们建立了适用于任意初态的**热力学不确定性关系**，并将其应用于测量与反馈控制。[[Phys. Rev. Lett. **125**, 140602 (2020)]](https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.125.140602)
  * 我们将**量子信息热机**推广到*多费米子系统*，发现最左粒子位置就是反馈所需的**最小记录**。与粒子数无关的测量能量上界使记录代价保持紧凑，从而产生集体单位信息做功优势；标定工作点下提高 **44%**，高填充时受 **Pauli 阻塞**抑制。[[arXiv:2609.24558]](https://arxiv.org/abs/2609.24558)

* <strong id="quantum-physics">量子物理与信息</strong>
  * 我们研究了**有限支撑初态制备约束**如何限制*硬墙半无限链连续时间量子行走*中的弹道输运，将最优平均漂移严格化为主特征值问题，并证明其距最大群速度的亏损按 **π²J/(4M²)** 衰减；该系数来自连续 Fourier 窗口中的 Dirichlet 变分问题。[[Phys. Rev. A **114**, 032434 (2026)]](https://journals.aps.org/pra/abstract/10.1103/dyyr-z1k8)
  * 我们研究了**读出局域性**和**存储规模**如何决定量子随机存取码（QRAC）对猜想中平方根上界的突破。即使允许与输入无关的共享随机性，单次经典读取仍满足该界，而两次读取即可构造严格反例。我们还确定了经典编码突破该界所需的精确渐近对数存储阈值，并完成存储阈值和经典读取次数结果的 Lean 4 形式化证明。[[arXiv:2607.15617]](https://arxiv.org/abs/2607.15617v2)

* <strong id="gravitation">引力与混沌</strong>
  * 我们研究了*Kerr–Newman–AdS 时空*中带电自旋粒子的**经典混沌界**，发现违反主要由黑洞旋转、电荷、AdS 曲率和粒子角动量的竞争决定，反向旋转通常更易导致违反，而粒子内禀自旋主要引起较小的阈值移动。[[JHEP **10** (2026) 254]](https://link.springer.com/article/10.1007/JHEP10%282026%29254)
  * 我们研究了*Kerr–Newman 黑洞时空*中*带电自旋粒子*的**Lyapunov 指数界**，揭示了黑洞转动、粒子自旋、电荷与角动量如何共同决定其是否超过*表面引力/MSS 尺度*。[[Eur. Phys. J. C **86**, 677 (2026)]](https://doi.org/10.1140/epjc/s10052-026-15894-8)
  * 我们发现 *black-bounce–Kerr–Newman 时空*中的混沌界违反由**视界尺度与轨道不稳定尺度的竞争**控制：背景形变可使**表面引力**下降快于轨道不稳定性，而固定背景下粒子角动量、自旋与电荷共同移动跨界阈值。[[arXiv:2609.18143]](https://arxiv.org/abs/2609.18143)
