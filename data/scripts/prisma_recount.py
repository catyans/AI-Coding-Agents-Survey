#!/usr/bin/env python3
"""Re-run the survey's discovery audit with an auditable date policy.

This is not a PRISMA screen.  It records API discovery results whose source
publication date is no later than 2026-02-28.  arXiv and Semantic Scholar
support an exact date boundary.  DBLP exposes only a year in its search API;
therefore a 2026 DBLP record is eligible only when Crossref metadata for its
DOI independently establishes a publication date on or before the cutoff.
Unresolved 2026 DBLP records are counted and excluded conservatively.

Outputs:
  discovery_counts.json      query/count metadata and execution timestamp
  discovery_records.json.gz  minimal record snapshot used for deduplication
"""
from __future__ import annotations

import argparse
import datetime as dt
import gzip
import json
import re
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CUTOFF = dt.date(2026, 2, 28)
CACHE_PREFIX = ROOT / ".discovery_cache"
ARXIV_SLICES = [
    ("202101010000", "202112312359"), ("202201010000", "202212312359"),
    ("202301010000", "202312312359"), ("202401010000", "202406302359"),
    ("202407010000", "202412312359"), ("202501010000", "202506302359"),
    ("202507010000", "202512312359"), ("202601010000", "202602282359"),
]
S2_WINDOW = "2021-01-01:2026-02-28"
USER_AGENT = {
    "User-Agent": "dsej-ai-coding-survey/2.0 (reproducibility audit)"
}

CAP_TERMS = ['"coding agent"', '"code agent"', '"agentic"', '"autonomous"']
DOMAIN_TERMS = ['"software engineering"', '"code generation"', '"program repair"', '"LLM"']
TARGETED = ["SWE-bench", "SWE-agent", "Devin", "OpenHands", "Agentless",
            "Aider", "MetaGPT", "ChatDev", "AutoCodeRover", "Cursor"]
CROSS = [
    ('"retrieval-augmented"', "code"), ('"repository-level"', "code"),
    ('"multi-agent"', "code"), ('"long-context"', "code"),
]
CROSS_OR = ['"Model Context Protocol"', '"agent-to-agent"']


def log(*items: object) -> None:
    print(*items, file=sys.stderr, flush=True)


def fetch(url: str, timeout: int = 60, retries: int = 6) -> str:
    for attempt in range(retries):
        try:
            req = urllib.request.Request(url, headers=USER_AGENT)
            with urllib.request.urlopen(req, timeout=timeout) as response:
                return response.read().decode("utf-8")
        except Exception as exc:  # network failures are retried and logged
            delay = 4 * (attempt + 1)
            log(f"retry {attempt + 1}/{retries} in {delay}s: {type(exc).__name__}: {str(exc)[:100]}")
            time.sleep(delay)
    raise RuntimeError(f"request failed after {retries} attempts: {url[:160]}")


def normalized_title(value: str | None) -> str:
    return re.sub(r"[^a-z0-9]+", "", (value or "").lower())


def record_key(arxiv_id: str | None, doi: str | None, title: str) -> str:
    if arxiv_id:
        return "arxiv:" + arxiv_id.lower().split("v")[0]
    if doi:
        return "doi:" + doi.lower()
    return "title:" + normalized_title(title)


def add_record(store: dict[str, dict], source: str, title: str,
               arxiv_id: str | None = None, doi: str | None = None,
               publication_date: str | None = None, date_source: str | None = None) -> None:
    key = record_key(arxiv_id, doi, title)
    item = store.setdefault(key, {
        "title": re.sub(r"\s+", " ", title).strip(),
        "normalized_title": normalized_title(title),
        "arxiv_id": arxiv_id,
        "doi": doi,
        "sources": [],
        "publication_date": publication_date,
        "date_source": date_source,
    })
    if source not in item["sources"]:
        item["sources"].append(source)


def arxiv_field_or(terms: list[str], fields: tuple[str, ...] = ("ti", "abs")) -> str:
    return "(" + " OR ".join(f"{field}:{term}" for term in terms for field in fields) + ")"


