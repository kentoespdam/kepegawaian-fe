---
trigger: model_decision
description: Coding session protocol for kepegawaian-fe covering Beads issue workflow, Claim Order checklist sync, Ponytail, GitNexus/Graphify, and Vitest verification.
---

# Coding Session Protocol

Apply this protocol during implementation tasks in `kepegawaian-fe`, alongside `GEMINI.md` and `docs/design/coding-rules.md`.

## Mandatory Pre-Coding & Shipping Gates
1. **Activate `/ponytail`:** Keep implementations minimal, native, and free of speculative abstractions.
2. **Beads Issue Tracking (`bd`):** Every coding task must track to a `bd` issue (`bd create` if none exists, then `bd update <id> --claim`).
3. **Architecture & Blast Radius Check:** Check `graphify-out/` (`graphify query` / `path` / `explain`) and `gitnexus_query` / `gitnexus_impact` before changing shared symbols or flows.
4. **Claim-Order Checklist Sync:** If the task comes from a Markdown claim-order checklist, update the checklist status before closing the issue (`bd close <id>`).
5. **Mandatory Unit Tests:** Add or update Vitest + Testing Library unit tests for every behavioral change and confirm `bun run test` passes.
6. **Native Git Finalization:** Run `bun run test`, `bunx biome check`, and `bun run build`, then commit and push with native `git` (`git add`, `git commit`, `git pull --rebase`, `git push`). Never use `bd dolt push`.
