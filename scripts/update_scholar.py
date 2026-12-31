#!/usr/bin/env python3

import argparse
import json
import os
import sys
import tempfile
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path
from typing import Any


DEFAULT_AUTHOR_ID = "A667B6MAAAAJ"
DEFAULT_OUT = "src/data/scholar.json"
REQUEST_TIMEOUT_SECONDS = 30
MAX_ATTEMPTS = 3
MAX_PAGES = 20


class ScholarUpdateError(RuntimeError):
    pass


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Update static Google Scholar metrics from SerpApi."
    )
    parser.add_argument(
        "--mode",
        choices=("serpapi",),
        default="serpapi",
        help="Data source mode (currently only serpapi).",
    )
    parser.add_argument(
        "--author-id",
        default=DEFAULT_AUTHOR_ID,
        help="Google Scholar author ID.",
    )
    parser.add_argument(
        "--out",
        default=DEFAULT_OUT,
        help="Output JSON path.",
    )
    return parser.parse_args()


def request_json(api_key: str, author_id: str, start: int) -> dict[str, Any]:
    params = {
        "engine": "google_scholar_author",
        "author_id": author_id,
        "api_key": api_key,
        "num": 100,
        "start": start,
    }
    url = "https://serpapi.com/search.json?" + urllib.parse.urlencode(params)

    for attempt in range(1, MAX_ATTEMPTS + 1):
        request = urllib.request.Request(
            url,
            headers={
                "Accept": "application/json",
                "User-Agent": "owenmurphy-github-pages-scholar-sync/1.0",
            },
        )
        try:
            with urllib.request.urlopen(
                request, timeout=REQUEST_TIMEOUT_SECONDS
            ) as response:
                status = getattr(response, "status", 200)
                if status < 200 or status >= 300:
                    raise ScholarUpdateError(
                        f"SerpApi returned HTTP status {status}."
                    )
                payload = json.loads(response.read().decode("utf-8"))
        except urllib.error.HTTPError as error:
            if error.code in (429, 500, 502, 503, 504) and attempt < MAX_ATTEMPTS:
                time.sleep(2**attempt)
                continue
            raise ScholarUpdateError(
                f"SerpApi request failed with HTTP status {error.code}."
            ) from error
        except urllib.error.URLError as error:
            if attempt < MAX_ATTEMPTS:
                time.sleep(2**attempt)
                continue
            raise ScholarUpdateError(
                "SerpApi request failed because the network endpoint was unavailable."
            ) from error
        except json.JSONDecodeError as error:
            raise ScholarUpdateError(
                "SerpApi returned invalid JSON."
            ) from error

        if not isinstance(payload, dict):
            raise ScholarUpdateError("SerpApi returned an unexpected JSON shape.")
        if payload.get("error"):
            raise ScholarUpdateError("SerpApi returned an API error.")
        search_metadata = payload.get("search_metadata")
        if not isinstance(search_metadata, dict):
            raise ScholarUpdateError("SerpApi response omitted search metadata.")
        if str(search_metadata.get("status", "")).lower() != "success":
            raise ScholarUpdateError("SerpApi did not report a successful request.")
        return payload

    raise ScholarUpdateError("SerpApi request exceeded the retry limit.")


def first_non_negative_int(value: Any) -> int | None:
    if isinstance(value, bool):
        return None
    if isinstance(value, int):
        return value if value >= 0 else None
    if isinstance(value, float):
        return int(value) if value >= 0 and value.is_integer() else None
    if isinstance(value, str):
        try:
            parsed = int(value.replace(",", "").strip())
        except ValueError:
            return None
        return parsed if parsed >= 0 else None
    return None


def extract_metrics(payload: dict[str, Any]) -> tuple[int, int, int]:
    cited_by = payload.get("cited_by")
    if not isinstance(cited_by, dict):
        raise ScholarUpdateError("SerpApi response omitted cited_by metrics.")

    total = first_non_negative_int(cited_by.get("total"))
    if total is None:
        total = first_non_negative_int(cited_by.get("citations"))
    table = cited_by.get("table")
    h_index: int | None = None
    i10_index: int | None = None
    if isinstance(table, list):
        for row in table:
            if not isinstance(row, dict):
                continue
            if total is None:
                citations = row.get("citations")
                if isinstance(citations, dict):
                    total = first_non_negative_int(
                        citations.get("all") or citations.get("since")
                    )
                else:
                    total = first_non_negative_int(row.get("citations"))
            if h_index is None:
                h_value = row.get("h_index")
                if isinstance(h_value, dict):
                    h_index = first_non_negative_int(
                        h_value.get("all") or h_value.get("since")
                    )
                else:
                    h_index = first_non_negative_int(
                        row.get("h_index_all") or h_value
                    )
            if i10_index is None:
                i10_value = row.get("i10_index")
                if isinstance(i10_value, dict):
                    i10_index = first_non_negative_int(
                        i10_value.get("all") or i10_value.get("since")
                    )
                else:
                    i10_index = first_non_negative_int(
                        row.get("i10_index_all") or i10_value
                    )
    if h_index is None:
        h_value = cited_by.get("h_index")
        h_index = (
            first_non_negative_int(h_value.get("all") or h_value.get("since"))
            if isinstance(h_value, dict)
            else first_non_negative_int(h_value)
        )
    if i10_index is None:
        i10_value = cited_by.get("i10_index")
        i10_index = (
            first_non_negative_int(i10_value.get("all") or i10_value.get("since"))
            if isinstance(i10_value, dict)
            else first_non_negative_int(i10_value)
        )

    if total is None:
        raise ScholarUpdateError("SerpApi response omitted valid total citations.")
    if h_index is None or i10_index is None:
        raise ScholarUpdateError("SerpApi response omitted valid h-index or i10-index.")
    return total, h_index, i10_index


