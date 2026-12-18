# Claim Order — Optimasi Tampilan Modul Laporan

> Papan pantau untuk agen implementer. Sumber kebenaran status = **beads (`bd`)**, bukan file ini.
> File ini = urutan klaim + checklist agar mudah dibaca sekilas.
> Jangan memakai TodoWrite atau daftar markdown lain untuk tracking — pakai `bd`.

- **Plan implementasi:** [`docs/PLAN-optimize-laporan-page.md`](./PLAN-optimize-laporan-page.md)
- **Aturan wajib:** [`docs/design/coding-rules.md`](./design/coding-rules.md)
- **Fondasi visual:** [`docs/design/visual-foundation.md`](./design/visual-foundation.md), [`docs/design/list-and-tables.md`](./design/list-and-tables.md)
- **Checklist aksesibilitas & mobile:** `.agents/skills/antislop-human/SKILL.md`, `.agents/skills/antislop-layoutmobile/SKILL.md`

## Prasyarat wajib untuk setiap agen

1. **Baca seluruh file sebelum mulai.** Jangan mengandalkan ingatan, ringkasan, atau potongan chat. Baca lengkap plan, coding rules, dokumen desain, kedua skill antislop, issue Beads (`bd show <id>`), file sumber yang akan diubah, dan file test terkait.
2. **Jangan halu atau menebak.** Cocokkan nama file, nama komponen, nama parameter, tipe data, dan perilaku hook dengan isi file aktual di repo. Jangan menyalin kode dari dokumen lain tanpa memeriksa kecocokan.
3. **Ikuti `docs/design/coding-rules.md`.** Patuhi P1–P6, aturan React 19, Next.js 16, larangan mengedit `src/components/ui/*`, token warna, aksesibilitas, separasi logic dan presentasi, testing, serta quality gate.
4. **Jangan mengubah di luar scope:** API, query, RBAC, kolom data, endpoint ekspor, dan perilaku yang tidak tercantum di plan.
5. **Patuhi batas scope dan kepemilikan file.** Jangan mengedit file atau bagian ekspor yang menjadi milik issue lain. Batas utama:
   - Issue 1 hanya token grafik, helper presentasional, dan warna literal grafik. Issue 1 tidak mengubah halaman, tabel, panel/layout, bagan, atau perilaku ekspor.
   - Issue 2 hanya shell/header/filter/ekspor yang dirender langsung oleh 9 client page laporan, ditambah penghapusan padding ganda di skeleton SO. Ekspor di `statistik-pendidikan2-view.tsx` dan dropdown `org-chart.tsx` milik issue 5.
   - Issue 4 memiliki tabel laporan, `src/components/laporan/statistik/statistik-table.tsx`, dan helper tanggal. Issue 4 tidak mengubah `statistik-page-client.tsx`, `statistik-pendidikan2-view.tsx`, `statistik-umur-view.tsx`, komponen grafik, bagan, atau tombol ekspor.
   - Issue 5 memiliki `statistik-page-client.tsx`, `statistik-pendidikan2-view.tsx`, `statistik-umur-view.tsx`, komponen grafik, bagan, permukaan `SoChartSkeleton`, state halaman SO, serta ekspor di `statistik-pendidikan2-view.tsx` dan `org-chart.tsx`. Issue 5 tidak mengubah `statistik-table.tsx`.
6. **Alur kerja issue:** `bd show <id>` → `bd update <id> --claim` → baca ulang file aktual → implementasi → test → verifikasi → perbarui checklist ini → `bd close <id>`.
7. **Kerjakan berurutan.** Jangan klaim issue baru sebelum issue blocker selesai. Jika menemukan masalah di luar scope, buat issue Beads baru; jangan perbaiki diam-diam.

## Ringkasan claim order

