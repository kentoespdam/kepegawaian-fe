# BE-REQUIREMENT — Ownership Self-Service Data Pegawai & Riwayat Kepegawaian (Pasca RBAC Permission-Only)

> Permintaan perbaikan ke tim **Backend** berdasarkan hasil diagnosa & uji live pasca migrasi
> RBAC Permission-Only (BE ADR-0063 / FE ADR-0050).

| Item | Nilai |
|------|-------|
| Tanggal | 2026-12-17 |
| Referensi | [ADR-0050](adr/0050-rbac-permission-only-underscore.md) · [FE-RECOMMENDATION-rbac-permission-only.md](frontend/FE-RECOMMENDATION-rbac-permission-only.md) · BE ADR-0063 |
| Modul | `pegawai` · `kepegawaian` · `account` |
| Status | RESOLVED & VERIFIED (BE 2026-12-18, FE migrated & live-tested) |

---

## Ringkasan Temuan & Matriks Uji Live

Pasca rilis RBAC Permission-Only, role `USER` memiliki **0 Permission** (`roles: ["USER"], permissions: []`).
Sesuai prinsip BE ADR-0063 ("Self-service tidak memakai Permission — cukup login + ownership check"), beberapa endpoint yang dikonsumsi oleh halaman umum pegawai (`/kepegawaian/dashboard` dan `/cuti/pengajuan`) masih membalas **`403 Forbidden`** saat diakses oleh akun `USER`.

**Subjek uji live:** akun NIPAM `871000329` (`id: "16"`, `roles: ["USER"]`, `permissions: []`).

| Kategori | Endpoint | Status Live (`USER`) | Keterangan |
|----------|----------|----------------------|------------|
| Account & Profil | `GET /account/me` | `200 OK` | Mengembalikan `{ id, name, roles, permissions }` |
| Account & Profil | `GET /profil/biodata` | `200 OK` | Mengembalikan 1 record biodata milik sendiri |
| Account & Profil | `GET /profil/biodata/{nik}/dashboard` | `200 OK` | Mengembalikan biodata dashboard milik sendiri |
| Account & Profil | `GET /profil/{keluarga,pendidikan,pengalaman-kerja,keahlian,pelatihan}?biodataId={nik}` | `200 OK` | Seluruh 5 tab data pendukung self-service normal |
| Penggajian Self | `GET /penggajian/batch/master/self` | `200 OK` | Riwayat gaji self-service normal |
| Cuti Self | `GET /cuti/pengajuan/{id}/pegawai` | `200 OK` | Daftar pengajuan cuti sendiri normal |
| Cuti Self | `GET /cuti/kuota/{id}/{tahun}/sisa` | `200 OK` | Sisa kuota cuti sendiri normal |
| Cuti Self | `GET /cuti/jenis/list` | `200 OK` | Referensi jenis cuti normal |
| **Data Pegawai (GAP)** | `GET /pegawai/{id}` | **`403 Forbidden`** | Dibutuhkan `getPegawaiSession()` untuk Dashboard & Cuti |
| **Data Pegawai (GAP)** | `GET /pegawai/{id}/session` | **`403 Forbidden`** | Identity bridge ringkas |
| **Data Pegawai (GAP)** | `GET /pegawai/{id}/ringkasan` | **`403 Forbidden`** | Ringkasan data pegawai |
| **Riwayat Kepegawaian (GAP)** | `GET /kepegawaian/riwayat/mutasi/pegawai/{id}` | **`403 Forbidden`** | Tab Mutasi pada Panel Kanan Dashboard |
| **Riwayat Kepegawaian (GAP)** | `GET /kepegawaian/riwayat/sk/pegawai/{id}` | **`403 Forbidden`** | Tab SK pada Panel Kanan Dashboard |
| **Riwayat Kepegawaian (GAP)** | `GET /kepegawaian/riwayat/kontrak/pegawai/{id}` | **`403 Forbidden`** | Tab Kontrak pada Panel Kanan Dashboard |
| **Riwayat Kepegawaian (GAP)** | `GET /kepegawaian/riwayat/sp/pegawai/{id}` | **`403 Forbidden`** | Tab Surat Peringatan pada Panel Kanan Dashboard |

---

## R1 — Ownership Self-Service pada Data Pegawai (`GET /pegawai/{id}`, `/session`, `/ringkasan`)

### Masalah & Dampak
1. `getPegawaiSession()` di FE memanggil `GET /pegawai/{id}` untuk mengambil data pegawai login (`id`, `nipam`, `nik`, `jabatan`, `organisasi`, `golongan`, `grade`, `tmtKerja`, `tmtPensiun`, `gajiPokok`, dll.).
2. Karena endpoint ini mewajibkan `PEGAWAI_READ` tanpa jalur ownership check, role `USER` menerima **`403 Forbidden`**.
   - Sebelum workaround FE, kondisi ini menyebabkan halaman **Dashboard** (`/kepegawaian/dashboard`) dan **Pengajuan Cuti** (`/cuti/pengajuan`) menampilkan pesan *"Akun ini tidak terhubung ke data pegawai"*.
   - Setelah workaround sementara di FE (`resolveSelfFallback` via `/account/me` + `/profil/biodata`), kedua halaman sudah bisa dibuka, namun:
     - **Panel Kiri Dashboard (bagian Data Kepegawaian)** menampilkan `-` pada seluruh field kepegawaian (Status Pegawai, Status Kerja, Organisasi, Jabatan, Profesi, Golongan, Grade, TMT Kerja, TMT Pensiun, Masa Kerja, Gaji Pokok, serta NIPAM).
     - **Header Pengajuan Cuti** tidak menampilkan NIPAM dan Jabatan pegawai.

