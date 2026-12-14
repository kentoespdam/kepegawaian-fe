# Pemilihan Warna Antarmuka Aplikasi Kepegawaian — Dasar & Justifikasi

**Untuk:** Pengajuan & alasan pemilihan warna ke atasan
**Aplikasi:** Sistem Kepegawaian — Perumdam Tirta Satria
**Tanggal:** 2026-07-06 (diperbarui 2026-07-17, 2026-12-14)
**Status:** Usulan untuk disetujui — **implementasi dev: Evergreen (hijau)**

---

## 1. Ringkasan Eksekutif

Kami mengusulkan skema warna antarmuka yang **bukan sekadar pilihan estetika**, melainkan
keputusan **fungsional berbasis riset**. Alasan utamanya: **± 70% pengguna aplikasi ini adalah
pegawai berusia lanjut (orang tua).** Mata yang menua memiliki keterbatasan fisiologis yang nyata
(dijelaskan di bawah), sehingga kontras dan keterbacaan menjadi **kebutuhan operasional** — bukan
hanya soal "bagus dipandang". Skema yang salah membuat pegawai cepat lelah, salah input, dan
lambat bekerja; skema yang tepat menurunkan kelelahan mata dan kesalahan.

Kami mengusulkan identitas **Tirta Blue** (biru khas air/PDAM) sebagai warna utama merek, namun
menempatkannya secara cerdas — sebagai **aksen**, bukan sebagai warna teks kecil — sesuai temuan
riset tentang mata lansia. Sementara menunggu persetujuan, implementasi dev memakai
**Evergreen (hijau pinus)** sebagai aksen sementara (lihat §4 — 10% Aksen).

Prinsip penataan: **aturan 60:30:10** (60% warna dasar/kanvas, 30% warna pendukung/struktur,
10% warna aksen) — standar desain profesional untuk komposisi yang tenang dan tidak melelahkan.

---

## 2. Mengapa Warna Penting untuk Pengguna Lansia (Dasar Fisiologis)

Temuan dari literatur kesehatan mata dan aksesibilitas:

1. **Lensa mata menguning seiring usia.** Lensa yang menua menyerap lebih banyak cahaya **biru**.
   Akibatnya warna biru terlihat lebih redup dan **kemampuan membedakan warna pada sumbu
   biru–hijau menurun** lebih cepat dibanding sumbu merah–hijau. → *Kita tidak boleh mengandalkan
   perbedaan biru vs hijau untuk menyampaikan informasi penting.*

2. **Mata tua menerima jauh lebih sedikit cahaya.** Retina orang berusia 60 tahun menerima
   sekitar **sepertiga** cahaya dibanding orang berusia 20 tahun. → *Teks harus berkontras tinggi;
   abu-abu pucat yang "estetik" justru tidak terbaca.*

3. **Silau (glare) meningkat.** Putih murni yang sangat terang di area luas menyilaukan dan
   melelahkan. → *Kanvas memakai putih-hangat (off-white), bukan putih murni menyala.*

4. **Saturasi tinggi di area luas melelahkan, tetapi teks butuh kontras tinggi.** Maka: warna
   berjenuh-rendah untuk area besar (dinding/latar), warna kuat hanya untuk aksen kecil, dan
   kontras tinggi khusus untuk teks. Ini persis yang dijembatani oleh aturan 60:30:10.

**Kesimpulan riset:** struktur 60:30:10 tetap dipertahankan, tetapi **nilai warnanya disetel**
menjadi lebih hangat dan berkontras lebih tinggi ("A-refined") agar ramah mata lansia.

---

## 3. Standar Aksesibilitas yang Kami Ikuti (WCAG)

Kami menyelaraskan pilihan warna dengan pedoman **WCAG** (standar aksesibilitas web internasional):

| Kriteria | Isi | Target kami |
|----------|-----|-------------|
| SC 1.4.3 (AA) | Kontras teks minimal **4.5:1** | Wajib lulus untuk semua teks |
| SC 1.4.6 (AAA) | Kontras teks tinggi **7:1** | Target untuk teks utama |
| SC 1.4.1 | **Jangan bergantung pada warna saja** | Status selalu + ikon/teks |
| SC 1.4.4 | Teks dapat diperbesar | Ukuran font dasar ≥ 15–16px |

Poin **1.4.1** sangat penting bagi kita: karena mata lansia lemah membedakan biru–hijau, setiap
status (mis. tingkat sanksi Ringan/Sedang/Berat, berhasil/gagal) **selalu** ditandai dengan
**ikon + teks**, tidak hanya dengan warna.