| No | ID Issue | Judul | Depends on | Status | Area utama |
|:--:|:---------|:------|:-----------|:------:|:-----------|
| 1 | `kepegawaian-fe-f3ai` | laporan: tambah token chart dan helper presentasional laporan | — | ✅ Selesai | `globals.css`, `laporan-ui.tsx`, warna literal grafik statistik; bukan halaman/tabel/panel |
| 2 | `kepegawaian-fe-lqqb` | laporan: seragamkan shell, header, filter, dan ekspor | `kepegawaian-fe-f3ai` | ✅ Selesai | 9 client page laporan, padding skeleton SO, ekspor halaman; bukan ekspor pendidikan silang/bagan |
| 3 | `kepegawaian-fe-69z1` | laporan: URL-sync filter kontrak, mutasi, dan so | `kepegawaian-fe-lqqb` | ✅ Selesai | `kontrak`, `mutasi`, `so`, hook/helper URL, test; tanpa ubah tabel/ekspor |
| 4 | `kepegawaian-fe-pvw1` | laporan: seragamkan tabel, state, dan tanggal DUK/DNP | `kepegawaian-fe-69z1` | ✅ Selesai | tabel laporan, `statistik-table.tsx`, helper tanggal di `src/lib/date.ts`; tanpa file statistik milik issue 5 |
| 5 | `kepegawaian-fe-9q1v` | laporan: seragamkan kartu, grafik statistik, dan org chart | `kepegawaian-fe-pvw1` | ✅ Selesai | `statistik-page-client.tsx`, `statistik-pendidikan2-view.tsx`, `statistik-umur-view.tsx`, grafik, bagan, state/SO; tanpa `statistik-table.tsx` |
| 6 | `kepegawaian-fe-9x2j` | laporan: verifikasi akhir dan cek regresi tampilan | `kepegawaian-fe-9q1v` | ✅ Selesai | quality gate, regression, aksesibilitas, batas scope/file/ekspor, batasan verifikasi |

**Catatan dependency:** rantai blocker bersifat berurutan. Issue 2 baru siap setelah issue 1 selesai; issue 3 setelah issue 2; issue 4 setelah issue 3; issue 5 setelah issue 4; issue 6 setelah issue 5.

---

## Checklist per issue

### 1. `kepegawaian-fe-f3ai` — laporan: tambah token chart dan helper presentasional laporan

**Depends on:** —  
**Baca lengkap sebelum mulai:** `docs/PLAN-optimize-laporan-page.md` (Keputusan, 1, 2, 6, 7, 8), `docs/design/coding-rules.md`, `docs/design/visual-foundation.md`, `docs/design/list-and-tables.md`, kedua skill antislop, `src/app/globals.css`, file statistik yang warna grafiknya diubah, `org-chart-export.ts`, dan test terkait.

- [x] `bd show kepegawaian-fe-f3ai` lalu `bd update kepegawaian-fe-f3ai --claim`.
- [x] Baca seluruh file yang tercantum di issue dan plan; jangan menebak nilai token atau nama ekspor.
- [x] Tambahkan token warna grafik untuk mode terang dan gelap di `src/app/globals.css` serta pemetaan warna tema Tailwind, diturunkan dari palet yang sudah ada. Token lama tidak diubah.
- [x] Buat `src/components/laporan/laporan-ui.tsx` dengan helper presentasional lengkap: header, field filter (select dan input teks/angka/tanggal), state tabel (loading/error/kosong), dan tombol ekspor (tautan unduh dan aksi async). Helper tidak berisi query, state, efek, atau logika bisnis.
- [x] Pastikan helper memenuhi aturan aksesibilitas: label terhubung, target minimal 44px, focus ring terlihat, ikon dekoratif tersembunyi, error memakai ikon dan teks, loading diumumkan dengan benar, tombol async punya status sibuk dan nonaktif.
- [x] Ganti warna literal grafik di file statistik yang disebut dengan token grafik baru. Hanya warna yang diubah; layout, teks, tooltip, legenda, dan perilaku grafik tidak diubah. Pengecualian hanya latar kanvas ekspor di `org-chart-export.ts`, dan file itu tidak diubah.
- [x] Terapkan aturan tipografi, angka tabular, permukaan panel, dan kontrol hanya pada helper yang dibuat. Jangan menerapkannya ke halaman, tabel, panel/layout statistik, atau bagan; itu scope issue 2, 4, dan 5.
- [x] Tambahkan atau perbarui test unit helper presentasional untuk keempat helper dan variasinya; jangan mengubah test halaman.
- [x] Jalankan pemeriksaan Biome, seluruh test Vitest, dan build produksi sampai lulus.
- [x] Perbarui status di file ini, lalu `bd close kepegawaian-fe-f3ai`.

### 2. `kepegawaian-fe-lqqb` — laporan: seragamkan shell, header, filter, dan ekspor