### Rekomendasi Perbaikan
- **Opsi A (Direkomendasikan — tanpa perubahan kontrak URL FE):**
  Izinkan akses **login-only + ownership check** pada `GET /pegawai/{id}` (serta `GET /pegawai/{id}/session` dan `GET /pegawai/{id}/ringkasan`):
  - Jika `{id}` sama dengan `pegawaiId` milik principal yang sedang login → izinkan (`200 OK`) walaupun user tidak memiliki permission `PEGAWAI_READ`.
  - Jika `{id}` milik pegawai lain → wajib memiliki `PEGAWAI_READ`, jika tidak → `403 Forbidden`.
  - Jika principal memang bukan pegawai (akun admin murni tanpa data pegawai) → tetap `404 Not Found`.
- **Opsi B (Alternatif):**
  Sediakan endpoint khusus `GET /pegawai/me` (login-only, mengembalikan `SingleResultPegawaiResponseDetail`) jika BE ingin memisahkan endpoint self-service secara eksplisit seperti `GET /penggajian/batch/master/self`.

### Acceptance Criteria
- [ ] Akun `USER` (0 permission, contoh `871000329` / `id=16`) memanggil `GET /pegawai/16` → **`200 OK`** + `PegawaiResponseDetail`.
- [ ] Akun `USER` yang sama memanggil `GET /pegawai/17` (milik pegawai lain) → **`403 Forbidden`**.
- [ ] Akun ber-permission `PEGAWAI_READ` (`ADMIN`/`HRD`) tetap dapat membaca `GET /pegawai/{id}` untuk semua pegawai.
- [ ] Data Kepegawaian dan NIPAM/Jabatan di Dashboard & Pengajuan Cuti tampil lengkap untuk akun `USER`.

---

## R2 — Ownership Self-Service pada 4 Endpoint Riwayat Kepegawaian

### Masalah & Dampak
Panel Kanan **Dashboard Pegawai** (`/kepegawaian/dashboard`) menampilkan 10 accordion riwayat milik pegawai sendiri:
- 5 tab `/profil/*` (Keluarga, Pendidikan, Pengalaman Kerja, Keahlian, Pelatihan) → **sudah `200 OK`**.
- 1 tab `/penggajian/batch/master/self` → **sudah `200 OK`**.
- **4 tab `/kepegawaian/riwayat/*`** (Mutasi, SK, Kontrak, Surat Peringatan) → **masih `403 Forbidden`** karena di-guard `KEPEGAWAIAN_READ` / `PEGAWAI_READ` tanpa jalur ownership self-service.

### Rekomendasi Perbaikan
Terapkan pola **login-only + ownership check** (sama seperti `GET /cuti/pengajuan/{pegawaiId}/pegawai`) pada 4 endpoint baca riwayat per-pegawai:
1. `GET /kepegawaian/riwayat/mutasi/pegawai/{id}`
2. `GET /kepegawaian/riwayat/sk/pegawai/{id}`
3. `GET /kepegawaian/riwayat/kontrak/pegawai/{id}`
4. `GET /kepegawaian/riwayat/sp/pegawai/{id}`

> **Catatan tambahan:** Mohon pastikan juga endpoint baca file/lampiran terkait (mis. `GET /kepegawaian/riwayat/sp/{id}/file` dan `GET /kepegawaian/lampiran/list/{ref}/{refId}` / `GET /kepegawaian/lampiran/file/{jenis}/{id}`) mengizinkan akses baca oleh pemilik data (`ownership check`) agar pegawai dapat mengunduh dokumen SK/SP/Mutasi miliknya sendiri.

### Acceptance Criteria
- [ ] Akun `USER` (0 permission) memanggil `GET /kepegawaian/riwayat/{mutasi,sk,kontrak,sp}/pegawai/{ownId}` → **`200 OK`**.
- [ ] Akun `USER` memanggil endpoint yang sama untuk `{otherPegawaiId}` → **`403 Forbidden`**.
- [ ] Akun ber-permission `KEPEGAWAIAN_READ` tetap dapat membaca riwayat semua pegawai.
- [ ] Seluruh 10 accordion Panel Kanan Dashboard Pegawai memuat data tanpa error `403` untuk akun `USER`.

---

## Catatan Status FE Saat Ini (Workaround Sementara)
1. **Fallback sementara di [pegawaiSession.ts](file:///mnt/DATA/html/kepegawaian-fe/src/lib/auth/pegawaiSession.ts):** Saat `GET /pegawai/{id}` mengembalikan `403`, FE sementara melakukan fallback ke `GET /account/me` + `GET /profil/biodata` agar halaman Dashboard dan Pengajuan Cuti tetap dapat diakses oleh role `USER`. Begitu **R1** selesai di BE (`GET /pegawai/{id}` mengembalikan `200 OK` untuk pemilik data), jalur fallback `403` otomatis tidak terpakai dan dapat dihapus pada cleanup berikutnya.
2. **Perbaikan URL kuota cuti:** FE sudah menyesuaikan endpoint sisa kuota di [useCutiPengajuan.ts](file:///mnt/DATA/html/kepegawaian-fe/src/hooks/cuti/useCutiPengajuan.ts) dari `/cuti/kuota/pegawai/{pegawaiId}/{tahun}/sisa` (`404`) menjadi `/cuti/kuota/{pegawaiId}/{tahun}/sisa` (`200 OK` sesuai OpenAPI).
