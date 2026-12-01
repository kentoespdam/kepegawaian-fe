# Project Rules for Antigravity: Kepegawaian FE

**Kepegawaian FE** (`kepegawaian-fe`) is an HR management application built on **Next.js 16 / React 19 / TypeScript** for Perumdam Tirta Satria (PDAM Kabupaten Banyumas).
Primary references: [`DESIGN.md`](./DESIGN.md), [`docs/design/coding-rules.md`](./docs/design/coding-rules.md), [`docs/design/architecture.md`](./docs/design/architecture.md), and domain docs under [`docs/design/`](./docs/design/).

Core stack: Next.js 16 (App Router), React 19, strict TypeScript, TanStack Query v5, React Hook Form + Zod v4, shadcn/ui (Base UI), Tailwind CSS v4 (CSS-first `@theme`), Biome 2, Vitest + Testing Library.

---

## 1. Orchestration & Project Escalation Triggers

`GEMINI.md` governs Antigravity (`gemini-4-hydrogen`) sessions, complementing `AGENTS.md` (T3 Code cross-provider routing).

Follow the global **Hydrogen-Only Orchestrator Protocol** (`~/.gemini/GEMINI.md`):
- Use only `@fast-worker` (`model: flash` -> Hydrogen `tiered-high`) and `@deep-thinker` (`model: pro` -> Hydrogen `tiered-xhigh`), reusing `idle` instances via `send_message` for warm cache hits. Never reference legacy or non-Hydrogen roles (`deep_reasoner`, `flash_lite`, `worker`) and never request manual root model-picker switches.

In addition to global escalation rules, set `Risk: HIGH` (escalating directly to `@deep-thinker` on `Hydrogen Low`/`Medium` root, or performing deep architectural verification on `Hydrogen High`/`XHigh` root) before modifying code whenever ANY of these project triggers apply:
1. **Auth & Session:** Changes to `proxy.ts`, `verifySession()`, Appwrite cookies, or 401/403/409 route protection.
2. **Shared Contracts:** Changes to `src/hooks/`, `src/lib/api/`, or `src/types/`.
3. **New Modules / Multi-Layer UI:** New routes/pages/modules under `src/app/(app)/`, form/cache state flows, or cross-module refactoring.
4. **Payroll / Financial Logic:** Any calculation or handling of salary, allowances, or financial amounts.
5. **High Blast Radius:** `gitnexus_impact` returns `HIGH` or `CRITICAL` risk.
6. **Bugfix Uncertainty:** Unproven root cause on first check, or a failed `[ATTEMPT 1/2]` on `Low` / `Medium` root.

---

## 2. Pre-Coding Gates & Token Economy

- **Concise Output:** No preamble or filler. Read only targeted line ranges (`StartLine`/`EndLine`) and apply minimal diffs.
- **Quiet Commands:** Prefer low-output terminal flags (`-q`, `head`, `grep`).
- **GitNexus Gate:** Run `gitnexus_query` or `gitnexus_impact` before exploring or editing shared symbols, `src/hooks/`, `src/lib/api/`, or `src/types/`. For CLI `npx gitnexus`, always include `--repo kepegawaian-fe` (except `npx gitnexus analyze`).
- **Conditional Skills & Docs:**
  - **Ponytail:** Load `/ponytail` before modifying production code (skip for read-only `bd`/`git`/review tasks).
  - **Grilling:** Follow `grilling` rules for interactive architecture Q&A.
  - **DESIGN.md:** Read the relevant design module from [`DESIGN.md`](./DESIGN.md) before modifying UI.
- **Issue Tracking (`bd`):** Claim active tasks (`bd update <id> --claim`) and close when verified (`bd close <id>`).

---

## 3. Modularity, Toolchain & Hard Constraints

### File Size & Structure
- Target **100–200 LOC** per file; hard ceiling **300 LOC** (split/modularize when approaching limit).
- Organize by domain: `src/hooks/<domain>/` and `src/app/(app)/<domain>/`.

### Bun Toolchain
```bash
bun run dev                  # Next.js dev server
bun run build                # Production build + typecheck
bun run test                 # Run Vitest unit/integration suite
bun run test --filter <name> # Run targeted test
bun run lint                 # Biome lint (read-only)
bun run format               # Biome format + autofix
bunx biome check             # Check format/lint without modifying files
```

### Security & Domain Invariants (Non-Negotiable)
1. **Auth Guard:** Every route under `(app)/` MUST enforce `verifySession()` in its server component. Never weaken or bypass session checks.
2. **Log Sanitation:** Never log passwords, JWT tokens, cookies, or employee PII.
3. **Type Safety:** Strict TypeScript only. Never use `any` without a documented rationale and `// biome-ignore`.
4. **Zod v4 + RHF Cast:** Cast Zod v4 resolver as `resolver: zodResolver(schema as never)` (see [`docs/design/forms.md`](./docs/design/forms.md) §10).
5. **Payment Integrity:** Salary and allowance amounts MUST come strictly from server responses; clients must never determine or override financial values.
6. **No N+1 / Waterfalls:** Use TanStack Query `enabled` guards and `useQueries` for parallel fetches; avoid chained fetches inside `useEffect`.
7. **Immutability:** Never mutate state directly (`array.push()`); use immutable updates (`[...array, item]`).
8. **React 19 Compiler:** Do not add defensive `useMemo`, `useCallback`, or `React.memo`.

### React 19 & Next.js 16 Rules
- **No `forwardRef`:** Accept `ref` directly as a prop.
- **No `<Context.Provider>`:** Render `<Context value={v}>` directly.
- **Async Request APIs:** Always `await` `params`, `searchParams`, `cookies()`, and `headers()`.
- **Proxy Runtime:** Use `proxy.ts` (Node runtime), never `middleware.ts`.
- **No Inline Styles:** Use Tailwind utility classes only; never `style={{ ... }}`.
- **Pure UI Primitives:** Components in `src/components/ui/*` must remain pure UI primitives (no API calls or business logic).

---

## 4. Completion Workflow

Before marking a coding task complete:
1. Run `gitnexus_detect_changes()` to verify affected scope.
2. Run `graphify update .` if code files changed (per `.agents/rules/graphify.md`).
3. Run `bun run test` — confirm relevant tests pass.
4. Run `bunx biome check` — confirm zero lint/format errors.
5. Run `bun run build` — confirm clean production build.
6. Update any Claim-Order Markdown checklist and close the issue (`bd close <id>`) **before** committing/pushing.
7. When shipping changes: commit with native `git`, run `git pull --rebase`, `git push`, and verify `git status` is up to date with `origin` (never run `bd dolt push`).