**Depends on:** `kepegawaian-fe-f3ai`  
**Baca lengkap sebelum mulai:** plan (Keputusan, 2, 3, 4, 7, 8), coding rules, dokumen desain, kedua skill antislop, 9 client page laporan, `so-page-skeleton.tsx`, helper dari issue 1, dan test halaman terkait.

- [x] `bd show kepegawaian-fe-lqqb` lalu `bd update kepegawaian-fe-lqqb --claim`.
- [x] Baca lengkap semua halaman laporan dan test terkait; pastikan issue 1 sudah selesai.
- [x] Hapus padding ganda di kontrak, mutasi, dan skeleton SO; seragamkan pembungkus root halaman laporan. Di skeleton SO, issue ini hanya menghapus padding; permukaan bagan dan state halaman SO milik issue 5.
- [x] Terapkan header dan toolbar seragam pada 9 halaman memakai helper issue 1, dengan perilaku responsif mobile, tablet, dan desktop.
- [x] Seragamkan kontrol filter: label di atas tanpa titik dua, label terhubung, tinggi 44px, border/radius/latar/fokus standar. Hapus variasi border tebal, latar sekunder pekat, dan fokus khusus mouse.
- [x] Ganti sidebar filter kontrak menjadi select toolbar; ubah form filter mutasi menjadi kartu toolbar panel standar yang responsif tanpa mengubah pilihan, validasi, atau tombol Cari.
- [x] Terapkan filter halaman lain tanpa mengubah pilihan: daftar pensiun Periode; kenaikan berkala Periode + Jenis SK; lepas tanggungan anak Periode; statistik Jenis Laporan + Bulan/Tahun saat pendidikan silang; SO Tampilkan hingga; DNP/DUK tanpa filter.
- [x] Seragamkan ekspor yang dirender langsung oleh 9 client page: kanan header/toolbar, tombol utama Evergreen, tinggi 44px, ikon dekoratif, label `Simpan ke Excel`. Ekspor async memakai indikator proses, teks `Menyiapkan Ekspor...`, dan tombol nonaktif; tautan unduh langsung tetap anchor. Jangan mengubah tombol ekspor di `statistik-pendidikan2-view.tsx` atau dropdown `org-chart.tsx`; keduanya milik issue 5.
- [x] Pastikan toolbar tidak ikut scroll tabel, tidak ada scroll horizontal halaman, dan anak flex/grid boleh menyusut.
- [x] Perbarui test yang terdampak, terutama test filter kontrak dan label ekspor halaman. Jangan mengerjakan URL-sync di issue ini.
- [x] Jalankan pemeriksaan Biome, seluruh test Vitest, dan build produksi sampai lulus.
- [x] Perbarui status di file ini, lalu `bd close kepegawaian-fe-lqqb`.

### 3. `kepegawaian-fe-69z1` — laporan: URL-sync filter kontrak, mutasi, dan so

**Depends on:** `kepegawaian-fe-lqqb`  
**Baca lengkap sebelum mulai:** plan (Keputusan, 3, 7, 8), coding rules terutama §1.1, §2.3, §5.4, §11, dokumen desain, `kontrak`, `mutasi`, `so`, halaman server, hook, test, serta halaman yang sudah URL-sync sebagai acuan.

