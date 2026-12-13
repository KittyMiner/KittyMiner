# 2027 qualification plan (draft)

Baseline main: `8103b82e72efe49e1925836ed536efad66a0d724`. The seven-day period ending 2026-12-13 20:55 UTC contains zero observed commits across 14 existing branches and zero merged PRs. Seven successful retrospective runs do not prove delivery. Latest prior merge: [PR #4](https://github.com/KittyMiner/KittyMiner/pull/4). [PR #1](https://github.com/KittyMiner/KittyMiner/pull/1) and [PR #3](https://github.com/KittyMiner/KittyMiner/pull/3) remain draft/HOLD. Issues are disabled. All 22 horizon card owners are unassigned. The repository is public; do not add restricted source material, secrets, personal data, or internal evidence to it.

## 2027 projection (conditional)

- Q1: assign owners, reconcile existing branches, inventory missing artifacts, establish reproducible evidence and renew the existing 30/50/90-day cadence. Proposed horizon epoch: January 1, 2027; targets January 31, February 20, April 1. Do not overwrite historical 2026 cards.
- Q2: integrate only independently reviewed capabilities in controlled test environments; prioritize recovery, evidence quality and interoperability.
- Q3: run authorized non-production pilots with measured baselines and rollback drills; no automatic actuation or expansion.
- Q4: evaluate verified reliability, risk, value, and lifecycle costs; explicit human decision to continue, defer, prune or propose release.

## Workflow contract

Twelve distinct manual-dispatch workflows cover 31 projects/cards through a shared read-only script. H1/H2/H3 each use an explicit matrix with one job per existing card. Other workstreams each have a dedicated job. No schedule, automatic issue creation, secrets, relay, deployment, or branch mutation. Manual dispatch normally requires the workflow file on the default branch; this draft does not activate any of them. Each project has its own next action, evidence criterion, date and source-path prerequisites in projects.json. Missing owners, paths or review receipts fail closed. A green structural result means only READY_FOR_INDEPENDENT_REVIEW, never validated, approved or deployed. Existing workflows are unchanged.

A future evidence receipt (public-safe metadata only) at ops/2027/evidence/<project-id>.json must contain project_id, source_commit, artifact_sha256, reviewer, evidence_summary, review_date. Store classified evidence elsewhere under authorized controls. The scanner checks syntax and owner/reviewer separation only, not identity or artifact integrity. Independently verify the actual evidence and policy gates before any promotion. Do not fabricate receipts. All owners are deliberately null pending assignment.

## Acceptance metrics (proposed)

100% project ownership and evidence disposition; 100% recorded branch disposition; zero unauthorized production changes; no unresolved critical security findings before controlled pilot; 100% required recovery scenarios evidenced. Baselines and costs must be measured before forecasts or launch commitments.
