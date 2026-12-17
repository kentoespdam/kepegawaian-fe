# Implementation Plan — RBAC Permission-Only Migration (ADR-0050 / BE ADR-0063)

| Item | Nilai |
|------|-------|
| Tanggal | 2026-12-17 |
| Referensi FE | [ADR-0050](../adr/0050-rbac-permission-only-underscore.md), [CONTEXT-MAP.md](../../CONTEXT-MAP.md) |
| Referensi BE | [FE-RECOMMENDATION-rbac-permission-only.md](../frontend/FE-RECOMMENDATION-rbac-permission-only.md) |
| Status OpenAPI | Synced live `http://192.168.1.211:8080/v3/api-docs` (308 paths, 465 schemas, +37 endpoint baru, `tsc` pada `src/types/` = 0 error) |

---

## 1. Keputusan Arsitektur Terkunci

1. **Penggajian Mapping:**
   - **Setup & KPI** (`/penggajian/setup/*`, `/penggajian/kpi`): lihat = `PENGGAJIAN_READ`, tambah/ubah = `PENGGAJIAN_WRITE`, hapus = `PENGGAJIAN_DELETE`.
   - **Operasional Batch** (`/penggajian/proses-gaji`, `/penggajian/verifikasi`, `/penggajian/tambahan`, `/penggajian/persetujuan`): lihat halaman/daftar = `PENGGAJIAN_READ`, aksi proses/verifikasi/tambahan/approve = `PENGGAJIAN_PROCESS`, hapus batch = `PENGGAJIAN_DELETE`.
   - **Unduh slip semua pegawai:** `PENGGAJIAN_READ` via `GET /penggajian/batch/master/admin/{id}/slip-gaji`.
2. **Format Permission Kanonik — Underscore:**
   - Seluruh sistem memakai format `{DOMAIN}_{ACTION}` (`MASTER_WRITE`, `SYSTEM_MANAGE_USER`, dst.), menghapus format colon (`MASTER:WRITE`).
3. **Admin Profil & Data Pendukung (1:1 dengan BE):**
   - Tab **Non-pegawai** di `/kepegawaian/data` & 6 halaman **Data Pendukung** (`/kepegawaian/data/[pegawaiId]/pendukung/*`) digate `PROFIL_READ` (baca via `/admin/profil/...`) dan `PROFIL_APPROVE` (mutasi via `/admin/profil/...`).
   - Menu **Data Pegawai** digate `PEGAWAI_READ`; menu **Terminasi** digate `KEPEGAWAIAN_READ` (mutasi `KEPEGAWAIAN_WRITE` / `KEPEGAWAIAN_DELETE`).
4. **Cuti & `isCutiApprover`:**
   - `MeResponse.isCutiApprover` dihapus dari `accountSession.ts` dan `useAuth.tsx`.
   - `/cuti/pengajuan` beralih ke endpoint self-service `GET /cuti/pengajuan/{pegawaiId}/pegawai`.
   - `/cuti/persetujuan` (sidebar + server `page.tsx`) digate `CUTI_APPROVE`.
5. **Ruang Lingkup Penuh (Clean Build):**
   - Mencakup perbaikan type break non-RBAC dari sync OpenAPI (`master-entity-types.ts`, `kartu-identitas-client.tsx`, `pendidikan-client.tsx`), helper `downloadSlipGajiAdmin`, dan penutupan celah server/client guard (`penggajian/kpi`, `penggajian/setup/*`, `terminasi-client`).

---

## 2. Katalog Resmi 20 Permission (Underscore)