def extract_papers(pages: list[dict[str, Any]]) -> dict[str, int]:
    papers: dict[str, int] = {}
    for payload in pages:
        articles = payload.get("articles")
        if not isinstance(articles, list):
            continue
        for article in articles:
            if not isinstance(article, dict):
                continue
            title = article.get("title")
            cited_by = article.get("cited_by")
            citations = (
                first_non_negative_int(cited_by.get("value"))
                if isinstance(cited_by, dict)
                else None
            )
            if isinstance(title, str) and title.strip() and citations is not None:
                papers[title.strip()] = citations
    return dict(sorted(papers.items(), key=lambda item: item[0].lower()))


def fetch_scholar(api_key: str, author_id: str) -> tuple[int, int, int, dict[str, int]]:
    pages: list[dict[str, Any]] = []
    start = 0

    for _ in range(MAX_PAGES):
        payload = request_json(api_key, author_id, start)
        pages.append(payload)
        if start == 0:
            initial_metrics = extract_metrics(payload)

        articles = payload.get("articles")
        pagination = payload.get("pagination")
        has_next = False
        if isinstance(pagination, dict):
            next_page = pagination.get("next")
            has_next = isinstance(next_page, str) and bool(next_page)
        elif isinstance(articles, list) and len(articles) == 100:
            has_next = True

        if not has_next:
            break
        start += 100
    else:
        raise ScholarUpdateError("SerpApi pagination exceeded the safety limit.")

    return (*initial_metrics, extract_papers(pages))


def load_existing(path: Path) -> dict[str, Any]:
    if not path.exists():
        return {}
    try:
        with path.open("r", encoding="utf-8") as handle:
            value = json.load(handle)
    except json.JSONDecodeError as error:
        raise ScholarUpdateError(
            f"Existing output is not valid JSON: {path}"
        ) from error
    return value if isinstance(value, dict) else {}


def normalized_int(data: dict[str, Any], key: str) -> int:
    value = first_non_negative_int(data.get(key))
    return value if value is not None else 0


def normalized_papers(data: dict[str, Any]) -> dict[str, int]:
    raw = data.get("papers")
    if not isinstance(raw, dict):
        return {}
    result: dict[str, int] = {}
    for title, citations in raw.items():
        if not isinstance(title, str):
            continue
        value = first_non_negative_int(citations)
        if value is not None:
            result[title] = value
    return result


def atomic_write_json(path: Path, data: dict[str, Any]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    temporary_path: str | None = None
    try:
        with tempfile.NamedTemporaryFile(
            mode="w",
            encoding="utf-8",
            dir=path.parent,
            prefix=f".{path.name}.",
            suffix=".tmp",
            delete=False,
        ) as handle:
            temporary_path = handle.name
            json.dump(data, handle, ensure_ascii=False, indent=2)
            handle.write("\n")
            handle.flush()
            os.fsync(handle.fileno())
        os.replace(temporary_path, path)
        temporary_path = None
    finally:
        if temporary_path:
            try:
                os.unlink(temporary_path)
            except FileNotFoundError:
                pass


def main() -> int:
    args = parse_args()
    api_key = os.environ.get("SERPAPI_KEY", "").strip()
    if not api_key:
        print("SERPAPI_KEY is not set.", file=sys.stderr)
        return 2

    out_path = Path(args.out)
    try:
        total, h_index, i10_index, papers = fetch_scholar(
            api_key, args.author_id
        )
        existing = load_existing(out_path)

        substantive_changed = (
            normalized_int(existing, "totalCitations") != total
            or normalized_int(existing, "hIndex") != h_index
            or normalized_int(existing, "i10Index") != i10_index
            or normalized_papers(existing) != papers
        )

        if not substantive_changed:
            print("No substantive Scholar data changes; output unchanged.")
            return 0

        updated = {
            "source": "serpapi",
            "authorId": args.author_id,
            "updatedAt": time.strftime(
                "%Y-%m-%dT%H:%M:%SZ", time.gmtime()
            ),
            "totalCitations": total,
            "hIndex": h_index,
            "i10Index": i10_index,
            "papers": papers,
        }
        atomic_write_json(out_path, updated)
        print("Scholar data changed; wrote updated metrics atomically.")
        return 0
    except ScholarUpdateError as error:
        print(f"Scholar update failed: {error}", file=sys.stderr)
        return 1
    except OSError as error:
        print(f"Scholar update failed: unable to access output file: {error}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