def arxiv_fetch(query: str, tag: str, store: dict[str, dict]) -> int:
    total = 0
    for start_date, end_date in ARXIV_SLICES:
        dated_query = query + f" AND submittedDate:[{start_date} TO {end_date}]"
        base = "http://export.arxiv.org/api/query?search_query=" + urllib.parse.quote(dated_query)
        first = fetch(base + "&start=0&max_results=1")
        match = re.search(r"totalResults[^>]*>(\d+)", first)
        expected = int(match.group(1)) if match else 0
        total += expected
        offset = 0
        while offset < expected:
            page = fetch(base + f"&start={offset}&max_results=500")
            entries = re.findall(r"<entry>(.*?)</entry>", page, re.S)
            if not entries:
                raise RuntimeError(f"arXiv returned an empty page for {tag} at {offset}/{expected}")
            for entry in entries:
                id_match = re.search(r"<id>https?://arxiv.org/abs/([^<]+)</id>", entry)
                title_match = re.search(r"<title>(.*?)</title>", entry, re.S)
                date_match = re.search(r"<published>(\d{4}-\d{2}-\d{2})", entry)
                if title_match:
                    add_record(store, "arXiv", title_match.group(1),
                               arxiv_id=id_match.group(1) if id_match else None,
                               publication_date=date_match.group(1) if date_match else None,
                               date_source="arXiv submitted date")
            offset += len(entries)
            time.sleep(3.1)
        log(f"[arXiv] {tag} {start_date[:6]}: {expected}")
    return total


def run_arxiv(include_supplementary: bool = False) -> tuple[dict[str, int], dict[str, dict]]:
    store: dict[str, dict] = {}
    counts: dict[str, int] = {}
    primary = arxiv_field_or(CAP_TERMS) + " AND " + arxiv_field_or(DOMAIN_TERMS)
    counts["primary_boolean"] = arxiv_fetch(primary, "primary", store)
    if include_supplementary:
        for term in TARGETED:
            counts[f"targeted:{term}"] = arxiv_fetch(f'(ti:"{term}" OR abs:"{term}")', term, store)
        for left, right in CROSS:
            query = f"(ti:{left} OR abs:{left}) AND (ti:{right} OR abs:{right})"
            counts[f"cross:{left}+{right}"] = arxiv_fetch(query, left, store)
        protocol_query = "(" + " OR ".join(f"ti:{term} OR abs:{term}" for term in CROSS_OR) + ")"
        counts["cross:MCP/A2A"] = arxiv_fetch(protocol_query, "mcp-a2a", store)
    return counts, store


def extract_doi(info: dict) -> str | None:
    value = info.get("doi")
    if isinstance(value, str) and value.strip():
        return value.strip().removeprefix("https://doi.org/")
    links = info.get("ee") or []
    if isinstance(links, str):
        links = [links]
    for link in links:
        match = re.search(r"doi\.org/(10\.[^\s]+)", str(link))
        if match:
            return match.group(1)
    return None


def crossref_date(doi: str, cache: dict[str, str | None]) -> str | None:
    if doi in cache:
        return cache[doi]
    url = "https://api.crossref.org/works/" + urllib.parse.quote(doi, safe="")
    try:
        message = json.loads(fetch(url, timeout=30, retries=3))["message"]
        candidates: list[dt.date] = []
        for field in ("published-online", "published-print", "issued"):
            value = message.get(field) or {}
            parts = (value.get("date-parts") or [[]])[0]
            if parts:
                year = int(parts[0])
                if len(parts) == 1:
                    candidates.append(dt.date(year, 12, 31))
                elif len(parts) == 2:
                    month = int(parts[1])
                    next_month = dt.date(year + (month == 12), 1 if month == 12 else month + 1, 1)
                    candidates.append(next_month - dt.timedelta(days=1))
                else:
                    candidates.append(dt.date(year, int(parts[1]), int(parts[2])))
        if not candidates:
            created = (message.get("created") or {}).get("date-time")
            if created:
                candidates.append(dt.date.fromisoformat(created[:10]))
        result = min(candidates).isoformat() if candidates else None
    except Exception as exc:
        log(f"[Crossref] unresolved {doi}: {type(exc).__name__}")
        result = None
    cache[doi] = result
    time.sleep(0.15)
    return result


def arxiv_doi_date(doi: str | None) -> str | None:
    """Infer a conservative month-end date from a modern arXiv DOI identifier."""
    match = re.match(r"10\.48550/arxiv\.(\d{2})(\d{2})\.", (doi or "").lower())
    if not match:
        return None
    year, month = 2000 + int(match.group(1)), int(match.group(2))
    if not 1 <= month <= 12:
        return None
    next_month = dt.date(year + (month == 12), 1 if month == 12 else month + 1, 1)
    return (next_month - dt.timedelta(days=1)).isoformat()