| Domain | Konstanta & Nilai | Dihapus / Tidak Berlaku |
|--------|-------------------|-------------------------|
| MASTER | `MASTER_WRITE`, `MASTER_DELETE` | `MASTER:READ` |
| PEGAWAI | `PEGAWAI_READ`, `PEGAWAI_WRITE`, `PEGAWAI_DELETE` | — |
| KEPEGAWAIAN | `KEPEGAWAIAN_READ`, `KEPEGAWAIAN_WRITE`, `KEPEGAWAIAN_DELETE` | — |
| PROFIL | `PROFIL_READ`, `PROFIL_APPROVE` | `PROFIL:UPDATE` |
| CUTI | `CUTI_READ`, `CUTI_APPROVE`, `CUTI_WRITE` | `CUTI:CREATE` |
| PENGGAJIAN | `PENGGAJIAN_READ`, `PENGGAJIAN_WRITE`, `PENGGAJIAN_DELETE`, `PENGGAJIAN_PROCESS` | `PENGGAJIAN_SLIP_READ`, `PENGGAJIAN:SETUP`, `VERIFY1`, `TAMBAHAN`, `APPROVE` |
| LAPORAN | `LAPORAN_READ` | — |
| SYSTEM | `SYSTEM_MANAGE_USER`, `SYSTEM_MANAGE_ROLE` | — |

---

## 3. Matriks Migrasi Endpoint

| Fitur / Modul | Endpoint Lama | Endpoint Baru | Guard BE |
|---------------|---------------|---------------|----------|
| Tab Non-pegawai (`/kepegawaian/data`) | `GET /api/proxy/profil/biodata` | `GET /api/proxy/admin/profil/biodata` | `PROFIL_READ` |
| Data Pendukung — 6 kategori (`kartu-identitas`, `keahlian`, `keluarga`, `pelatihan`, `pendidikan`, `pengalaman-kerja`) list, detail, lampiran, file | `GET /api/proxy/profil/<cat>/...` | `GET /api/proxy/admin/profil/<cat>/...` | `PROFIL_READ` |
| Data Pendukung — mutasi item & lampiran | `POST/PUT/DELETE /api/proxy/admin/profil/<cat>/...` | Tetap `/api/proxy/admin/profil/<cat>/...` | `PROFIL_APPROVE` |
| Self-service Dashboard (`/kepegawaian/dashboard`) | `GET/PATCH /api/proxy/profil/...` | Tetap `/api/proxy/profil/...` | Login + ownership |
| Cuti Pengajuan — daftar cuti sendiri | `GET /api/proxy/cuti/pengajuan` | `GET /api/proxy/cuti/pengajuan/${pegawaiId}/pegawai` | Login + ownership |
| Slip gaji sendiri (Dashboard) | `GET /api/proxy/penggajian/batch/master/${id}/slip-gaji` | Tetap | Login + ownership |
| Slip gaji semua pegawai (Admin helper) | — | `GET /api/proxy/penggajian/batch/master/admin/${id}/slip-gaji` | `PENGGAJIAN_READ` |
| Sistem Permissions & Roles | `ListResultPrefPermission`, `PrefPermission` (`{ name }`) | `ListResultAppPermission` (`string[]`), `PrefRole.permissions` (`AppPermission[]`) | `SYSTEM_MANAGE_ROLE` |

---

## 4. Matriks Gating Route, Sidebar, & Aksi

