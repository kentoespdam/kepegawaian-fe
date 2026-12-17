# 0050. RBAC Permission-Only & Underscore Permission Format

## Status
Accepted (2026-12-17) — Selaras dengan BE ADR-0063 (`kepegawaian-txto`)

## Context
Backend (`kepegawaian-be`) bermigrasi ke model **RBAC Permission-Only** (ADR-0063):
1. **Permission adalah satu-satunya guard.** Role (`ADMIN`, `HRD`, `USER`, `SYSTEM`) hanya berfungsi sebagai shortcut/template kumpulan permission. Role `ADMIN` dan `SYSTEM` tidak lagi mendapat bypass otomatis — jika permission-nya dicabut dari role, akses ditolak (403).
2. **Self-service tidak memakai Permission.** Fitur milik sendiri (profil sendiri, cuti sendiri, riwayat penggajian & slip gaji sendiri) cukup menggunakan login + ownership check di backend.
3. **Pemisahan endpoint baca Admin vs Self-Service:**
   - 36 endpoint baca pengelolaan profil dipindahkan ke `/admin/profil/...` (guard `PROFIL_READ`), sedangkan `/profil/...` tetap untuk self-service.
   - Endpoint unduh slip gaji semua pegawai ditambahkan di `GET /penggajian/batch/master/admin/{id}/slip-gaji` (guard `PENGGAJIAN_READ`), sedangkan `/penggajian/batch/master/{id}/slip-gaji` tetap untuk slip sendiri.
   - `GET /cuti/pengajuan` kini membutuhkan `CUTI_READ`; self-service cuti menggunakan `GET /cuti/pengajuan/{pegawaiId}/pegawai`.
4. **Penghapusan `isCutiApprover` dan `PrefPermission`:** `MeResponse.isCutiApprover` dihapus dari `GET /account/me`, dan `PrefPermission` (`{ name }`) diganti array string enum langsung pada `PrefRole.permissions` serta `ListResultAppPermission`.
5. **Kesepakatan format string Permission (Underscore):** Tim BE dan FE sepakat menggunakan format **underscore** (`{DOMAIN}_{ACTION}`, contoh `MASTER_WRITE`, `SYSTEM_MANAGE_USER`) di seluruh kontrak API dan kode FE, menghapus format colon (`MASTER:WRITE`).

Sebelumnya, FE masih memiliki bypass `ADMIN` dan dual-mode role check di `hasPermission()`, gate berbasis role (`["ADMIN", "HRD"]`, `["SYSTEM"]`) di sidebar, konstanta permission yang dihapus (`PROFIL:UPDATE`) dan permission phantom di modul Penggajian (`PENGGAJIAN:SETUP`, `VERIFY1`, `TAMBAHAN`, `APPROVE`).

## Decision
1. **Pure Permission-Only Guard (`hasPermission`):**
   - `hasPermission(perms, p)` hanya memeriksa `perms.includes(p)` tanpa parameter `roles`, tanpa bypass `ADMIN`, dan tanpa dual-mode role check.
   - `roles` dari `GET /account/me` hanya digunakan untuk tampilan badge informatif (Beranda / Profil) — tidak pernah untuk gating menu, route, atau tombol aksi.
2. **Katalog 20 Permission Resmi (Format Underscore):**
   - `src/lib/auth/permissions.ts` mendefinisikan tepat 20 konstanta dalam format `{DOMAIN}_{ACTION}` sesuai enum `AppPermission` BE (`MASTER_WRITE`, `MASTER_DELETE`, `PEGAWAI_READ`, `PEGAWAI_WRITE`, `PEGAWAI_DELETE`, `KEPEGAWAIAN_READ`, `KEPEGAWAIAN_WRITE`, `KEPEGAWAIAN_DELETE`, `PROFIL_READ`, `PROFIL_APPROVE`, `CUTI_READ`, `CUTI_APPROVE`, `CUTI_WRITE`, `PENGGAJIAN_READ`, `PENGGAJIAN_WRITE`, `PENGGAJIAN_DELETE`, `PENGGAJIAN_PROCESS`, `LAPORAN_READ`, `SYSTEM_MANAGE_USER`, `SYSTEM_MANAGE_ROLE`).
   - Menghapus `PROFIL_UPDATE` dan seluruh permission phantom Penggajian (`SETUP`, `VERIFY1`, `TAMBAHAN`, `APPROVE`).
3. **Penyelarasan 1:1 FE dengan Guard BE:**
   - **Sidebar (`app-shell.tsx`):** seluruh item menu menggunakan gate berbasis `Permission` (bukan `roles`), kecuali rute self-service (`/` Beranda, `/kepegawaian/dashboard`, `/cuti/pengajuan`, `/profil`) yang `gate: null`.
   - **Penggajian:** Setup & KPI menggunakan `PENGGAJIAN_READ` (lihat), `PENGGAJIAN_WRITE` (tambah/ubah), `PENGGAJIAN_DELETE` (hapus); operasional batch (`/proses-gaji`, `/verifikasi`, `/tambahan`, `/persetujuan`) menggunakan `PENGGAJIAN_READ` (lihat halaman) dan `PENGGAJIAN_PROCESS` (proses/verifikasi/tambahan/persetujuan), serta `PENGGAJIAN_DELETE` (hapus batch).
   - **Admin Profil & Data Pendukung:** tab Non-pegawai dan halaman `/kepegawaian/data/[pegawaiId]/pendukung/*` membaca dari `/admin/profil/...` dengan gate `PROFIL_READ`, dan mutasi dengan gate `PROFIL_APPROVE`.
   - **Cuti:** `/cuti/pengajuan` memanggil `GET /cuti/pengajuan/{pegawaiId}/pegawai` (self-service); `/cuti/persetujuan` digate `CUTI_APPROVE` (baik sidebar maupun server `page.tsx`); `isCutiApprover` dihapus.
   - **Terminasi:** menu & halaman `/kepegawaian/terminasi` digate `KEPEGAWAIAN_READ`, tombol aksi tulis/hapus digate `KEPEGAJIAN_WRITE` / `KEPEGAWAIAN_DELETE`.

## Consequences
- **Positif:**
  - Perubahan permission pada role oleh admin langsung berlaku di FE tanpa hardcode matriks Role → Permission.
  - Zero mismatch antara OpenAPI enum (`AppPermission`), respons runtime `/account/me`, `/system/permissions`, dan konstanta FE.
  - Menutup celah halaman/aksi yang sebelumnya belum ter-gate (`penggajian/kpi`, `penggajian/setup/*`, `terminasi-client`).
- **Trade-off / Risiko:**
  - Jika admin mencabut seluruh permission dari role `ADMIN`, akun tersebut otomatis kehilangan akses ke menu/halaman admin (sesuai kontrak BE ADR-0063).
  - Seluruh unit test RBAC, sidebar, dan sistem role harus diperbarui ke format underscore dan kontrak array string `PrefRole.permissions`.
