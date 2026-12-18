[ROUTE] Scope: 9 halaman laporan + komponen laporan + token | Risk: MEDIUM | Action: PLAN (read-only)

# Plan Optimasi Tampilan Modul Laporan

## Keputusan yang dikunci
- Tampilan memakai palet Evergreen/tanah liat di `src/app/globals.css`; checklist `antislop-human` dan `antislop-layoutmobile` jadi acuan.
- API, query, RBAC, kolom data, dan endpoint ekspor tidak berubah.
- Semua filter memakai URL-sync. `kontrak`, `mutasi`, dan `so` pindah dari state lokal ke query URL; halaman lain dipertahankan.
- DUK dan DNP tetap memakai format tanggal `dd.mm.yyyy`; laporan lain memakai format panjang Indonesia.
- Hanya token warna. Tanpa hex/oklch literal atau `text-[..px]` di komponen.
- **Batas scope issue:** issue 1 hanya token grafik, helper presentasional, dan warna literal grafik; issue 2 hanya shell/header/filter/ekspor yang dirender langsung oleh 9 client page laporan; issue 3 hanya URL-sync filter; issue 4 hanya tabel laporan, `statistik-table.tsx`, dan helper tanggal; issue 5 hanya halaman/tampilan statistik, grafik, bagan, state halaman SO, `SoChartSkeleton`, dan ekspor internal; issue 6 hanya verifikasi.
- **Kepemilikan file statistik:** issue 4 memiliki `src/components/laporan/statistik/statistik-table.tsx`. Issue 5 memiliki `statistik-page-client.tsx`, `statistik-pendidikan2-view.tsx`, `statistik-umur-view.tsx`, `statistik-bar-chart.tsx`, dan `statistik-pie-chart.tsx`. Issue 4 tidak boleh mengubah file milik issue 5; issue 5 tidak boleh mengubah `statistik-table.tsx`.
- **Batas ekspor:** issue 2 memiliki tombol/tautan ekspor yang dirender langsung oleh 9 client page laporan. Issue 5 memiliki tombol ekspor di `statistik-pendidikan2-view.tsx` dan dropdown ekspor di `org-chart.tsx`. Issue 1 hanya menyediakan helper presentasional; issue 3 dan 4 tidak mengubah ekspor.

## 1. Token, tipografi, permukaan
- `src/app/globals.css`: tambah `--chart-1..12` (light/dark) dan mapping `--color-chart-*` di `@theme inline`, diturunkan dari palet yang ada. Token lama tidak diubah.
- Ganti hardcode `CHART_COLORS` di `statistik/types.ts`, `fill`/legenda di `statistik-bar-chart.tsx`, dan pie chart dengan token chart. Di issue 1 ganti warna saja; jangan ubah layout, teks, tooltip, legenda, atau perilaku grafik. Latar putih kanvas ekspor `org-chart-export.ts` tetap.
- Isi/sel/tombol `text-sm` (16px); `text-xs` hanya metadata; hapus `text-[9px]`–`text-[11px]` dan `font-mono`; bobot maksimal `font-semibold`; angka `tabular-nums`.
- Panel: `rounded-lg border border-border bg-card`. Kontrol: `h-11 rounded-md border border-input bg-card px-3 text-sm`. Fokus: `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background`.
- Penerapan aturan tipografi, permukaan, dan kontrol ke halaman, tabel, panel, grafik, atau bagan dilakukan di issue 2, 4, dan 5; issue 1 hanya menerapkannya pada helper presentasional.

## 2. Shell dan header
- Hapus padding ganda di `kontrak` (`p-4 md:p-6`), `mutasi` (`p-4 sm:p-6`), dan `so-page-skeleton` (`p-4 md:p-6`). Root halaman: `min-w-0 space-y-5`. Di skeleton SO, issue 2 hanya menghapus padding; permukaan `SoChartSkeleton` dan state halaman SO dikerjakan issue 5.
- Header: judul `h1 text-2xl font-semibold` + deskripsi di kiri; toolbar filter/ekspor di kanan atau baris bawah. Mobile 1 kolom; `sm` wrap/2 kolom; `lg`/`xl` satu baris.
- Helper presentasional `src/components/laporan/laporan-ui.tsx` (issue 1): `LaporanPageHeader`, `LaporanFilterField` (select dan input teks/angka/tanggal), `LaporanTableState` (loading/error/kosong), dan `LaporanExportButton` (tautan unduh langsung dan aksi async). Tanpa state/query/efek; label default tombol ekspor `Simpan ke Excel`.