| Modul / Rute | Sidebar Gate | Server `page.tsx` Gate | Client Action Gate |
|--------------|--------------|------------------------|--------------------|
| `/` (Beranda), `/kepegawaian/dashboard`, `/profil`, `/cuti/pengajuan` | `null` (semua user login) | `verifySession()` | Self-service (tanpa permission) |
| `/master/*` | `[MASTER_WRITE, MASTER_DELETE]` | `verifySession()` (baca master login-only) | `MASTER_WRITE` / `MASTER_DELETE` |
| `/kepegawaian/data` | `PEGAWAI_READ` | `PEGAWAI_READ` | `PEGAWAI_WRITE` / `PEGAWAI_DELETE`; tab Non-pegawai: `PROFIL_READ` |
| `/kepegawaian/data/tambah` | — | `PEGAWAI_WRITE` | `PEGAWAI_WRITE` |
| `/kepegawaian/data/[pegawaiId]/pendukung/*` | — | `PROFIL_READ` | Mutasi & lampiran: `PROFIL_APPROVE` |
| `/kepegawaian/data/[pegawaiId]/riwayat/*` | — | `PEGAWAI_READ` / `KEPEGAWAIAN_READ` | `KEPEGAWAIAN_WRITE` / `KEPEGAWAIAN_DELETE` (atau sesuai endpoint riwayat) |
| `/kepegawaian/terminasi` | `KEPEGAWAIAN_READ` | `KEPEGAWAIAN_READ` | `KEPEGAWAIAN_WRITE` / `KEPEGAWAIAN_DELETE` |
| `/profil/approval` | `PROFIL_APPROVE` | `PROFIL_APPROVE` | `PROFIL_APPROVE` |
| `/cuti/persetujuan` | `CUTI_APPROVE` | `CUTI_APPROVE` | `CUTI_APPROVE` |
| `/cuti/kuota` | `CUTI_WRITE` | `CUTI_WRITE` | `CUTI_WRITE` |
| `/penggajian/setup/*` & `/penggajian/kpi` | `PENGGAJIAN_READ` | `verifySession()` + `PENGGAJIAN_READ` | `PENGGAJIAN_WRITE` / `PENGGAJIAN_DELETE` |
| `/penggajian/{proses-gaji,verifikasi,tambahan,persetujuan}` | `PENGGAJIAN_READ` | `PENGGAJIAN_READ` | `PENGGAJIAN_PROCESS` / `PENGGAJIAN_DELETE` |
| `/laporan/*` | `LAPORAN_READ` | `LAPORAN_READ` | `LAPORAN_READ` |
| `/sistem/users` | `SYSTEM_MANAGE_USER` | `SYSTEM_MANAGE_USER` | `SYSTEM_MANAGE_USER` |
| `/sistem/roles` | `SYSTEM_MANAGE_ROLE` | `SYSTEM_MANAGE_ROLE` | `SYSTEM_MANAGE_ROLE` |

---

## 5. Perbaikan Type Break Non-RBAC (Hasil Sync OpenAPI)

1. `src/config/master-entity-types.ts`: ganti `GolonganListResponse`, `JenisKeahlianListResponse`, `JenisKitasListResponse`, `JenisPelatihanListResponse` ke `*Query` (`GolonganQuery`, `JenisKeahlianQuery`, `JenisKitasQuery`, `JenisPelatihanQuery`).
2. `src/app/(app)/kepegawaian/data/[pegawaiId]/pendukung/kartu-identitas/kartu-identitas-client.tsx` & `pendidikan/pendidikan-client.tsx`: perbaiki inferensi tipe `unknown[]` pada state/response tabel agar cocok dengan `KartuIdentitasQuery[]` & `PendidikanQuery[]`.

---

## 6. Milestones (3 Gelombang)

- **Wave 1 — Fondasi & Kontrak Tipe (Paralel):**
  - **T1:** Kontrak Auth & Permission-Only (`permissions.ts`, `can.ts`, `accountSession.ts`, `useAuth.tsx`, unit tests).
  - **T2:** Perbaikan Type Break OpenAPI (`master-entity-types.ts`, `kartu-identitas-client.tsx`, `pendidikan-client.tsx`) + helper `downloadSlipGajiAdmin`.
- **Wave 2 — Migrasi per Modul (Paralel setelah T1/T2):**
  - **T3:** Sidebar & Beranda (`app-shell.tsx`, `sidebar-utils.ts`, `page.tsx`, `badge-manager.tsx`, `sanksi-manager.tsx`).
  - **T4:** Sistem Roles & Permissions UI (`useSystemPermissions.ts`, `permission-config.ts`, `permission-group.tsx`, `role-permission-dialog.tsx`, `roles.test.tsx`).
  - **T5:** Admin Profil & Data Pendukung (`/admin/profil/...` + `PROFIL_READ`/`PROFIL_APPROVE`).
  - **T6:** Cuti Self-Service & Persetujuan (`GET /cuti/pengajuan/{pegawaiId}/pegawai` + `CUTI_APPROVE`).
  - **T7:** Penggajian, Laporan & Terminasi (`PENGGAJIAN_*`, `KEPEGAWAIAN_*`, penutupan celah guard server/client).
- **Wave 3 — Verifikasi End-to-End:**
  - **T8:** Matriks uji skenario RBAC (`USER` 0 perm, `HRD` 15 perm, `ADMIN` 20 perm, `ADMIN` 0 perm → ditolak) + `gitnexus_detect_changes()`, `bun run test`, `bunx biome check`, `bun run build`.
