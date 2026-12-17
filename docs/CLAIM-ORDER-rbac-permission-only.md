# Claim Order — RBAC Permission-Only Migration (ADR-0050 / BE ADR-0063)

- **Epic:** `kepegawaian-fe-8vt7`
- **Plan:** [`docs/plans/rbac-permission-only.md`](plans/rbac-permission-only.md)
- **ADR:** [`docs/adr/0050-rbac-permission-only-underscore.md`](adr/0050-rbac-permission-only-underscore.md)
- **Backend Ref:** [`docs/frontend/FE-RECOMMENDATION-rbac-permission-only.md`](frontend/FE-RECOMMENDATION-rbac-permission-only.md)

---

## Wave 1 — Fondasi & Kontrak Tipe (Paralel)

| Status | Issue ID | Task | Depends on | Files Utama | Verification |
|---|---|---|---|---|---|
| [ ] | `kepegawaian-fe-8vt7.1` | **T1:** Core auth & permission-only contract (underscore) | — | `src/lib/auth/permissions.ts`, `src/lib/auth/can.ts`, `src/lib/auth/accountSession.ts`, `src/hooks/useAuth.tsx`, `src/lib/auth/*.test.ts` | `bun run test --filter auth` |
| [ ] | `kepegawaian-fe-8vt7.2` | **T2:** Fix non-RBAC OpenAPI sync type breaks & add admin slip helper | — | `src/config/master-entity-types.ts`, `src/app/(app)/kepegawaian/data/[pegawaiId]/pendukung/{kartu-identitas,pendidikan}/*-client.tsx`, `src/lib/api/penggajian-client.ts`, `src/lib/api/penggajian-client.test.ts` | `bun run test --filter penggajian-client` |

---

## Wave 2 — Migrasi per Modul (Paralel setelah Wave 1)

| Status | Issue ID | Task | Depends on | Files Utama | Verification |
|---|---|---|---|---|---|
| [ ] | `kepegawaian-fe-8vt7.3` | **T3:** Sidebar & Beranda permission-only gating | `.1` | `src/components/app-shell.tsx`, `src/lib/sidebar-utils.ts`, `src/app/(app)/page.tsx`, `src/components/badge-manager.tsx`, `src/components/sanksi-manager.tsx` | `bun run test --filter sidebar` |
| [ ] | `kepegawaian-fe-8vt7.4` | **T4:** Sistem Roles & Permissions UI underscore string enum migration | `.1` | `src/hooks/useSystemPermissions.ts`, `src/app/(app)/sistem/roles/{permission-config.ts,permission-group.tsx,role-permission-dialog.tsx,roles.test.tsx}` | `bun run test --filter roles` |
| [ ] | `kepegawaian-fe-8vt7.5` | **T5:** Admin Profil endpoint migration & `PROFIL_READ`/`PROFIL_APPROVE` gating | `.1`, `.2` | `src/hooks/useDataPegawai.ts`, `src/hooks/kepegawaian/usePendukungQueries.ts`, `src/app/(app)/kepegawaian/data/[pegawaiId]/pendukung/**/*` | `bun run test --filter pendukung` |
| [ ] | `kepegawaian-fe-8vt7.6` | **T6:** Cuti self-service endpoint & `CUTI_APPROVE` persetujuan gate | `.1` | `src/hooks/cuti/useCutiPengajuan.ts`, `src/app/(app)/cuti/persetujuan/page.tsx`, `src/components/app-shell.tsx` | `bun run test --filter cuti` |
| [ ] | `kepegawaian-fe-8vt7.7` | **T7:** Penggajian, Laporan & Terminasi permission alignment & guard gaps | `.1` | `src/app/(app)/penggajian/**/*`, `src/app/(app)/laporan/**/*`, `src/app/(app)/kepegawaian/terminasi/**/*` | `bun run test --filter penggajian` |

---

## Wave 3 — Verifikasi End-to-End

| Status | Issue ID | Task | Depends on | Scope / Checks | Verification |
|---|---|---|---|---|---|
| [ ] | `kepegawaian-fe-8vt7.8` | **T8:** End-to-end RBAC scenario verification & clean build | `.3`, `.4`, `.5`, `.6`, `.7` | Uji skenario `USER` (0 perm), `HRD` (15 perm), `ADMIN` (20 perm), `ADMIN` (0 perm → ditolak) | `gitnexus_detect_changes()`, `bun run test`, `bunx biome check`, `bun run build` |