def dblp_fetch(query: str, tag: str, store: dict[str, dict],
               crossref_cache: dict[str, str | None], stats: dict[str, int]) -> int:
    offset = 0
    retained_hits = 0
    while True:
        url = ("https://dblp.org/search/publ/api?format=json&h=300&f=" + str(offset)
               + "&q=" + urllib.parse.quote(query))
        payload = json.loads(fetch(url))
        hits = payload["result"]["hits"]
        total = int(hits["@total"])
        rows = hits.get("hit", []) or []
        for row in rows:
            info = row.get("info", {})
            try:
                year = int(info.get("year") or 0)
            except (TypeError, ValueError):
                year = 0
            if not 2021 <= year <= 2026:
                continue
            title = re.sub(r"<[^>]+>", "", str(info.get("title") or ""))
            doi = extract_doi(info)
            if year <= 2025:
                eligible = True
                publication_date = str(year)
                date_source = "DBLP publication year"
            else:
                stats["dblp_2026_examined"] += 1
                publication_date = arxiv_doi_date(doi)
                if publication_date is None and doi:
                    publication_date = crossref_date(doi, crossref_cache)
                eligible = bool(publication_date and dt.date.fromisoformat(publication_date) <= CUTOFF)
                date_source = ("arXiv DOI identifier month" if arxiv_doi_date(doi)
                               else ("Crossref DOI date" if publication_date else "unresolved"))
                if eligible:
                    stats["dblp_2026_verified_pre_cutoff"] += 1
                else:
                    stats["dblp_2026_date_indeterminate_or_post_cutoff_excluded"] += 1
            if eligible and title:
                add_record(store, "DBLP", title, doi=doi,
                           publication_date=publication_date, date_source=date_source)
                retained_hits += 1
        offset += len(rows)
        if offset >= total or not rows:
            break
        time.sleep(2.0)
    log(f"[DBLP] {tag}: retained hits={retained_hits}, raw={total}")
    return retained_hits


def run_dblp(include_supplementary: bool = False) -> tuple[dict[str, int], dict[str, dict], dict[str, int], dict[str, str | None]]:
    store: dict[str, dict] = {}
    counts: dict[str, int] = {}
    stats = {
        "dblp_2026_examined": 0,
        "dblp_2026_verified_pre_cutoff": 0,
        "dblp_2026_date_indeterminate_or_post_cutoff_excluded": 0,
    }
    cache: dict[str, str | None] = {}
    pairs = [
        ("coding agent", "llm"), ("code agent", "llm"),
        ("agentic", "software engineering"), ("agentic", "code"),
        ("autonomous", "code generation"), ("autonomous", "software engineering"),
        ("llm", "code generation"), ("llm", "program repair"),
    ]
    counts["primary_decomposed"] = sum(
        dblp_fetch(f"{left} {right}", f"{left}+{right}", store, cache, stats)
        for left, right in pairs
    )
    if include_supplementary:
        for term in TARGETED:
            counts[f"targeted:{term}"] = dblp_fetch(term, term, store, cache, stats)
        cross_queries = [
            ("retrieval-augmented code", "rag"), ("repository-level code", "repository"),
            ("multi-agent code", "multi-agent"), ("long-context code", "long-context"),
            ("model context protocol", "mcp"),
        ]
        counts["cross_total"] = sum(
            dblp_fetch(query, tag, store, cache, stats) for query, tag in cross_queries
        )
    return counts, store, stats, cache


def s2_fetch(query: str, tag: str, store: dict[str, dict]) -> int:
    base = ("https://api.semanticscholar.org/graph/v1/paper/search/bulk?query="
            + urllib.parse.quote(query)
            + "&publicationDateOrYear=" + S2_WINDOW
            + "&fields=title,externalIds,publicationDate,year")
    token: str | None = None
    total = 0
    while True:
        payload = json.loads(fetch(base + (("&token=" + token) if token else "")))
        total = int(payload.get("total") or total)
        for paper in payload.get("data", []) or []:
            external = paper.get("externalIds") or {}
            add_record(store, "Semantic Scholar", paper.get("title") or "",
                       arxiv_id=external.get("ArXiv"), doi=external.get("DOI"),
                       publication_date=paper.get("publicationDate") or str(paper.get("year") or ""),
                       date_source="Semantic Scholar publicationDateOrYear filter")
        token = payload.get("token")
        if not token:
            break
        time.sleep(1.2)
    log(f"[Semantic Scholar] {tag}: total={total}")
    return total


def run_s2(include_supplementary: bool = False) -> tuple[dict[str, int], dict[str, dict]]:
    store: dict[str, dict] = {}
    counts: dict[str, int] = {}
    cap = "(" + " | ".join(CAP_TERMS) + ")"
    domain = "(" + " | ".join(DOMAIN_TERMS) + ")"
    counts["primary_boolean"] = s2_fetch(cap + " + " + domain, "primary", store)
    if include_supplementary:
        for term in TARGETED:
            counts[f"targeted:{term}"] = s2_fetch(f'"{term}"', term, store)
        for left, right in CROSS:
            counts[f"cross:{left}+{right}"] = s2_fetch(f"{left} + {right}", left, store)
        counts["cross:MCP/A2A"] = s2_fetch("(" + " | ".join(CROSS_OR) + ")", "mcp-a2a", store)
    return counts, store