- [x] `bd show kepegawaian-fe-69z1` lalu `bd update kepegawaian-fe-69z1 --claim`.
- [x] Baca lengkap file filter dan test terkait; pastikan issue 2 sudah selesai.
- [x] Kontrak membaca parameter `filter` dari URL, memvalidasi keenam nilai, default `AKTIF`, dan menulis perubahan ke URL.
- [x] Mutasi membaca `fromDate`, `toDate`, `jenisMutasi` dari URL. `fromDate` dan `toDate` divalidasi sebagai satu pasangan: bila keduanya valid `YYYY-MM-DD` dan `fromDate <= toDate`, pakai keduanya; bila salah satu kosong, tidak valid, atau terbalik, pakai pasangan default awal tahun–hari ini. `jenisMutasi` diambil dari URL bila ada; bila tidak, kosong.
- [x] Form mutasi tetap memakai draf lokal; URL baru ditulis saat tombol Cari ditekan; back/forward memulihkan filter dan draf. Gunakan pola yang tidak melanggar larangan efek untuk state turunan di coding rules, misalnya remount form dengan kunci dari URL atau pola setara.
- [x] Struktur organisasi membaca `maxLevel` dari URL, hanya mengizinkan 2, 5, 6, dan 7, default 6, dan menulis perubahan ke URL.
- [x] Semua perubahan URL memakai penggantian riwayat tanpa reload, mempertahankan parameter lain, tidak menambah permintaan ganda, dan tidak membuat loop render.
- [x] Pisahkan logika parsing/validasi/update URL dari komponen presentasi sesuai coding rules; jangan menambah abstraksi atau memoization defensif.
- [x] Tambahkan test URL-sync dengan tiruan router/pathname/searchParams: nilai valid, default, tidak valid, penulisan URL, parameter lain, pemulihan URL, pasangan tanggal mutasi kosong sebagian/terbalik, dan back/forward mutasi. Pertahankan test duplikat baris mutasi.
- [x] Pastikan halaman berada dalam Suspense yang sesuai. Jangan mengubah tabel, tanggal, statistik, bagan, atau label ekspor.
- [x] Jalankan pemeriksaan Biome, seluruh test Vitest, dan build produksi sampai lulus.
- [x] Perbarui status di file ini, lalu `bd close kepegawaian-fe-69z1`.

### 4. `kepegawaian-fe-pvw1` — laporan: seragamkan tabel, state, dan tanggal DUK/DNP

**Depends on:** `kepegawaian-fe-69z1`  
**Baca lengkap sebelum mulai:** plan (Keputusan, 2, 5, 7, 8), coding rules, dokumen desain, kedua skill antislop, seluruh client page laporan, `src/lib/date.ts`, `src/components/laporan/statistik/statistik-table.tsx`, dan test terkait.

- [x] `bd show kepegawaian-fe-pvw1` lalu `bd update kepegawaian-fe-pvw1 --claim`.
- [x] Baca lengkap file tabel, helper tanggal, dan test terkait; pastikan issue 3 sudah selesai.
- [x] Terapkan satu pola wadah tabel pada seluruh tabel laporan dan `statistik-table.tsx`: panel kartu token, area gulir dengan tinggi maksimum standar, header lengket solid, zebra, hover, tinggi baris minimal 44px, padding konsisten, teks isi ukuran body, metadata header ukuran kecil, angka tabular.
- [x] Pertahankan header bertingkat daftar pensiun dan kenaikan berkala; seragamkan shell, state tabel, dan placeholder tanpa mengubah kolom, urutan data, atau label ekspor.
- [x] Seragamkan tabel lepas tanggungan anak, kontrak, dan mutasi ke shell yang sama; tabel kontrak dan mutasi memakai lebar penuh area konten.
- [x] Perbaiki DNP dan DUK: hapus teks sangat kecil dan font monospace, gunakan ukuran body/metadata dan tabular, ganti tinggi maksimum lama, tambah header lengket, pertahankan struktur kolom dan kelompok DNP.
- [x] Buat satu helper tanggal bersama di `src/lib/date.ts`: DUK/DNP wajib `dd.mm.yyyy` dengan validasi dan fallback `—`; semua kolom tanggal DUK/DNP memakai helper; laporan lain memakai format panjang Indonesia yang konsisten; placeholder seluruh laporan menjadi `—`. Sesuaikan test format kontrak/mutasi yang berubah.
- [x] Terapkan state tabel bersama untuk seluruh tabel laporan dan state kosong `statistik-table.tsx`: loading teks + kerangka CSS + status sibuk; error ikon + pesan + `Coba lagi` 44px + peran alert; kosong pesan spesifik; data lama redup dan sibuk. Jangan memakai toast untuk gagal muat. State loading/error halaman statistik milik issue 5.
- [x] Patuhi kepemilikan file: jangan mengubah `statistik-page-client.tsx`, `statistik-pendidikan2-view.tsx`, `statistik-umur-view.tsx`, komponen grafik, `org-chart.tsx`, tombol ekspor, atau label ekspor.
- [x] Tambahkan test helper tanggal dan perbarui test halaman untuk placeholder, state tabel, dan tanggal. Pertahankan test URL-sync.
- [x] Jalankan pemeriksaan Biome, seluruh test Vitest, dan build produksi sampai lulus.
- [x] Perbarui status di file ini, lalu `bd close kepegawaian-fe-pvw1`.