## 3. Filter, toolbar, URL-sync
- Semua filter di toolbar atas, di luar area scroll tabel. Label di atas kontrol, tanpa titik dua, `htmlFor`/`id` terhubung; mobile full-width, `sm:w-auto sm:min-w-44`.
- Hapus variasi `border-2`, `bg-secondary/70`, dan `focus:ring`; pakai kontrol dan fokus seragam. Pilihan filter tidak berubah; sumber state baru berpindah ke URL di issue 3.
- **URL-sync (issue 3):**
  - `kontrak`: param `filter` (`AKTIF`, `THIS_MONTH`, `GTE_1_MONTH`, `GTE_2_MONTH`, `GTE_3_MONTH`, `ENDED`), default `AKTIF`, validasi nilai. Select di toolbar menggantikan sidebar tombol.
  - `mutasi`: param `fromDate`, `toDate`, `jenisMutasi`; default awal tahun–hari ini, jenis kosong. `fromDate` dan `toDate` divalidasi sebagai satu pasangan: bila keduanya valid `YYYY-MM-DD` dan `fromDate <= toDate`, pakai keduanya; bila salah satu kosong, tidak valid, atau terbalik, pakai pasangan default awal tahun–hari ini. `jenisMutasi` diambil dari URL bila ada; bila tidak, kosong. Draft form tetap lokal; submit menulis URL; back/forward memulihkan filter dan draft memakai pola yang tidak melanggar larangan efek untuk state turunan.
  - `so`: param `maxLevel` (`2`, `5`, `6`, `7`), default `6`; nilai lain kembali ke `6`.
  - Semua memakai `useSearchParams` + `router.replace(`${pathname}?${params}`, { scroll: false })`, mempertahankan parameter lain, dan tidak memicu request ganda.
- Pemetaan field: `daftar-pensiun` Periode; `kenaikan-berkala` Periode + Jenis SK; `lepas-tanggungan-anak` Periode; `kontrak` Masa berlaku kontrak; `mutasi` Jenis Mutasi + Tanggal Efektif Dari/Sampai + Cari; `statistik` Jenis Laporan + Bulan/Tahun saat `pendidikan2`; `so` Tampilkan hingga; `dnp`/`duk` tanpa filter.
- Responsif: 1 kolom <`sm`; 2 kolom `sm`/`md`; satu baris `lg`; `min-w-0` pada anak grid/flex; toolbar tidak ikut scroll tabel. Form mutasi menjadi kartu toolbar `rounded-lg border border-border bg-card p-4`.

## 4. Ekspor
- Ekspor di kanan header/toolbar, tombol `default` Evergreen, `h-11`, `gap-2`, ikon `aria-hidden`.
- Label seragam `Simpan ke Excel`; async memakai `Loader2` + `Menyiapkan Ekspor...` + `disabled`; link sync tetap `<a>` dengan `buttonVariants`; ikon `FileDown`/`FileSpreadsheet`.
- **Batas ekspor:** issue 2 hanya mengubah ekspor yang dirender langsung oleh 9 client page laporan. Issue 5 mengubah tombol ekspor di `statistik-pendidikan2-view.tsx` dan dropdown ekspor di `org-chart.tsx`. Issue 2 tidak menyentuh dua ekspor internal itu; issue 5 tidak mengubah ekspor halaman milik issue 2. Issue 1 hanya menyediakan helper presentasional; issue 3 dan 4 tidak mengubah ekspor.
- `statistik-pendidikan2-view` (issue 5): `Export Excel` → `Simpan ke Excel`, ikon `FileDown`, `h-11`, di header kartu, ekspor async memakai `Loader2` + `Menyiapkan Ekspor...` + `disabled`; pertahankan endpoint dan perilaku ekspor.
- `org-chart` (issue 5): pertahankan dropdown `Ekspor` (PDF/JPG/PNG/SVG), samakan border/focus, target `h-11`, item dropdown `min-h-11`; pertahankan perilaku ekspor dan sanitasi.
- Tidak menambah endpoint/tombol ekspor baru untuk `kontrak`, `mutasi`, `so`, atau halaman lain.

