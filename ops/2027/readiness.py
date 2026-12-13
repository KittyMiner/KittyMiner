#!/usr/bin/env python3
"""Read-only readiness inventory. Never executes project code or grants authority."""
import argparse
import datetime as dt
import json
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
CONFIG = ROOT / "ops/2027/projects.json"

def check(project, root=ROOT):
    missing = [p for p in project["required_paths"] if not (root / p).is_file()]
    evidence_path = root / "ops/2027/evidence" / (project["id"] + ".json")
    errors = []
    if not project.get("owner"):
        errors.append("accountable human owner missing")
    if missing:
        errors.append("missing source paths: " + ", ".join(missing))
    if not evidence_path.is_file():
        errors.append("review evidence receipt missing")
    else:
        try:
            receipt = json.loads(evidence_path.read_text(encoding="utf-8"))
            if not isinstance(receipt, dict):
                raise ValueError("receipt must be object")
            for key in ("project_id", "source_commit", "artifact_sha256", "reviewer", "evidence_summary", "review_date"):
                if not isinstance(receipt.get(key), str) or not receipt[key].strip():
                    errors.append("missing or invalid receipt field: " + key)
            if receipt.get("project_id") != project["id"]:
                errors.append("receipt project ID mismatch")
            if not re.fullmatch(r"[0-9a-f]{64}", str(receipt.get("artifact_sha256", ""))):
                errors.append("invalid artifact digest syntax")
            if not re.fullmatch(r"[0-9a-f]{40}", str(receipt.get("source_commit", ""))):
                errors.append("invalid source commit syntax")
            if project.get("owner") and str(receipt.get("reviewer","")).casefold() == str(project["owner"]).casefold():
                errors.append("owner cannot self-review")
            try:
                date = dt.date.fromisoformat(receipt.get("review_date", ""))
                if date > dt.datetime.now(dt.timezone.utc).date():
                    errors.append("review date is in future")
            except (TypeError, ValueError):
                errors.append("invalid review date")
        except (OSError, ValueError, TypeError) as exc:
            errors.append("invalid receipt: " + str(exc))
    return {"project": project["id"], "status": "HOLD" if errors else "READY_FOR_INDEPENDENT_REVIEW", "errors": errors,
            "authority": "ANALYZE_AND_PREPARE_ONLY", "required_evidence": project["evidence"],
            "note": "Structural checks only. Receipt identity, digest contents, scientific claims, and authorization remain unverified."}

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--project", required=True)
    args = parser.parse_args()
    data = json.loads(CONFIG.read_text(encoding="utf-8"))
    ids = [p["id"] for p in data["projects"]]
    if len(ids) != len(set(ids)) or args.project not in ids:
        raise SystemExit("Invalid project register or unknown ID")
    result = check(next(p for p in data["projects"] if p["id"] == args.project))
    print(json.dumps(result, indent=2))
    return 1 if result["errors"] else 0

if __name__ == "__main__":
    raise SystemExit(main())