def merged_records(stores: dict[str, dict[str, dict]]) -> dict[str, dict]:
    merged: dict[str, dict] = {}
    title_to_key: dict[str, str] = {}
    for source_store in stores.values():
        for key, item in source_store.items():
            title_key = item.get("normalized_title") or key
            canonical = title_to_key.get(title_key)
            if canonical is None:
                canonical = key
                title_to_key[title_key] = canonical
                merged[canonical] = item
            else:
                for source in item.get("sources", []):
                    if source not in merged[canonical]["sources"]:
                        merged[canonical]["sources"].append(source)
    return merged


def cache_file(name: str) -> Path:
    return ROOT / f"{CACHE_PREFIX.name}_{name}.json"


def save_cache(name: str, payload: dict) -> None:
    cache_file(name).write_text(json.dumps(payload, ensure_ascii=False), encoding="utf-8")


def load_cache(name: str) -> dict:
    path = cache_file(name)
    if not path.exists():
        raise RuntimeError(f"--skip-{name} requested but cache is missing: {path.name}")
    return json.loads(path.read_text(encoding="utf-8"))


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--skip-arxiv", action="store_true")
    parser.add_argument("--skip-dblp", action="store_true")
    parser.add_argument("--skip-s2", action="store_true")
    parser.add_argument("--include-supplementary-queries", action="store_true",
                        help="also count targeted/cross-cutting discovery queries; the formal audit defaults to the primary query")
    args = parser.parse_args()

    started = dt.datetime.now(dt.timezone.utc)
    stores: dict[str, dict[str, dict]] = {}
    report: dict[str, object] = {
        "schema_version": 2,
        "executed_at_utc": started.isoformat(),
        "eligibility_cutoff": CUTOFF.isoformat(),
        "review_design": "discovery audit for a structured scoping survey; not a PRISMA screen",
        "date_policy": {
            "arXiv": "submitted date through 2026-02-28",
            "Semantic Scholar": "publicationDateOrYear through 2026-02-28",
            "DBLP": "2021-2025 by DBLP year; 2026 only with Crossref DOI date through 2026-02-28",
        },
        "index_drift_warning": "Re-execution may change counts as database indexes and metadata change; the submitted snapshot is authoritative for this revision.",
        "counted_query_scope": "primary Boolean query only" if not args.include_supplementary_queries else "primary plus targeted/cross-cutting queries",
    }

    if not args.skip_arxiv:
        query_counts, stores["arxiv"] = run_arxiv(args.include_supplementary_queries)
        report["arxiv"] = {"per_query": query_counts, "unique_records": len(stores["arxiv"])}
        save_cache("arxiv", {"report": report["arxiv"], "store": stores["arxiv"]})
    else:
        cached = load_cache("arxiv")
        report["arxiv"], stores["arxiv"] = cached["report"], cached["store"]
    if not args.skip_dblp:
        query_counts, stores["dblp"], db_stats, crossref_cache = run_dblp(args.include_supplementary_queries)
        report["dblp"] = {"per_query": query_counts, "unique_records": len(stores["dblp"]), **db_stats}
        report["crossref_cache_entries"] = len(crossref_cache)
        save_cache("dblp", {"report": report["dblp"], "store": stores["dblp"],
                            "crossref_cache_entries": len(crossref_cache)})
    else:
        cached = load_cache("dblp")
        report["dblp"], stores["dblp"] = cached["report"], cached["store"]
        report["crossref_cache_entries"] = cached.get("crossref_cache_entries", 0)
    if not args.skip_s2:
        query_counts, stores["semantic_scholar"] = run_s2(args.include_supplementary_queries)
        report["semantic_scholar"] = {
            "per_query": query_counts, "unique_records": len(stores["semantic_scholar"])
        }
        save_cache("s2", {"report": report["semantic_scholar"],
                          "store": stores["semantic_scholar"]})
    else:
        cached = load_cache("s2")
        report["semantic_scholar"], stores["semantic_scholar"] = cached["report"], cached["store"]

    merged = merged_records(stores)
    report["within_database_unique_total"] = sum(len(store) for store in stores.values())
    report["cross_database_unique"] = len(merged)
    report["elapsed_seconds"] = round((dt.datetime.now(dt.timezone.utc) - started).total_seconds(), 1)

    (ROOT / "discovery_counts.json").write_text(json.dumps(report, indent=2, ensure_ascii=False) + "\n")
    with gzip.open(ROOT / "discovery_records.json.gz", "wt", encoding="utf-8") as handle:
        json.dump({"by_database": stores, "cross_database": merged}, handle, ensure_ascii=False)
    log("DONE", json.dumps({
        "within_database_unique_total": report["within_database_unique_total"],
        "cross_database_unique": report["cross_database_unique"],
        "elapsed_seconds": report["elapsed_seconds"],
    }))


if __name__ == "__main__":
    main()