## 5. Tabel, state, tanggal
- Wrapper `min-w-0 overflow-hidden rounded-lg border border-border bg-card`; scroll `max-h-[min(68vh,48rem)] overflow-auto`; `table w-full border-collapse text-sm`; `thead sticky top-0 z-10 bg-muted` solid; zebra `even:bg-muted/40`; hover `hover:bg-accent/60`; sel `px-3 py-3`, baris ≥44px; header metadata `text-xs font-semibold`; angka `tabular-nums`; placeholder seragam `—`.
- **Kepemilikan tabel statistik:** issue 4 memiliki seluruh tabel laporan dan `src/components/laporan/statistik/statistik-table.tsx`. Issue 5 memiliki `statistik-pendidikan2-view.tsx`; tabel silang pendidikan di file itu memakai pola tabel, ukuran teks, wadah gulir, header lengket, angka tabular, dan state kosong yang sama dengan `statistik-table.tsx`. Issue 4 tidak mengubah `statistik-pendidikan2-view.tsx`; issue 5 tidak mengubah `statistik-table.tsx`.
- **Tanggal (issue 4):** helper bersama di `src/lib/date.ts` untuk DUK/DNP menghasilkan `dd.mm.yyyy` dengan validasi tanggal; semua kolom tanggal DUK/DNP memakai helper ini, fallback `—`. Laporan lain memakai helper format panjang Indonesia. Hapus tanggal mentah dan campuran `-`/`—`.
- `daftar-pensiun` & `kenaikan-berkala`: pertahankan header formal bertingkat; samakan shell, state, dan placeholder.
- `lepas-tanggungan-anak`: samakan shell, zebra, sticky, state, dan format tanggal.
- `kontrak` & `mutasi`: tabel full-width dengan shell standar, sticky, dan max-height standar. `dnp`/`duk`: ganti `text-xs`/`font-mono`/`text-[10px]` menjadi `text-sm`/`text-xs` metadata + `tabular-nums`; `max-h-150` → max-height standar; tambah sticky header.
- `statistik-table` (issue 4): sel `text-sm`, header `text-xs`, wrapper scroll, state kosong sama. `statistik-pendidikan2-view` (issue 5): pola tabel dan state kosong yang sama.
- State via `LaporanTableState`: loading = teks `Memuat ...` + skeleton baris CSS + `aria-busy`; error = ikon `AlertCircle` + pesan + `Coba lagi` (`h-11`, memanggil `refetch`) + `role="alert"`; empty = teks spesifik; data lama tetap `opacity-60`. Gagal muat tidak memakai toast. State tabel dikerjakan issue 4.
- `statistik-page-client` (issue 5): ganti `!data ? null` dengan empty state; error memakai ikon + `Coba lagi` yang memanggil `refetch` dari hook yang sudah ada; loading memakai panel/skeleton dengan teks. Jangan mengubah query/hook.

## 6. Kartu, grafik, org chart
- Panel statistik/laporan (issue 5): `rounded-lg border border-border bg-card p-4 sm:p-5 min-w-0`; judul kiri dan konsisten. Terapkan pada `statistik-page-client.tsx`, `statistik-umur-view.tsx`, `statistik-pendidikan2-view.tsx`, state halaman SO, dan `SoChartSkeleton` di `so-page-skeleton.tsx`.
- Grid chart/tabel: 1 kolom <`md`; 2 kolom `md`–`lg`; `xl` 7/5. Pie di bawah dengan `border-t pt-4/5`. `statistik-umur-view` memakai pola sama. Jangan mengubah `statistik-table.tsx`.
- `statistik-bar-chart`: `min-w-0`, SVG dalam `overflow-x-auto`; hapus font 9–11px, pakai `text-xs`; warna `var(--chart-*)`; tooltip hanya enhancement karena nilai ada di tabel/legenda; tambah `aria-label` ringkasan dan dukungan fokus/tap.
- `statistik-pie-chart`: `max-w-full h-auto`, legenda terbaca, truncate + `title`, warna token, empty state seragam.
- `org-chart`: panel `rounded-lg`; toolbar wrap; hapus `border-2`; kontrol `size-11`/`min-h-11` + focus ring; area bagan `h-[min(70vh,40rem)] min-h-[26rem]`; `renderNodeContent` memakai token dan teks 16px/12px; sesuaikan tinggi node; zoom/cari/ekspor/muat ulang dapat dijangkau keyboard; item dropdown ekspor `min-h-11`.
- State halaman SO dan permukaan `SoChartSkeleton` (issue 5) memakai panel dan pola state yang sama; issue 2 hanya menghapus padding ganda skeleton SO.
- Kontras chart/segmen diverifikasi dan selalu didampingi label/legenda.

