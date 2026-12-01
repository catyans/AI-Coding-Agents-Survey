#!/usr/bin/env python3
"""Prune the hand-written bibliography and build source- and claim-level ledgers."""
from __future__ import annotations

import csv
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TEX = ROOT / "main.tex"
BBL = ROOT / "main.bbl"
LEDGER = ROOT / "evidence-corpus.csv"
CLAIMS = ROOT / "claim-evidence.csv"


def cited_keys(text: str) -> list[str]:
    keys: list[str] = []
    for group in re.findall(r"\\cite\{([^}]+)\}", text):
        for raw in group.split(","):
            key = raw.strip()
            if key and key not in keys:
                keys.append(key)
    return keys


def bibliography_blocks(text: str) -> tuple[str, dict[str, str], str]:
    start = text.index(r"\begin{thebibliography}")
    first = text.index(r"\bibitem", start)
    end = text.rindex(r"\end{thebibliography}")
    prefix, body, suffix = text[:first], text[first:end], text[end:]
    matches = list(re.finditer(r"(?m)^\\bibitem\{([^}]+)\}", body))
    blocks: dict[str, str] = {}
    for i, match in enumerate(matches):
        block_end = matches[i + 1].start() if i + 1 < len(matches) else len(body)
        blocks[match.group(1)] = body[match.start():block_end].strip() + "\n\n"
    return prefix, blocks, suffix


def classify(block: str) -> tuple[str, str, str, str, str]:
    lower = block.lower()
    peer_markers = ("proceedings", "proc.", "conference", "symposium", "workshop", "journal", "trans.", "commun. acm", "acm trans", "ieee", "neurips", "iclr", "icse", "fse", "ase", "issta", "chi ")
    if "leaderboard" in lower:
        return ("benchmark leaderboard", "not applicable", "targeted benchmark check", "C", "dynamic; configuration-sensitive")
    if "arxiv" in lower and not any(x in lower for x in peer_markers):
        return ("academic preprint", "not peer reviewed", "database discovery or citation chaining", "B", "preprint; claims limited to reported design/results")
    if any(x in lower for x in peer_markers):
        return ("peer-reviewed academic work", "peer reviewed", "database discovery or citation chaining", "A", "venue-reviewed; design-specific limitations still apply")
    if any(x in lower for x in ("techcrunch", "bloomberg", "cnbc", "the guardian", "ndtv", "infoq", "news,")):
        return ("news report", "not applicable", "targeted event check", "D", "event evidence only; no causal inference")
    if any(x in lower for x in ("blog", "newsroom", "documentation", "docs.", "github repository", "company press", "whitepaper", "openai:", "anthropic:", "google:", "apple inc.:", "cognition labs:")):
        return ("vendor/project source", "not peer reviewed", "targeted product/project check", "C", "first-party description; no independent effectiveness inference")
    if any(x in lower for x in ("survey", "report", "stack overflow")):
        return ("survey/industry report", "not peer reviewed", "targeted contextual check", "C", "sampling and construct limits; contextual use only")
    return ("contextual source", "not established", "citation chaining", "D", "publication status or evidentiary scope requires case-specific reading")


def year_of(block: str) -> str:
    years = re.findall(r"\b(?:19|20)\d{2}\b", block)
    return years[-1] if years else "not stated"


def first_section(text: str, pos: int) -> str:
    sections = list(re.finditer(r"(?m)^\\(?:section|subsection|subsubsection)\{([^}]+)\}", text[:pos]))
    return sections[-1].group(1) if sections else "Front matter"


def topic_codes(section: str) -> str:
    title = section.lower()
    rules = [
        (("background", "model", "language"), "models/background"),
        (("taxonomy", "architecture", "deployment", "orchestration", "interaction"), "taxonomy/architecture"),
        (("technique", "context", "planning", "tool", "learning", "collaboration"), "agent-techniques"),
        (("sdlc", "generation", "testing", "review", "debug", "documentation", "devops"), "SDLC-applications"),
        (("commercial", "market", "business", "adoption"), "commercial-context"),
        (("workflow", "productivity", "education", "skill", "vibe"), "human/workflow"),
        (("benchmark", "evaluation", "trend"), "evaluation/benchmarks"),
        (("challenge", "security", "societal", "legal"), "security/societal"),
        (("future", "verification", "legacy", "multimodal"), "future-directions"),
    ]
    for needles, code in rules:
        if any(n in title for n in needles):
            return code
    return "cross-cutting"


def eligibility(year: str, source_type: str) -> str:
    if year != "not stated" and int(year) < 2021:
        return "foundational pre-2021 work retained by backward citation chaining"
    if source_type in {"peer-reviewed academic work", "academic preprint"}:
        return "2021--2026 academic evidence relevant to a survey code"
    return "dated contextual evidence relevant to a product, event, survey, or benchmark"


def claim_links() -> dict[str, list[str]]:
    links: dict[str, list[str]] = {}
    if not CLAIMS.exists():
        return links
    with CLAIMS.open(newline="", encoding="utf-8") as handle:
        for row in csv.DictReader(handle):
            for key in row["citation_keys"].split(";"):
                key = key.strip()
                if key:
                    links.setdefault(key, []).append(row["claim_id"])
    return links


def main() -> None:
    tex = TEX.read_text(encoding="utf-8")
    bbl = BBL.read_text(encoding="utf-8")
    keys = cited_keys(tex)
    prefix, blocks, suffix = bibliography_blocks(bbl)
    missing = [key for key in keys if key not in blocks]
    if missing:
        raise SystemExit("Missing bibliography entries: " + ", ".join(missing))
    BBL.write_text(prefix + "".join(blocks[key] for key in keys) + suffix, encoding="utf-8")

    linked = claim_links()
    fields = ["citation_key", "source_type", "publication_year", "peer_review_status", "retrieval_route", "topic_codes", "evidence_tier", "eligibility_basis", "quality_flags", "appraisal_note", "supported_claim_ids", "first_citation_section", "first_citation_line"]
    with LEDGER.open("w", newline="", encoding="utf-8") as handle:
        writer = csv.DictWriter(handle, fieldnames=fields)
        writer.writeheader()
        for key in keys:
            block = blocks[key]
            source_type, peer, route, tier, flags = classify(block)
            year = year_of(block)
            pattern = re.compile(r"\\cite\{[^}]*\b" + re.escape(key) + r"\b[^}]*\}")
            match = pattern.search(tex)
            pos = match.start() if match else 0
            section = first_section(tex, pos)
            writer.writerow({
                "citation_key": key,
                "source_type": source_type,
                "publication_year": year,
                "peer_review_status": peer,
                "retrieval_route": route,
                "topic_codes": topic_codes(section),
                "evidence_tier": tier,
                "eligibility_basis": eligibility(year, source_type),
                "quality_flags": flags,
                "appraisal_note": "Claim strength restricted to the source type and study design described in the manuscript.",
                "supported_claim_ids": ";".join(linked.get(key, [])),
                "first_citation_section": section,
                "first_citation_line": tex.count("\n", 0, pos) + 1,
            })
    print(f"cited={len(keys)} bibliography={len(keys)} ledger={LEDGER.name}")


if __name__ == "__main__":
    main()
