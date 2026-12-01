---
trigger: model_decision
description: Interactive grilling and architectural Q&A protocol for requirements discovery, ADRs, and Beads plan creation.
---

# Grilling Session Protocol

Apply this rule during interactive `grilling` / architecture Q&A sessions (escalate deep codebase/architecture verification directly to `@deep-thinker` [`model: pro`] and fact-gathering to `@fast-worker` [`model: flash`], reusing each via `send_message` without manual root model switching).

## 1. Preparation
- Activate `/antislop` to prevent generic phrasing, templated fluff, and vague theoretical questions.
- Verify codebase facts (`read_file`, `graphify`, `gitnexus`, or `@fast-worker`) before asking each question.

## 2. Q&A Format
- **One Question at a Time:** Ask strictly 1 focused question per turn.
- **Concrete Options:** Provide 1–3 factual options and mark 1 as `(Recommended)`.

## 3. Deliverables
- Update affected project documentation (`CONTEXT-MAP.md`, `docs/context/<module>.md`, or ADR docs under `docs/`).
- Author the high-level architectural **Implementation Plan** (architecture, contracts, invariants, and milestones without code dumps).
- Create the Markdown **claim-order checklist** and delegate mechanical `bd create` CLI execution to `@fast-worker` with exact issue payloads.