## 7. File dan test
- **Issue 1:** `src/app/globals.css`, `src/components/laporan/laporan-ui.tsx` (baru), pewarnaan grafik di `src/components/laporan/statistik/{types.ts,statistik-bar-chart.tsx,statistik-pie-chart.tsx}`. `org-chart-export.ts` tidak diubah.
- **Issue 2:** shell/header/filter/ekspor pada 9 client page laporan; padding ganda di `so/so-page-skeleton.tsx`. Tidak mengubah `statistik-pendidikan2-view.tsx` atau `org-chart.tsx`.
- **Issue 3:** logika URL dan helper filter pada `kontrak`, `mutasi`, `so`, hook terkait, dan test URL-sync.
- **Issue 4:** tabel laporan, `src/components/laporan/statistik/statistik-table.tsx`, helper tanggal di `src/lib/date.ts`, dan test terkait. Tidak mengubah `statistik-page-client.tsx`, `statistik-pendidikan2-view.tsx`, `statistik-umur-view.tsx`, grafik, bagan, atau ekspor.
- **Issue 5:** `statistik-page-client.tsx`, `statistik-pendidikan2-view.tsx`, `statistik-umur-view.tsx`, `statistik-bar-chart.tsx`, `statistik-pie-chart.tsx`, `org-chart.tsx`, `org-chart-utils.ts`, permukaan `SoChartSkeleton` di `so/so-page-skeleton.tsx`, state halaman SO di `so/so-page-client.tsx`, serta ekspor di `statistik-pendidikan2-view.tsx` dan `org-chart.tsx`. Tidak mengubah `statistik-table.tsx`.
- **Issue 6:** verifikasi akhir semua file, batas scope, kepemilikan file, dan batas ekspor.
- Test terdampak: test helper presentasional (variasi tautan/async, state, aksesibilitas), label ekspor halaman dan pendidikan silang, helper tanggal dan format DUK/DNP, state tabel/halaman statistik/SO, serta test URL-sync. Mock `next/navigation` untuk `kontrak`, `mutasi`, `so`; verifikasi baca param, default, nilai invalid, pasangan tanggal mutasi kosong sebagian/terbalik, back/forward, dan `router.replace`. Test RBAC/API tidak diubah.

## 8. Urutan dan verifikasi
1. Issue 1 (`kepegawaian-fe-f3ai`): token + helper presentasional + warna grafik.
2. Issue 2 (`kepegawaian-fe-lqqb`): shell/header/filter/ekspor halaman.
3. Issue 3 (`kepegawaian-fe-69z1`): URL-sync filter kontrak, mutasi, dan so.
4. Issue 4 (`kepegawaian-fe-pvw1`): tabel + state tabel + format tanggal DUK/DNP.
5. Issue 5 (`kepegawaian-fe-9q1v`): kartu/grafik/statistik/org chart + state dan ekspor internal.
6. Issue 6 (`kepegawaian-fe-9x2j`): verifikasi akhir dan cek regresi.
- Setiap issue menjalankan `bunx biome check`, `bun run test`, dan `bun run build` sampai lulus. Baseline 82 file / 422 test lulus.
- Cek responsif bila backend tersedia: 375px, 640px, 768px, 1024px, 1440px; tanpa horizontal scroll halaman, target ≥44px, focus ring terlihat, teks tidak terpotong saat zoom 200%, keyboard menjangkau semua kontrol; cek light dan dark.
- Login backend saat ini 401 `Invalid credentials`; verifikasi visual berbasis login belum bisa dilakukan. Gunakan component test + build, lalu review visual manual setelah backend tersedia.