### 5. `kepegawaian-fe-9q1v` — laporan: seragamkan kartu, grafik statistik, dan org chart

**Depends on:** `kepegawaian-fe-pvw1`  
**Baca lengkap sebelum mulai:** plan (Keputusan, 1, 4, 5, 6, 7, 8), coding rules, dokumen desain, kedua skill antislop, `statistik-page-client.tsx`, seluruh komponen statistik (termasuk `statistik-table.tsx` sebagai acuan tanpa mengubahnya), `org-chart.tsx`, `org-chart-utils.ts`, `so-page-client.tsx`, `so-page-skeleton.tsx`, dan test terkait.

- [x] `bd show kepegawaian-fe-9q1v` lalu `bd update kepegawaian-fe-9q1v --claim`.
- [x] Baca lengkap file statistik, bagan, skeleton, dan test terkait; pastikan issue 4 sudah selesai.
- [x] Patuhi kepemilikan file: issue ini memiliki `statistik-page-client.tsx`, `statistik-pendidikan2-view.tsx`, `statistik-umur-view.tsx`, `statistik-bar-chart.tsx`, `statistik-pie-chart.tsx`, `org-chart.tsx`, `org-chart-utils.ts`, permukaan `SoChartSkeleton`, dan state halaman SO. Jangan mengubah `statistik-table.tsx`.
- [x] Seragamkan panel statistik/laporan: permukaan kartu token, radius/border standar, padding responsif, lebar minimum nol, judul kiri konsisten. Terapkan pada halaman/tampilan statistik, state halaman SO, dan `SoChartSkeleton`.
- [x] Atur grid grafik/tabel: satu kolom di bawah tablet, dua kolom seimbang di tablet, proporsi 7/5 di layar lebar; pie di bawah dengan pemisah; terapkan juga pada tampilan umur. Jangan mengubah `statistik-table.tsx`.
- [x] Perbaiki state halaman statistik: jangan kembalikan tampilan kosong saat data tidak ada; tambahkan state kosong, error dengan ikon + `Coba lagi` 44px yang memanggil `refetch` dari hook, dan loading dengan panel/kerangka + teks. Jangan mengubah query/hook.
- [x] Ganti semua warna grafik batang, legenda, dan pie dengan token grafik; verifikasi kontras dan pastikan warna selalu didampingi label/legenda.
- [x] Perbaiki grafik batang: tidak melebihi lebar halaman, gulir di wadah sendiri, hapus ukuran font sangat kecil, angka tabular, label aksesibel ringkasan, tooltip hanya pelengkap, elemen interaktif dapat dijangkau keyboard atau bukan satu-satunya cara melihat data.
- [x] Perbaiki grafik pie: lebar maksimal wadah, legenda terbaca, potong label panjang dengan judul, warna token, state kosong seragam.
- [x] Perbaiki tabel silang pendidikan di `statistik-pendidikan2-view.tsx` mengikuti pola tabel issue 4: ukuran teks, wadah gulir, header lengket, angka tabular, state kosong. Ubah label tombol menjadi `Simpan ke Excel`, ikon unduh sesuai, tinggi 44px, letakkan di header kartu, ekspor async memakai `Loader2`, teks `Menyiapkan Ekspor...`, dan tombol nonaktif; pertahankan endpoint dan perilaku ekspor.
- [x] Perbaiki bagan struktur organisasi: panel standar, toolbar membungkus, hapus border tebal, kontrol minimal 44px dengan focus ring, area bagan menyesuaikan viewport dengan batas minimum wajar, kontrol zoom/cari/ekspor/muat ulang dapat dijangkau keyboard, item dropdown ekspor minimal 44px untuk PDF/JPG/PNG/SVG.
- [x] Perbaiki isi node bagan dengan token tema, ukuran teks body/metadata yang sesuai, dan tinggi node agar teks tidak terpotong; pertahankan perilaku ekspor dan sanitasi.
- [x] Batas ekspor: issue ini hanya mengubah ekspor di `statistik-pendidikan2-view.tsx` dan dropdown `org-chart.tsx`; jangan mengubah ekspor halaman milik issue 2 dan jangan menambah endpoint/tombol ekspor baru.
- [x] Perbarui test statistik, bagan, state halaman SO, dan `SoChartSkeleton` yang terdampak. Jangan mengubah test tabel issue 4.
- [x] Jalankan pemeriksaan Biome, seluruh test Vitest, dan build produksi sampai lulus.
- [x] Perbarui status di file ini, lalu `bd close kepegawaian-fe-9q1v`.

