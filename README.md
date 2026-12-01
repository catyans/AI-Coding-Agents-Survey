<div align="center">

<img src="assets/cover_banner.png" alt="From Code Completion to Agentic Development — Survey Banner" width="100%" />

# From Code Completion to Agentic Development
### A Survey of AI Coding Agents, Ecosystems, and Evolving Software Engineering Practice

[![Journal](https://img.shields.io/badge/Journal-Data%20Science%20and%20Engineering-2563EB?style=for-the-badge)](https://doi.org/10.1007/s41019-026-00371-9)
[![DOI](https://img.shields.io/badge/DOI-10.1007%2Fs41019--026--00371--9-06B6D4?style=for-the-badge)](https://doi.org/10.1007/s41019-026-00371-9)
[![Open Access](https://img.shields.io/badge/Open%20Access-CC%20BY%204.0-10B981?style=for-the-badge)](https://creativecommons.org/licenses/by/4.0/)
[![Cutoff](https://img.shields.io/badge/Evidence%20Cutoff-2026--02--28-F97316?style=for-the-badge)](#methodology--reproducible-audit-ledger)
[![Sources](https://img.shields.io/badge/Evidence%20Corpus-154%20Graded%20Sources-0F172A?style=for-the-badge)](data/evidence-corpus.csv)

**Language / 语言切换:** **English** | [简体中文 (Chinese)](README_zh.md)

**[Visit the bilingual project website](https://catyans.github.io/AI-Coding-Agents-Survey/)**

---

**Yanshu Wang**<sup>1</sup>, **Chenfeng Yang**<sup>2</sup>, **Shuyang Hou**<sup>1</sup>, **Xinye Xu**<sup>1</sup>, **Bin Cui**<sup>1</sup>, **Yanbing Jiang**<sup>1</sup>, **Tong Yang**<sup>1,*</sup>

<sup>1</sup> Peking University, Beijing, China &nbsp;|&nbsp; <sup>2</sup> Zhejiang University, Hangzhou, China  
<sup>*</sup> Corresponding Author: `yangtong@pku.edu.cn` &nbsp;|&nbsp; First Author: `yanshuwang@pku.edu.cn`

*Published online in Springer Nature **Data Science and Engineering** on November 13, 2026.*

[Paper (SpringerLink)](https://link.springer.com/article/10.1007/s41019-026-00371-9) &nbsp;·&nbsp;
[DOI Record](https://doi.org/10.1007/s41019-026-00371-9) &nbsp;·&nbsp;
[Evidence Corpus (CSV)](data/evidence-corpus.csv) &nbsp;·&nbsp;
[Taxonomy Coding (CSV)](data/taxonomy-coding.csv) &nbsp;·&nbsp;
[Claim Ledger (CSV)](data/claim-evidence.csv) &nbsp;·&nbsp;
[BibTeX](#citation)

</div>

---

## News & Release Notes

- **[2026-11-13]** Our survey is officially published online (Open Access, CC BY 4.0) in Springer Nature's ***Data Science and Engineering*** ([DOI: 10.1007/s41019-026-00371-9](https://doi.org/10.1007/s41019-026-00371-9)).
- **[Reproducibility Release]** Full machine-readable evidence ledgers (`evidence-corpus.csv`, `claim-evidence.csv`, `taxonomy-coding.csv`, `discovery_counts.json`) and Python audit scripts are released in [`data/`](data/).

---

## Abstract & Why This Survey?

Large language models have extended software-development assistance from token-level code completion to **agentic systems** that navigate repositories, edit multiple files, invoke terminals and tools, and iterate on test feedback. However, public discourse around AI coding agents frequently conflates **technical capability**, **commercial traction**, **human productivity**, and **autonomy claims**.

This structured scoping survey covers literature, systems, and dated industry context through **28 February 2026**, providing an auditable, evidence-calibrated synthesis across technical architectures, commercial ecosystems, developer workflows, benchmarks, governance risks, and open research directions.

<div align="center">
  <img src="assets/survey_overview_en.png" alt="Survey Architecture and Five-Dimensional Taxonomy" width="100%" />
  <br />
  <sub><em>Figure: Survey scope, corpus rigor, five-dimensional taxonomy (decoupling computational architecture from human oversight), and core analytical pillars.</em></sub>
</div>

### Key Differentiators

1. **Auditable Scoping Methodology (No Fake PRISMA Claims):** From **29,784** within-database records (**18,261** cross-database unique records across arXiv, Semantic Scholar, and DBLP with Crossref DOI verification for 2026 entries), we purposively synthesize **154 evidence-graded sources** (92 Tier-A peer-reviewed, 30 Tier-B preprints, 20 Tier-C vendor/industry/survey, 12 Tier-D contextual/news) with full open audit ledgers.
2. **Five-Dimensional Taxonomy Decoupling Architecture from Oversight:** Rather than collapsing autonomy, interaction mode, and system design into a single ladder, every system takes one primary value per orthogonal axis—explicitly marking undisclosed commercial black boxes as `Undisclosed` rather than guessing.
3. **Strict Separation of Technical, Commercial, and Adoption Evidence:** Benchmark scores, funding/valuation figures, and developer survey self-reports answer different questions and are never used interchangeably as maturity proxies.
4. **Calibrated View of Productivity & Evaluation Turning Points:** Synthesizes conflicting productivity findings (controlled speedups vs. the METR 2025 RCT slowdown and Stack Overflow 2025 trust gap) and audits **14 representative benchmarks**—revealing that **0 out of 14** evaluate human/collaborative factors.

---

## Table of Contents

- [Methodology & Reproducible Audit Ledger](#methodology--reproducible-audit-ledger)
- [Five-Dimensional Taxonomy & 12-System Coding](#five-dimensional-taxonomy--12-system-coding)
- [Six Core Technical Pillars & Five Engineering Trade-offs](#six-core-technical-pillars--five-engineering-trade-offs)
- [SDLC Evidence Map](#sdlc-evidence-map)
- [Commercial Ecosystem & Workflow Evidence](#commercial-ecosystem--workflow-evidence)
- [Evaluation & Benchmark Audit (14 Benchmarks)](#evaluation--benchmark-audit-14-benchmarks)
- [Governance Signals & Seven Future Directions](#governance-signals--seven-future-directions)
- [Repository Structure & Reproducing the Audits](#repository-structure--reproducing-the-audits)
- [Citation](#citation)

---

## Methodology & Reproducible Audit Ledger

This work is a **structured scoping survey** (not an exhaustive PRISMA systematic review) with an explicit eligibility cutoff of **28 February 2026**.

| Metric | Value | Source / Audit Artifact |
| :--- | :--- | :--- |
| **Eligibility Window** | 1 January 2021 – 28 February 2026 | [`data/discovery_counts.json`](data/discovery_counts.json) |
| **arXiv Unique Records** | 11,254 (submitted date ≤ 2026-02-28) | Primary Boolean query |
| **Semantic Scholar Unique Records** | 17,876 (`publicationDateOrYear` ≤ 2026-02-28) | Primary Boolean query |
| **DBLP Unique Records** | 654 (381 entries from 2026 audited via Crossref DOI: 68 verified pre-cutoff, 313 excluded) | Primary decomposed query |
| **Cross-Database Unique Total** | **18,261** (from 29,784 within-database unique) | Deduplicated snapshot |
| **Final Graded Evidence Corpus** | **154 sources** (Tier A: 92 · Tier B: 30 · Tier C: 20 · Tier D: 12) | [`data/evidence-corpus.csv`](data/evidence-corpus.csv) |

---

## Five-Dimensional Taxonomy & 12-System Coding

We organize AI coding systems along **five orthogonal dimensions**—each assigned a single primary value per system:

1. **Interaction Paradigm:** `Completion` · `Conversational` · `Agentic` · `Lifecycle-wide target` *(no reliable production-grade demonstration by the Feb 28, 2026 cutoff)*
2. **Computational Architecture:** `Fixed pipeline` · `Single agent` · `Multi-agent` · `Undisclosed`
3. **Deployment Form:** `IDE` · `CLI` · `Web/cloud` · `Library/framework`
4. **Orchestration Mode:** `Self-contained` · `Framework-managed` · `Protocol-mediated (MCP)` · `Undisclosed`
5. **Human-Oversight Mode:** `Continuous steering` · `Approval-gated` · `Review at completion` · `Exception-only` · `Undisclosed`

> **Key Structural Insight:** Decoupling **Computational Architecture** from **Human Oversight** clarifies why systems with the same internal architecture exhibit sharply different operational risk profiles (e.g., `Cursor Agent` and `Claude Code` are approval-gated single agents, whereas `SWE-agent` and `AutoCodeRover` default to review-at-completion; `Agentless` is a **fixed pipeline**, not an autonomous agent; and commercial black boxes like `Devin` are explicitly coded as `Undisclosed`).

<details open>
<summary><strong>Complete 12-System Coding Matrix (from <code>data/taxonomy-coding.csv</code>)</strong></summary>

| System | Interaction | Architecture | Deployment | Orchestration | Human Oversight |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **GitHub Copilot (completion)** | Completion | Fixed pipeline | IDE | Self-contained | Continuous steering |
| **Cursor Agent** | Agentic | Single agent | IDE | Self-contained | Approval-gated |
| **Claude Code** | Agentic | Single agent | CLI | Self-contained | Approval-gated |
| **Aider** | Agentic | Single agent | CLI | Self-contained | Approval-gated |
| **SWE-agent** | Agentic | Single agent | CLI | Self-contained | Review at completion |
| **Agentless** | Agentic | Fixed pipeline | Library/framework | Self-contained | Review at completion |
| **OpenHands (CodeAct)** | Agentic | Single agent | Library/framework | Framework-managed | Approval-gated |
| **AutoCodeRover** | Agentic | Single agent | CLI | Self-contained | Review at completion |
| **MetaGPT** | Agentic | Multi-agent | Library/framework | Framework-managed | Review at completion |
| **ChatDev** | Agentic | Multi-agent | Library/framework | Framework-managed | Review at completion |
| **MASAI** | Agentic | Multi-agent | Library/framework | Framework-managed | Review at completion |
| **Devin** | Lifecycle-wide target | Undisclosed | Web/cloud | Undisclosed | Undisclosed |

</details>

---

## Six Core Technical Pillars & Five Engineering Trade-offs

Beyond base-model pre-training, real-world system performance is heavily determined by context pipelines, tool interfaces (ACI), scaffolds, and feedback loops:

| Six Core Technical Pillars | Representative Mechanisms & Works |
| :--- | :--- |
| **1. Code Understanding & Generation** | Fill-in-the-middle (FIM), diff/search-replace patching, localization–repair pipelines (Agentless) |
| **2. Repository-Level Context Management** | Code RAG, RepoFormer, tree-sitter Repo Maps, long-context windows vs. lost-in-the-middle decay |
| **3. Agentic Planning & Task Decomposition** | ReAct loops, hierarchical localization (AutoCodeRover, CodeR), ACI design (SWE-agent), Agentic Context Engineering (ACE, ICLR 2026) |
| **4. Tool & Environment Integration** | Direct shell/LSP/browser calling, Model Context Protocol (MCP), Agent-to-Agent Protocol (A2A) |
| **5. Multi-Agent Collaboration** | Role-based pipelines (MetaGPT, ChatDev), modular sub-agents (MASAI), debate/hierarchical teams, concurrent worktree merge conflicts |
| **6. Learning & Adaptation** | Execution/test-driven feedback, Reflexion, Self-Refine, agent RL, inference-time compute scaling, synthetic trajectory training |

### Five Core Engineering Trade-offs
- **RAG vs. Long-Context Windows:** Retrieval controls token cost and noise, while long-context simplifies pipelines yet still suffers from cross-file attention degradation.
- **Single-Agent vs. Multi-Agent:** Multi-agent designs mirror organizational roles but introduce coordination overhead, state drift, and compounding errors.
- **Autonomous Planning Agents vs. Fixed Pipelines (`Agentless`):** Structured localize–repair–validate pipelines often rival open-ended agents at lower cost on bounded issue resolution.
- **Higher Autonomy vs. Human Control:** Shifting from approval-gated to post-completion review speeds batch execution while increasing review burden and blast radius.
- **Base Model Scale vs. Harness / ACI Design:** Tool schemas, error formatting, and editing ergonomics can shift benchmark outcomes as much as model upgrades.

---

## SDLC Evidence Map

Rather than assigning arbitrary maturity scores, we evaluate nine software development lifecycle phases by **evidence density and artifact type**:

- **Stronger Executable Evidence:** Implementation & code generation, automated test generation, debugging & automated program repair (APR).
- **Moderate / Mixed Evidence:** Code review assistance, documentation generation & maintenance.
- **Thin / Prototype-Heavy Evidence:** Requirements & architectural design, DevOps / CI-CD & production infrastructure, software project management, legacy code modernization.

---

## Commercial Ecosystem & Workflow Evidence

### Ecosystem Archetypes (Feb 2026 Analytical Snapshot)
We distinguish **five commercial archetypes**—*AI-Native IDEs*, *Autonomous Task Agents*, *Copilot IDE Extensions*, *CLI Agents*, and *Orchestration Platforms/APIs*—and **four monetization patterns** (*seat-based subscription*, *usage/compute-based*, *open-source core + hosted services*, and *API/platform billing*). Notable ecosystem signals through the cutoff include Cognition's acquisition of Windsurf and Apple's February 2026 introduction of third-party agentic coding integration in Xcode 26.3.

### The Productivity & Trust Paradox
- **Controlled / Vendor-Associated Studies:** Early controlled tasks (e.g., Peng et al., 2023) reported **55% faster** task completion on a bounded task and participant sample.
- **Independent Randomized Evidence (METR 2025 RCT):** Experienced open-source maintainers working on familiar repositories took **19% longer** with early-2025 AI tools—even while predicting and perceiving a speedup.
- **Adoption vs. Trust Gap (Stack Overflow 2025):** **84%** of respondents reported using or planning to use AI tools, yet **46%** actively distrusted AI accuracy.
- **Workflow Spectrum:** Ranges from low-verification *"vibe coding"* (Karpathy 2025; Collins 2025 Word of the Year) to *specification-driven development* and emerging practitioner labels (*Agentic / Context / Harness Engineering*) that still require operational definitions and controlled evaluations.

---

## Evaluation & Benchmark Audit (14 Benchmarks)

We audit **14 representative benchmarks** across execution grounding, repository-level scope, and human/collaborative evaluation:

| Benchmark | Task Scope | Exec. | Repo. | Human | Principal Limitation |
| :--- | :--- | :---: | :---: | :---: | :--- |
| HumanEval / MBPP | Function synthesis (Python) | ✓ | ✗ | ✗ | Function-level, public static tasks |
| EvalPlus | Hardened function synthesis | ✓ | ✗ | ✗ | Still function-level |
| LiveCodeBench | Competitive programming | ✓ | ✗ | ✗ | Contest scope, not SE repositories |
| CrossCodeEval | Cross-file completion | ✗ | ✓ | ✗ | Completion, not task resolution |
| RepoBench | Repository completion | ✗ | ✓ | ✗ | Completion, not task resolution |
| BigCodeBench | API-rich generation | ✓ | ✗ | ✗ | Single-file scope |
| SWE-bench Verified | Issue resolution (Python) | ✓ | ✓ | ✗ | Exposure & test defects; OpenAI stopped reporting (Feb 2026) |
| SWE-bench Pro | Harder polyglot issue resolution | ✓ | ✓ | ✗ | Different harder distribution; scaffold-sensitive |
| SWE-bench Multilingual | Issue resolution (9 languages) | ✓ | ✓ | ✗ | Smaller per-language samples |
| SWE-bench Multimodal | Visual JS/UI issue resolution | ✓ | ✓ | ✗ | Visual JavaScript task distribution |
| SWE-rebench | Fresh automated issues | ✓ | ✓ | ✗ | Automated construction requires validation |
| Terminal-Bench 2.0 | Terminal / DevOps (89 tasks) | ✓ | ~ | ✗ | Narrow to operations tasks |
| BaxBench | Secure backend code (392 tasks) | ✓ | ~ | ✗ | Backend-only |
| Aider Polyglot | Multi-language code editing | ✓ | ~ | ✗ | Edit-operation focus |

> **Critical Takeaways:**
> 1. **0 / 14 benchmarks** capture human–agent communication, reviewability, or team workflow integration.
> 2. **The SWE-bench Verified → Pro Turning Point:** While published Verified scores reached **80.9%** (up from 74.9% over six months), OpenAI stopped reporting Verified on **23 February 2026** citing verifier defects and training-data exposure, recommending SWE-bench Pro. Importantly, a Verified–Pro score drop alone cannot diagnose "benchmark gaming" because the two benchmarks differ substantially in task difficulty, language mix, horizon, and scaffold setup.

---

## Governance Signals & Seven Future Directions

### Real-World Governance Signals
- **Open-Source Review Asymmetry ("AI Slopageddon"):** Low-cost AI-generated submissions can overwhelm human maintainers—highlighted by *curl* ending its bug-bounty program in January 2026 amid low-quality reports.
- **Autonomy & Accountability Boundaries:** A February 2026 incident involving *matplotlib* underscored the urgency of explicit action boundaries, authorization gates, and auditable provenance.
- **Compositional Tool & Plugin Security:** Broad file, terminal, credential, and network access creates supply-chain and confused-deputy risks demanding least-privilege sandboxing.

### Candidate Four-Layer Interoperability Stack *(Analytical Hypothesis)*
1. **Layer 1 — Tool Access:** Standardized tool discovery & invocation contracts (e.g., MCP).
2. **Layer 2 — Agent Collaboration:** Cross-agent delegation & coordination protocols (e.g., A2A).
3. **Layer 3 — Orchestration:** Task routing, shared state, and failure recovery frameworks.
4. **Layer 4 — Governance:** Identity, least-privilege policy, sandboxing, conformance, and audit trails.

### Seven Open Research Directions
1. **Long-Horizon Task Completion & Persistent State** without context pollution or compounding plan drift.
2. **Agent Interoperability & Protocol Standardization** with formal semantics and cross-vendor trust models.
3. **Compositional Agent Capabilities & Security** preventing unsafe permission combinations.
4. **Multimodal Specification & Interaction** spanning wireframes, architecture diagrams, screenshots, and code.
5. **Formal Verification of Agent Outputs** combining LLMs with theorem proving, model checking, and property-based testing.
6. **Human–Agent Collaboration & Cognitive Models** testing expertise × familiarity interactions and review costs.
7. **Legacy Code Modernization** evaluated on semantic equivalence, undocumented business rules, and incremental migration.

---

## Repository Structure & Reproducing the Audits

```text
.
├── README.md                        # English project page (this file)
├── README_zh.md                     # Chinese project page (简体中文版)
├── index.html                       # Optional GitHub Pages bilingual project website
├── LICENSE                          # CC BY 4.0 (content/data) & MIT (scripts)
├── assets/                          # Editorial banner and bilingual infographics
│   ├── cover_banner.png
│   ├── survey_overview_en.png
│   └── fig1..fig5_*.png
└── data/                            # Machine-readable ledgers & audit scripts from R2
    ├── discovery_counts.json        # Database discovery counts (arXiv, S2, DBLP)
    ├── evidence-corpus.csv          # Complete 154-source graded evidence ledger
    ├── claim-evidence.csv           # Claim-to-evidence traceability ledger
    ├── taxonomy-coding.csv          # 12-system five-dimensional coding table
    ├── requirements.txt
    └── scripts/                     # Deduplication, ledger build, and QA audit scripts
```

### Quick Inspection of the Evidence Corpus

```bash
python3 -c "
import csv
from collections import Counter
with open('data/evidence-corpus.csv', encoding='utf-8') as f:
    rows = list(csv.DictReader(f))
print('Total sources:', len(rows))
print('By tier:', dict(Counter(r['evidence_tier'] for r in rows)))
print('By type:', dict(Counter(r['source_type'] for r in rows)))
"
```

---

## Citation

If you find this survey, taxonomy, or open evidence ledger useful in your research or engineering practice, please cite:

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

**APA:**  
Wang, Y., Yang, C., Hou, S., Xu, X., Cui, B., Jiang, Y., & Yang, T. (2026). From Code Completion to Agentic Development: A Survey of AI Coding Agents, Ecosystems, and Evolving Software Engineering Practice. *Data Science and Engineering*. https://doi.org/10.1007/s41019-026-00371-9

---

## License & Contact

- **Paper & Survey Data:** Open Access under [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/).
- **Audit Scripts:** Licensed under the [MIT License](LICENSE).
- **Contact:** Yanshu Wang (`yanshuwang@pku.edu.cn`) · Corresponding Author: Tong Yang (`yangtong@pku.edu.cn`).