---

## 4. Skema Warna yang Diusulkan (60:30:10 "A-refined")

Nilai warna ditulis dalam format **OKLCH** (ruang warna modern yang lebih presisi secara persepsi).
Angka teknis disertakan untuk tim pengembang; yang penting bagi persetujuan adalah **maksud** tiap warna.

### 60% — Kanvas / Latar utama
- **Usulan: Off-white hangat**, bukan putih menyala: `oklch(0.99 0.008 85)`
- **Implementasi dev:** Abu-abu kebiruan netral `oklch(0.94 0.005 250)` (~#EDEFF2) — latar
  sengaja digelapkan agar card putih 'mengambang' memberikan elevation visual jelas.
- *Alasan:* mengurangi silau untuk mata lansia; terasa bersih namun tidak melelahkan.

  > **Catatan:** Nilai implementasi berbeda dari usulan dan bersifat sementara — akan
  > diselaraskan saat palet final disetujui.

### 30% — Struktur (sidebar, kartu, header tabel, panel)
- **Netral hangat**: `oklch(0.965 0.006 85)`
- **Garis/border dinaikkan kontrasnya**: `oklch(0.86 0.008 85)`
- *Alasan:* garis tabel, striping baris, dan pemisah harus terlihat jelas — bukan pastel samar
  yang menyatu di mata yang lelah.

### 10% — Aksen (identitas merek)
- **Usulan: Tirta Blue**: `oklch(0.55 0.13 235)` — untuk tombol utama, item aktif, dan cincin fokus.
- **Implementasi dev: Evergreen (hijau pinus)**: `oklch(0.48 0.09 158)` — dipakai sementara
  menunggu persetujuan palet final.
- *Alasan:* mempertahankan identitas air/PDAM. Karena hanya dipakai di area kecil, biru pekat
  justru aman dan menarik perhatian ke aksi penting. **Tidak** dipakai untuk teks kecil di atas putih.

  > **Catatan:** Jika Tirta Blue disetujui, implementasi akan mengganti `--primary` dan `--ring`
  > ke nilai biru. Semua komponen menggunakan token CSS — perubahan cukup di `globals.css`, nol
  > perubahan komponen.

### Teks — kontras tinggi (bukan abu pucat)
- **Teks utama**: `oklch(0.22 0.01 260)` — target AAA ≥ 7:1.
- **Teks sekunder**: `oklch(0.42 0.01 260)` — tetap ≥ 4.5:1, dinaikkan dari abu pucat.

### Warna status (selalu + ikon/teks, tidak mengandalkan biru↔hijau)
- **Merah (bahaya/hapus)**: `oklch(0.52 0.20 25)`
- **Hijau/Teal (berhasil)**: `oklch(0.52 0.1 195)` — digeser ke teal agar tak tertukar dengan biru
  (usulan awal: `oklch(0.50 0.15 150)`).
- **Amber (peringatan)**: `oklch(0.68 0.15 75)`

---

## 4.1 Penyesuaian 2026-12-14 — hover netral, aktif satu penanda

**Masalah.** `--sidebar-accent` hijau `oklch(0.87 0.045 158)` dipakai untuk hover **dan** status
aktif. Akibatnya setiap baris yang disentuh berubah hijau, dan halaman aktif memakai tiga sinyal
sekaligus (latar hijau + garis kiri hijau + teks hijau). Teks `--primary` di atas tint itu hanya
sekitar **3.4:1**, di bawah 4.5:1 untuk teks 16px — jadi penanda itu juga gagal kontras.

**Sudah diimplementasi** (`src/app/globals.css`, `src/components/app-shell.tsx`):

| Token | Sebelum | Sesudah |
|---|---|---|
| `--sidebar-accent` (hover) | `oklch(0.87 0.045 158)` | `oklch(0.872 0.014 82)` — hangat netral; dark `oklch(0.245 0.012 160)` |
| `--sidebar-active` (baris aktif) | — | `oklch(0.85 0.018 82)` — dua langkah lebih gelap, **tanpa hijau**; dark `oklch(0.285 0.014 160)` |

- Baris entitas aktif: latar `--sidebar-active` + `font-semibold` + `aria-current="page"`, teks
  tetap `--sidebar-foreground` (kontras tinggi, bukan hijau).
- **Revisi 2026-12-14 (umpan balik “warna terlalu mencolok”).** Tint Evergreen pada baris aktif
  dihapus. Di dalam sidebar hangat, tint hijau terbaca sebagai tempelan warna asing. Baris aktif
  sekarang dua langkah lebih gelap dari sidebar dengan hue yang sama. Hijau tinggal di satu bar
  3px pada modul aktif dan di tombol utama.
- Baris modul aktif: **hanya** bar kiri 3px `--primary`. Ikon modul tetap netral, karena tint +
  ikon hijau + bar sekaligus terlihat mencolok (umpan balik pengguna 2026-12-14). Bar disembunyikan
  saat collapsed.
- Top bar memakai `--background`, bukan `--card`, agar hanya satu permukaan terang di layar.
- `SidebarMenuSubButton` tidak lagi menerima prop `isActive`, jadi tidak memasang `data-active`
  bawaan primitif. Status aktif dibaca dari `aria-current="page"` lewat kelas
  `aria-[current=page]:…` di `app-shell.tsx`. Primitif `src/components/ui/sidebar.tsx` tidak
  disentuh (vendor code).

**Hasil:** Evergreen tinggal di aksi utama, focus ring, ikon modul aktif, dan bar penanda. Hover
kembali netral. Rincian token ada di [visual-foundation.md](./visual-foundation.md) §1.1.1.

## 4.2 Variasi warna berlapis — bukan monokrome, tetap tenang

> **Status:** diimplementasi 2026-12-14 pada `src/app/globals.css` dan `src/components/app-shell.tsx`.
> Tidak ada halaman yang diubah. Angka kontras di bawah diukur dari nilai OKLCH dengan rumus
> WCAG 2 (luminance relatif), bukan perkiraan.

**Keluhan pengguna:** tampilan terasa monokrome. Riset menunjukkan penyebabnya bukan jumlah hue,
melainkan **jarak nilai antar-permukaan** yang terlalu rapat (kanvas 0.94 vs sidebar 0.92).

**Temuan riset (2026-12-14):**

1. Mata 30+ mulai mengalami penurunan. Lensa menguning sehingga cahaya biru tersaring. Kemampuan
   membedakan **pasangan biru–hijau dan pastel biru-hijau** turun paling cepat, sedangkan warna
   hangat (merah, jingga, kuning) bertahan lebih lama. Saran sumber: pakai warna lebih kaya,
   hindari pastel bersebelahan, tambahkan petunjuk non-warna.
2. Target kontras resmi tetap **WCAG 2.2**: teks normal 4.5:1, teks besar dan komponen 3:1, AAA 7:1.
   APCA belum menjadi standar; draf WCAG 3 September 2026 menyebut metode kontrasnya belum ditetapkan.
3. "Tidak monokrome" tidak berarti banyak hue. Aturan **60:30:10** menetapkan palet sehat 3–5 warna.
   Carbon (IBM): netral dominan dengan beda nilai untuk memisahkan zona, satu warna aksi inti,
   warna lain dipakai hemat. Apple HIG: warna hanya untuk status dan aksi utama. Atlassian:
   pisahkan **accent** (tanpa makna) dari **semantic** (info/peringatan/sukses).

**Palet terpasang:**

| Lapisan | Sebelum | Sesudah | Alasan |
|---|---|---|---|
| Kanvas | `oklch(0.94 0.008 85)` | `oklch(0.955 0.012 85)` | Lebih terang, tetap hangat |
| Sidebar (30%) | `oklch(0.92 0.01 85)` | `oklch(0.895 0.016 82)` | Lebih gelap **dan** lebih hangat → zona terbaca |
| Border | `oklch(0.8 0.012 85)` | `oklch(0.78 0.014 85)` | Garis tabel lebih tegas |
| Muted / header tabel | `oklch(0.95 0.01 85)` | `oklch(0.935 0.02 85)` | Tabel tidak terasa abu mati |
| Aksen pendukung (baru) | — | `oklch(0.52 0.10 45)` (tanah liat) + `--support-surface` | Label konteks, mis. modul di breadcrumb |

Jumlah hue tetap: 2 brand (Evergreen + tanah liat) + 3 semantik (merah, amber, teal). Yang berubah
adalah pembagian area, bukan jumlah warna.

**Hasil ukur kontras (WCAG 2, rumus luminan):**

| Pasangan | Light | Dark | Ambang |
|---|---|---|---|
| Teks utama / kanvas | 15.18:1 | 16.36:1 | ≥7:1 AAA |
| Teks sekunder / kanvas | 8.78:1 | 8.41:1 | ≥4.5:1 |
| Teks sekunder / muted | 8.27:1 | — | ≥4.5:1 |
| Teks sidebar / sidebar | 9.95:1 | 10.70:1 | ≥4.5:1 |
| Teks sidebar / hover | 9.20:1 | 8.90:1 | ≥4.5:1 |
| Teks sidebar / baris aktif | 8.62:1 | 8.46:1 | ≥4.5:1 |
| Tanah liat / kanvas | 5.03:1 | 7.86:1 | ≥4.5:1 |
| Evergreen / baris aktif | 3.95:1 | — | ≥3:1 (UI) |

Semua pasangan lolos. Angka diukur sekali pakai dengan skrip konversi OKLCH → luminan relatif
(sementara, tidak di-commit). Ulangi pengukuran setiap kali nilai token berubah.

**Dilarang:** pastel biru-hijau bersebelahan sebagai pembeda; status hanya dengan warna; abu pucat
untuk teks sekunder; gradien dan glow dekoratif.

**Catatan operasional:** Turbopack pernah menyajikan CSS lama setelah `globals.css` diubah (token
baru tidak muncul di browser). Kalau itu terjadi, hentikan dev server, hapus `.next/dev`, lalu
jalankan ulang. Jangan menyimpulkan warna belum berubah sebelum memeriksa token terhitung
di browser.

---

## 5. Manfaat yang Diharapkan

- **Lebih sedikit kelelahan mata** bagi pegawai senior selama bekerja seharian.
- **Lebih sedikit kesalahan input** karena teks & garis terbaca jelas.
- **Kepatuhan standar aksesibilitas** (WCAG) — nilai tambah bagi instansi pemerintah/perumda.
- **Identitas merek terjaga** — Tirta Blue tetap menjadi warna khas aplikasi.
- **Mode gelap sudah aktif** — `.dark` token terisi, toggle via `next-themes` di UserMenu.
  Warna dark mode akan menyesuaikan saat light theme final disetujui.

---

## 6. Sumber Rujukan

- W3C Web Accessibility Initiative (WAI) — *Developing Web Content for Older People / WCAG & aging.*
- National Institutes of Health (NIH) — *The Aging Eye* (perubahan lensa & sensitivitas cahaya).
- Sherwin-Williams — *Color and the Aging Eye* (persepsi warna pada lansia).
- *Elderly-Centric Chromatics* (Taylor & Francis) — riset warna untuk populasi lanjut usia.
- Vispero / TPGi — *Ageism in Design / accessibility for older users.*
- Bureau of Internet Accessibility (BOIA) — *Creating Accessible Content for Older Adults.*
- Salesforce UX (Medium) — praktik kontras & keterbacaan.
- WCAG 2.1 — Success Criteria 1.4.1, 1.4.3, 1.4.4, 1.4.6.
- WCAG 2.2 — SC 1.4.3 dan 1.4.11 (normatif). https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- Status APCA vs WCAG 2 (2026) — https://accessibility.build/guides/apca-vs-wcag-contrast ; draf WCAG 3 (Sep 2026) — https://w3.org/TR/wcag-3.0/
- NN/g — *Using Color to Enhance Your Design* (aturan 60:30:10) — https://www.nngroup.com/articles/color-enhance-design
- Adobe — *Common color theory mistakes* (palet 3–5 warna) — https://www.adobe.com/express/learn/blog/common-color-theory-mistakes
- IBM Carbon — *Color overview* (netral dominan + satu warna aksi) — https://www.carbondesignsystem.com/building-blocks/foundations/color/overview
- Apple HIG — *Color* (warna hanya untuk status dan aksi utama) — https://developer.apple.com/design/human-interface-guidelines/foundations/color
- Atlassian Design — *Accents* (accent vs semantic) — https://atlassian.design/foundations/color/accents
- *Design Principles to Accommodate Older Adults* (PMC4777049) — https://pmc.ncbi.nlm.nih.gov/articles/PMC4777049
- Pemodelan penurunan penglihatan warna terkait usia (2026) — https://assets-eu.researchsquare.com/files/rs-10386844/v1_covered_1145429f-4e64-4b2d-b4f4-328c39f6b56e.pdf

---

*Catatan teknis: nilai OKLCH di atas adalah baseline usulan. Implementasi dev saat ini memakai
nilai yang berbeda (lihat §4 — sub-bagian 60% Kanvas & 10% Aksen). Semua nilai — baik usulan
maupun implementasi — wajib lolos gate kontras (AA ≥ 4.5:1, target AAA ≥ 7:1 untuk teks utama).
Palet final diformalkan setelah pengajuan disetujui.*
