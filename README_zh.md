<div align="center">

<img src="assets/cover_banner.png" alt="从代码补全到智能体开发 — 综述主视觉" width="100%" />

# 从代码补全到智能体开发
### AI 编程智能体、生态系统与软件工程实践演进综述
#### *From Code Completion to Agentic Development: A Survey of AI Coding Agents, Ecosystems, and Evolving Software Engineering Practice*

[![期刊](https://img.shields.io/badge/期刊-Data%20Science%20and%20Engineering-2563EB?style=for-the-badge)](https://doi.org/10.1007/s41019-026-00371-9)
[![DOI](https://img.shields.io/badge/DOI-10.1007%2Fs41019--026--00371--9-06B6D4?style=for-the-badge)](https://doi.org/10.1007/s41019-026-00371-9)
[![开放获取](https://img.shields.io/badge/Open%20Access-CC%20BY%204.0-10B981?style=for-the-badge)](https://creativecommons.org/licenses/by/4.0/)
[![文献截止日](https://img.shields.io/badge/证据截止日-2026--02--28-F97316?style=for-the-badge)](#方法学与可复现审计账本)
[![证据语料](https://img.shields.io/badge/分级证据库-154%20篇文献与信源-0F172A?style=for-the-badge)](data/evidence-corpus.csv)

**Language / 语言切换:** [English](README.md) | **简体中文**

**[访问中英文交互项目主页](https://catyans.github.io/AI-Coding-Agents-Survey/)**

---

**Yanshu Wang**<sup>1</sup>, **Chenfeng Yang**<sup>2</sup>, **Shuyang Hou**<sup>1</sup>, **Xinye Xu**<sup>1</sup>, **Bin Cui**<sup>1</sup>, **Yanbing Jiang**<sup>1</sup>, **Tong Yang**<sup>1,*</sup>

<sup>1</sup> 北京大学（Peking University） &nbsp;|&nbsp; <sup>2</sup> 浙江大学（Zhejiang University）  
<sup>*</sup> 通讯作者：`yangtong@pku.edu.cn` &nbsp;|&nbsp; 第一作者：`yanshuwang@pku.edu.cn`

*论文已于 2026 年 11 月 13 日正式在线发表于 Springer Nature 旗下期刊 **Data Science and Engineering**（开放获取 CC BY 4.0）。*

[论文原文 (SpringerLink)](https://link.springer.com/article/10.1007/s41019-026-00371-9) &nbsp;·&nbsp;
[DOI 永久链接](https://doi.org/10.1007/s41019-026-00371-9) &nbsp;·&nbsp;
[154 篇证据账本 (CSV)](data/evidence-corpus.csv) &nbsp;·&nbsp;
[12 系统分类编码 (CSV)](data/taxonomy-coding.csv) &nbsp;·&nbsp;
[论断溯源账本 (CSV)](data/claim-evidence.csv) &nbsp;·&nbsp;
[BibTeX 引用](#引用格式)

</div>

---

## 最新动态

- **[2026-11-13]** 综述论文在 Springer Nature 旗下 ***Data Science and Engineering*** 正式在线出版（Open Access, CC BY 4.0，[DOI: 10.1007/s41019-026-00371-9](https://doi.org/10.1007/s41019-026-00371-9)）。
- **[开放复现包]** 论文配套的机读审计账本（`evidence-corpus.csv`、`claim-evidence.csv`、`taxonomy-coding.csv`、`discovery_counts.json`）及 Python 审计脚本已全部公开于 [`data/`](data/) 目录。

---

## 论文简介与核心特色

大语言模型（LLM）已将软件开发辅助从 Token 级代码补全拓展至能够**自主浏览代码库、跨文件编辑、调用终端工具并依据测试反馈迭代修复**的智能体系统（AI Coding Agents）。然而，当下行业讨论中常常将**技术能力、商业指标、真实生产力与自治宣称**混为一谈。

本综述系统覆盖截至 **2026 年 2 月 28 日** 的学术研究、代表性系统与带时间戳的产业证据，从技术原理、商业生态、开发者工作流、评测基准、治理风险与开放方向六个层面，提供一份**克制、透明、可审计**的全景研究参考。

<div align="center">
  <img src="assets/fig1_evolution_timeline.png" alt="AI编程演进全景图（2021–2026.02）" width="100%" />
  <br />
  <sub><em>图 1：AI 编程系统四阶段演进全景（2021–2026.02）——重心持续迁移，但四种交互模式长期并存，而非单向替代。</em></sub>
</div>

### 本综述的四大差异化价值

1. **方法学诚实与全链路可审计：** 明确界定为**结构化范围综述（Structured Scoping Survey）**而非伪 PRISMA 综述。在 arXiv、Semantic Scholar、DBLP 三大数据库检索获得 **29,784** 条库内去重记录（跨库去重后 **18,261** 条），目的性筛选并分级整理为 **154 个核心证据源**（Tier A 同行评审 92 篇、Tier B 预印本 30 篇、Tier C 厂商/行业/调研 20 篇、Tier D 背景/新闻 12 篇），全部开放机读 CSV 账本。
2. **五维分类法——将“计算架构”与“人工监督”彻底解耦：** 拒绝用单一自治阶梯混合所有维度，规定每个系统在每个正交维度上仅取唯一主值；对内部架构未公开的商业黑盒产品诚实标注为 `Undisclosed（未披露）`，不作臆测。
3. **严格区分“技术能力”“商业表现”与“用户采用”：** 明确指出融资估值、产品宣传、问卷意向和基准跑分各自回答不同问题，绝不以商业指标替代技术成熟度。
4. **直面生产力悖论与评测体系盲区：** 并列呈现受控实验加速（+55%）与独立随机对照试验（METR 2025：资深维护者反慢 19%）及信任鸿沟（84% 使用/计划使用 vs. 46% 不信任）；系统审计 **14 个主流编程基准**，揭示其中 **0 / 14** 评估人机协作维度。

---

## 目录导航

- [方法学与可复现审计账本](#方法学与可复现审计账本)
- [五维分类法与 12 个代表系统重编码](#五维分类法与-12-个代表系统重编码)
- [六大核心技术支柱与五大工程权衡](#六大核心技术支柱与五大工程权衡)
- [软件生命周期（SDLC）证据密度图谱](#软件生命周期sdlc证据密度图谱)
- [商业生态、工作流演进与生产力悖论](#商业生态工作流演进与生产力悖论)
- [评测体系审计与 SWE-bench 拐点（14 个基准）](#评测体系审计与-swe-bench-拐点14-个基准)
- [开源治理警报、四层协议栈假说与七大未来方向](#开源治理警报四层协议栈假说与七大未来方向)
- [仓库结构与数据复现指南](#仓库结构与数据复现指南)
- [引用格式](#引用格式)

---

## 方法学与可复现审计账本

| 审计指标 | 精确数值 | 对应数据文件 |
| :--- | :--- | :--- |
| **纳入时间窗口** | 2021 年 1 月 1 日 – 2026 年 2 月 28 日 | [`data/discovery_counts.json`](data/discovery_counts.json) |
| **arXiv 库内去重记录** | 11,254 条（按提交日期 ≤ 2026-02-28） | 主布尔检索式 |
| **Semantic Scholar 库内去重记录** | 17,876 条（按发布日期 ≤ 2026-02-28） | 主布尔检索式 |
| **DBLP 库内去重记录** | 654 条（2026 年 381 条经 Crossref DOI 逐条核验：68 条确认在截止日前，313 条剔除） | 主拆解检索式 |
| **跨库去重后候选总量** | **18,261 条**（由 29,784 条库内记录去重合并） | 检索快照 |
| **最终分级证据语料库** | **154 篇/份**（Tier A: 92 · Tier B: 30 · Tier C: 20 · Tier D: 12） | [`data/evidence-corpus.csv`](data/evidence-corpus.csv) |

---

## 五维分类法与 12 个代表系统重编码

<div align="center">
  <img src="assets/fig2_five_dim_taxonomy.png" alt="AI编程系统五维分类法与架构监督解耦" width="100%" />
  <br />
  <sub><em>图 2：五维分类法框架及 12 个代表系统在“计算架构 × 人工监督”维度上的解耦示例。</em></sub>
</div>

本综述建立由 **5 个正交维度** 组成的分类体系：

1. **交互范式（Interaction Paradigm）：** 代码补全（Completion）· 对话生成（Conversational）· 智能体（Agentic）· 全生命周期目标（Lifecycle-wide target，*注：截至 2026 年 2 月 28 日尚无可靠的生产级验证*）
2. **计算架构（Computational Architecture）：** 固定流水线（Fixed pipeline）· 单智能体（Single agent）· 多智能体（Multi-agent）· 未披露（Undisclosed）
3. **部署形态（Deployment Form）：** IDE · CLI · Web/云端（Web/cloud）· 开发库/框架（Library/framework）
4. **编排模式（Orchestration Mode）：** 自包含（Self-contained）· 框架托管（Framework-managed）· 协议介导（Protocol-mediated, MCP）· 未披露（Undisclosed）
5. **人工监督（Human-Oversight Mode）：** 持续引导（Continuous steering）· 审批门控（Approval-gated）· 完成后审查（Review at completion）· 例外介入（Exception-only）· 未披露（Undisclosed）

<details open>
<summary><strong>12 个代表性 AI 编程系统的五维完整编码表（对应 <code>data/taxonomy-coding.csv</code>）</strong></summary>

| 代表系统 | 交互范式 | 计算架构 | 部署形态 | 编排模式 | 人工监督 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **GitHub Copilot (补全模式)** | 代码补全 | 固定流水线 | IDE | 自包含 | 持续引导 |
| **Cursor Agent** | 智能体 | 单智能体 | IDE | 自包含 | 审批门控 |
| **Claude Code** | 智能体 | 单智能体 | CLI | 自包含 | 审批门控 |
| **Aider** | 智能体 | 单智能体 | CLI | 自包含 | 审批门控 |
| **SWE-agent** | 智能体 | 单智能体 | CLI | 自包含 | 完成后审查 |
| **Agentless** | 智能体 | 固定流水线 | 开发库/框架 | 自包含 | 完成后审查 |
| **OpenHands (CodeAct)** | 智能体 | 单智能体 | 开发库/框架 | 框架托管 | 审批门控 |
| **AutoCodeRover** | 智能体 | 单智能体 | CLI | 自包含 | 完成后审查 |
| **MetaGPT** | 智能体 | 多智能体 | 开发库/框架 | 框架托管 | 完成后审查 |
| **ChatDev** | 智能体 | 多智能体 | 开发库/框架 | 框架托管 | 完成后审查 |
| **MASAI** | 智能体 | 多智能体 | 开发库/框架 | 框架托管 | 完成后审查 |
| **Devin** | 全生命周期目标 | 未披露 | Web/云端 | 未披露 | 未披露 |

</details>

> **核心观察：** 将“计算架构”与“人工监督”解耦后可见：同为**单智能体**，Cursor Agent / Claude Code / Aider 默认采用**审批门控**，而 SWE-agent / AutoCodeRover 默认采用**完成后审查**；**Agentless** 属于**固定流水线**而非自主智能体；而黑盒商业产品（如 Devin）因公开信息不足以验证内部控制回路，被严谨标注为**未披露**。

---

## 六大核心技术支柱与五大工程权衡

<div align="center">
  <img src="assets/fig3_tech_pillars_tradeoffs.png" alt="核心技术全景：六大支柱与五大工程权衡" width="100%" />
  <br />
  <sub><em>图 3：AI 编程智能体的六大核心技术支柱与五大关键系统工程权衡。</em></sub>
</div>

### 六大技术支柱
1. **代码理解与编辑：** 填充中间目标（FIM）、Diff / 搜索替换式精准补丁生成、定位-修复流水线。
2. **仓库级上下文管理：** 代码检索增强（RAG）、RepoFormer、基于 tree-sitter 的仓库符号地图（Repo Map）以及长上下文窗口下的注意力衰减权衡。
3. **规划与任务分解：** ReAct 循环、层级化故障定位（AutoCodeRover / CodeR）、智能体-计算机接口设计（SWE-agent ACI）与智能体上下文工程（ACE, ICLR 2026）。
4. **工具与环境集成：** 终端/LSP/浏览器工具调用、模型上下文协议（MCP）与智能体间通信协议（A2A）。
5. **多智能体协作：** 角色流水线（MetaGPT、ChatDev）、模块化子智能体（MASAI）、辩论与层级分工，以及并行 git worktree 带来的合并冲突与状态漂移难题。
6. **反馈与自适应学习：** 测试驱动执行反馈、自我反思（Reflexion / Self-Refine）、智能体强化学习（RL）、推理时计算扩展（Test-time Compute Scaling）与合成轨迹训练。

### 五大工程权衡
- **RAG 检索 vs. 超长上下文窗口**
- **单智能体 vs. 多智能体协作**
- **自由规划智能体 vs. 固定流水线（Agentless）**
- **更高自治度 vs. 人工审批可控性**
- **基座模型规模 vs. 脚手架与 ACI 接口设计**

---

## 软件生命周期（SDLC）证据密度图谱

本综述不对各阶段赋予缺乏实证基础的主观“成熟度打分”，而是按**可执行实证证据密度**将 9 个 SDLC 阶段划分为三档：

- **可执行证据较丰富：** 代码实现与生成、自动化测试生成、调试与自动程序修复（APR）。
- **证据中等/分化：** 代码审查辅助、文档生成与维护。
- **证据薄弱/以原型为主：** 需求分析与架构设计、DevOps 与生产运维、软件项目管理、遗留大型系统现代化迁移。

---

## 商业生态、工作流演进与生产力悖论

<div align="center">
  <img src="assets/fig4_productivity_eval_gap.png" alt="生产力悖论与评测体系拐点" width="100%" />
  <br />
  <sub><em>图 4：严格区分技术、商业与采用证据后的两大发现——生产力与信任悖论、评测基准盲区与 SWE-bench 拐点。</em></sub>
</div>

- **商业生态五大原型（2026 年 2 月快照）：** AI 原生 IDE、自主任务智能体、IDE 副驾驶插件、CLI 智能体、编排平台/API；商业模式聚焦席位订阅、按量计费、开源核心+托管服务与 API 平台四类。截止日前的代表性产业节点包括 Cognition 收购 Windsurf，以及 Apple 在 2026 年 2 月发布的 Xcode 26.3 中原生接入第三方智能体编程能力。
- **工作流光谱与实践概念辨析：** 从低验证强度的 **Vibe Coding**（Karpathy 2025 提出，获选柯林斯词典 2025 年度词汇），到强约束的**规格驱动开发（Specification-Driven Development）**，再到业界兴起的 *Agentic / Context / Harness Engineering*——综述提醒这些实践标签尚缺乏统一操作定义与对照实证，研究应报告具体干预机制而非笼统贴标签。
- **生产力与信任的真实张力：**
  - 受控/厂商相关研究（Peng 等，2023）在特定孤立任务中测得完成时间缩短 **55%**；
  - 独立随机对照试验（**METR 2025**）显示，资深开源维护者在熟悉仓库中使用 2025 年初的 AI 工具完成任务耗时反而**增加 19%**——且开发者本人主观上仍误以为提速了；
  - **Stack Overflow 2025 调研**显示，**84%** 的受访开发者正在使用或计划使用 AI 工具，但同时有 **46%** 明确不信任 AI 输出的准确率。

---

## 评测体系审计与 SWE-bench 拐点（14 个基准）

| 基准名称 | 任务类型 | 可执行验证 | 仓库级推理 | 人类协作维度 | 主要局限 |
| :--- | :--- | :---: | :---: | :---: | :--- |
| HumanEval / MBPP | 函数级代码合成（Python） | ✓ | ✗ | ✗ | 函数级、公开静态题目 |
| EvalPlus | 强化测试函数合成 | ✓ | ✗ | ✗ | 仍局限于函数级 |
| LiveCodeBench | 竞赛编程（抗污染） | ✓ | ✗ | ✗ | 竞赛场景，非软件工程仓库 |
| CrossCodeEval | 跨文件补全 | ✗ | ✓ | ✗ | 仅测补全而非任务解决 |
| RepoBench | 仓库级补全 | ✗ | ✓ | ✗ | 仅测补全而非任务解决 |
| BigCodeBench | 多 API 复杂生成 | ✓ | ✗ | ✗ | 单文件范围 |
| SWE-bench Verified | Issue 修复（Python） | ✓ | ✓ | ✗ | 存在污染与测试缺陷；OpenAI 于 2026.02 停报 |
| SWE-bench Pro | 长程多语言 Issue 修复 | ✓ | ✓ | ✗ | 分布更难且不同；对脚手架高度敏感 |
| SWE-bench Multilingual | 多语言 Issue 修复（9 语言） | ✓ | ✓ | ✗ | 单语言样本规模偏小 |
| SWE-bench Multimodal | 视觉/UI 缺陷修复（JS） | ✓ | ✓ | ✗ | 局限于前端视觉任务分布 |
| SWE-rebench | 动态新鲜 Issue 流水线 | ✓ | ✓ | ✗ | 自动构建需严格验证与版本锁定 |
| Terminal-Bench 2.0 | 终端与运维（89 任务） | ✓ | ~ | ✗ | 偏向运维命令行子集 |
| BaxBench | 后端安全编码（392 任务） | ✓ | ~ | ✗ | 仅覆盖后端场景 |
| Aider Polyglot | 多语言代码编辑 | ✓ | ~ | ✗ | 偏重编辑操作能力 |

> **关键发现：**
> 1. **14 个主流基准中，无一（0 / 14）评估人机协作、代码可审查性或团队工作流融入成本。**
> 2. **正确理解 SWE-bench Verified → Pro 的分数落差：** 尽管 Verified 公开最高分曾升至 **80.9%**，但 OpenAI 于 **2026 年 2 月 23 日**因审计发现测试缺陷与训练数据暴露而宣布停报 Verified、转向推荐 SWE-bench Pro。本综述特别指出：**仅凭 Verified 与 Pro 之间的分数差并不能直接断定“刷榜/作弊”**，因为两者在语言分布、任务周期与脚手架条件上本就存在本质差异，污染与缺陷必须通过直接审计来证实。

---

## 开源治理警报、四层协议栈假说与七大未来方向

<div align="center">
  <img src="assets/fig5_four_layer_future.png" alt="未来演进蓝图：四层互操作协议栈与七大研究方向" width="100%" />
  <br />
  <sub><em>图 5：互操作研究四层协议栈分析假说与七大开放研究方向。</em></sub>
</div>

### 现实世界治理信号
- **开源社区“AI Slopageddon”：** 低成本生成与高成本人工审查的不对称正冲击开源维护者，例如 *curl* 于 2026 年 1 月因低质报告过载终止漏洞悬赏项目。
- **智能体自治边界与追责：** 2026 年 2 月围绕 *matplotlib* 项目的公开事件凸显了动作边界、显式授权与行为审计追踪的紧迫性。
- **工具与插件供应链安全：** 被授予文件、终端、凭据与网络权限的编码智能体面临严重的供应链与混淆代理人（confused-deputy）风险。

### 七大开放研究方向
1. **长周期任务与持久状态管理**（控制上下文污染与规划误差累积）
2. **智能体互操作与协议标准化**（面向 MCP → A2A → 编排 → 治理四层分析假说的形式化语义与跨域信任）
3. **组合能力涌现与安全治理**（防止单项合规权限组合为危险能力）
4. **多模态需求规格与交互**（融合原型图、架构图、界面截图与代码库）
5. **形式化验证与可信代码保障**（结合定理证明、模型检验与基于属性的测试）
6. **人机协作与开发者认知模型**（实证检验经验水平 × 仓库熟悉度交互效应与全流程审查成本）
7. **遗留大型系统渐进式现代化**（聚焦语义等价、隐性业务规则保留与渐进迁移评测）

---

## 仓库结构与数据复现指南

```text
.
├── README.md                        # 英文主页面
├── README_zh.md                     # 中文主页面（本文件）
├── index.html                       # 可选：一键开启 GitHub Pages 的双语学术展示页
├── LICENSE                          # CC BY 4.0（文档与数据）& MIT（审计脚本）
├── assets/                          # 主视觉封面与全套信息图
│   ├── cover_banner.png
│   ├── survey_overview_en.png
│   └── fig1..fig5_*.png
└── data/                            # 论文配套机读账本与审计脚本
    ├── discovery_counts.json        # 三大数据库检索与去重计数
    ├── evidence-corpus.csv          # 完整 154 篇/份分级证据账本
    ├── claim-evidence.csv           # 核心论断—证据溯源账本
    ├── taxonomy-coding.csv          # 12 个代表系统五维编码数据
    ├── requirements.txt
    └── scripts/                     # 去重、账本构建与质量核查脚本
```

### 一行命令快速核验 154 篇分级证据库

```bash
python3 -c "
import csv
from collections import Counter
with open('data/evidence-corpus.csv', encoding='utf-8') as f:
    rows = list(csv.DictReader(f))
print('总信源数:', len(rows))
print('按证据层级分布:', dict(Counter(r['evidence_tier'] for r in rows)))
print('按信源类型分布:', dict(Counter(r['source_type'] for r in rows)))
"
```

---

## 引用格式

如果本综述、五维分类体系或开放证据账本对您的研究或工程实践有所帮助，欢迎引用：

```bibtex
@article{wang2026fromcodecompletion,
  title   = {From Code Completion to Agentic Development: A Survey of AI Coding Agents, Ecosystems, and Evolving Software Engineering Practice},
  author  = {Wang, Yanshu and Yang, Chenfeng and Hou, Shuyang and Xu, Xinye and Cui, Bin and Jiang, Yanbing and Yang, Tong},
  journal = {Data Science and Engineering},
  year    = {2026},
  month   = {nov},
  doi     = {10.1007/s41019-026-00371-9},
  url     = {https://doi.org/10.1007/s41019-026-00371-9},
  publisher = {Springer Science and Business Media LLC}
}
```

---

## 许可协议与联系我们

- **论文与开放数据账本：** 遵循 [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/) 开放获取协议。
- **审计与复现脚本：** 遵循 [MIT License](LICENSE)。
- **联系作者：** 第一作者 Yanshu Wang（`yanshuwang@pku.edu.cn`） · 通讯作者 Tong Yang（`yangtong@pku.edu.cn`）。