### 6. `kepegawaian-fe-9x2j` — laporan: verifikasi akhir dan cek regresi tampilan

**Depends on:** `kepegawaian-fe-9q1v`  
**Baca lengkap sebelum mulai:** seluruh plan, coding rules, dokumen desain, kedua skill antislop, checklist ini, perubahan aktual seluruh file, dan status issue 1–5.

- [x] `bd show kepegawaian-fe-9x2j` lalu `bd update kepegawaian-fe-9x2j --claim`.
- [x] Pastikan issue 1–5 selesai di Beads dan status checklist sudah sesuai.
- [x] Jalankan pemeriksaan Biome, seluruh test Vitest, dan build produksi. Baseline 82 file test dan 422 test lulus; semua 87 file / 470 test lulus.
- [x] Periksa larangan: tidak ada warna literal baru di komponen laporan kecuali latar kanvas ekspor yang diizinkan, tidak ada ukuran font sangat kecil, tidak ada font monospace baru, tidak ada padding ganda, dan tidak ada perubahan `src/components/ui/*`.
- [x] Periksa batas scope dan kepemilikan: issue 1 hanya token/helper/warna grafik; issue 2 hanya shell/header/filter/ekspor halaman; issue 3 hanya URL-sync; issue 4 hanya tabel/`statistik-table.tsx`/tanggal; issue 5 hanya halaman dan tampilan statistik/grafik/bagan/state SO/ekspor di `statistik-pendidikan2-view.tsx` dan `org-chart.tsx`. Pastikan issue 5 tidak mengubah `statistik-table.tsx` dan issue 4 tidak mengubah file statistik milik issue 5.
- [x] Periksa batas ekspor: label `Simpan ke Excel`, ekspor halaman ditangani issue 2, ekspor pendidikan silang dan dropdown bagan ditangani issue 5, ekspor async memakai pola proses standar, tidak ada endpoint/tombol ekspor baru.
- [x] Periksa konsistensi perilaku: semua filter URL-sync dan tervalidasi; pasangan tanggal mutasi kosong sebagian/tidak valid/terbalik kembali ke default; draf mutasi mengikuti URL saat back/forward; tanggal DUK/DNP `dd.mm.yyyy` lewat helper di `src/lib/date.ts`; placeholder `—`; state loading/error/kosong seragam; helper issue 1 dipakai sesuai variasi; state halaman statistik dan SO memakai panel standar.
- [x] Review aksesibilitas dan responsif lewat kode dan test: target 44px, focus ring, error ikon + teks, label terhubung, tanpa overflow horizontal halaman, dan teks tidak terpotong pada zoom 200 persen.
- [x] Jika backend dan sesi tersedia, cek tampilan 375px, 640px, 768px, 1024px, dan 1440px pada mode terang dan gelap. Jika login mengembalikan 401, catat sebagai keterbatasan dan jangan mengklaim verifikasi visual sudah dilakukan. (Login backend mengembalikan 401 `Invalid credentials`; verifikasi visual tidak dilakukan dan dicatat sebagai keterbatasan.)
- [x] Buat issue baru untuk temuan di luar scope; jangan perbaiki tanpa persetujuan. (Tidak ada temuan di luar scope.)
- [x] Perbarui status di file ini, lalu `bd close kepegawaian-fe-9x2j`.

---

## Log status

- [x] 1. `kepegawaian-fe-f3ai` — token chart dan helper presentasional
- [x] 2. `kepegawaian-fe-lqqb` — shell, header, filter, dan ekspor halaman
- [x] 3. `kepegawaian-fe-69z1` — URL-sync filter kontrak, mutasi, dan so
- [x] 4. `kepegawaian-fe-pvw1` — tabel, state, dan tanggal DUK/DNP
- [x] 5. `kepegawaian-fe-9q1v` — kartu, grafik statistik, org chart, dan ekspor internal
- [x] 6. `kepegawaian-fe-9x2j` — verifikasi akhir dan cek regresi

> Catatan: centang checklist di atas dan ubah status tabel hanya setelah pekerjaan benar-benar selesai serta diverifikasi. Status resmi tetap di Beads (`bd`).
