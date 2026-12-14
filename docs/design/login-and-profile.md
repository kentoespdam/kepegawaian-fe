# Login Page & Profile Page

> **Muat modul ini untuk:** kerja halaman `/login` (brand panel datar + form) atau
> `/profil` (info akun + ganti password). Berisi §14 (login), §15 (profil).
> **Sumber:** CONTEXT §Login page/§Profile page. Alur auth/logout ada di [auth-proxy.md](./auth-proxy.md).

---

## 14. Login page (CONTEXT §Login page)

Two-column split.

```
┌──────────────────────────┬────────────────────────────────┐
│  (permukaan sidebar,     │        Masuk                    │
│   border pemisah)        │                                 │
│                          │  Email                          │
│   [logo]                 │  [___________________]          │
│   PERUMDAM               │  Password               👁      │
│   TIRTA SATRIA           │  [___________________]          │
│   Sistem Kepegawaian     │                                 │
│   "Melayani dengan       │  [  Masuk  ] (Tirta Blue)       │
│    Sepenuh Hati"         │  Butuh bantuan? Hubungi admin   │
│      ~45%                │            ~55%                 │
└──────────────────────────┴────────────────────────────────┘
```

- **Kiri = brand panel datar**: `bg-brand-panel` (petrol gelap) dengan teks
  `text-brand-panel-foreground`, teks sekunder `text-brand-panel-muted`, pemisah
  `border-r border-brand-panel-border`. Logo di kotak `bg-card` ber-border, tanpa gradient, glow,
  blur, atau bayangan. Isi: logo + "PERUMDAM TIRTA SATRIA" + nama sistem + motto. Daftar modul
  ("Setelah masuk") **tidak dipakai** — keputusan pengguna 2026-12-14: panel cukup sebagai penanda
  zona merek, keterangan fitur tidak perlu di layar login.
  **Rasio split ≈ 45:55** (brand : form) di desktop ≥1024px.
- **Kenapa bukan `bg-sidebar`:** kanvas form dan sidebar sama-sama krem, jadi batas zona nyaris tak
  terlihat. Satu bidang gelap membuat dua zona langsung terbaca. Terukur: teks 9.05:1, teks
  sekunder 7.94:1, beda panel ke kanvas 8.82:1.
- **Kanan = form card** (permukaan netral): email + password + satu tombol **Masuk** (Tirta Blue).
  **Tanpa** link signup, **tanpa** "lupa sandi" (di luar scope rilis 1). Validasi field inline;
  login gagal → satu error inline di atas tombol (JANGAN toast telanjang).
- **60:30:10:** panel biru = kolom ~30–40%, area form = 60% netral, tombol/ring = 10% aksen —
  biru terkurung di satu kolom.
- **Form elderly-first:** field besar high-contrast (label ≥15–16px, input ≥44px, focus ring
  jelas), spacing lega, password ada **reveal toggle (👁)**.
- **Help affordance:** baris tenang "Butuh bantuan? Hubungi admin" di bawah tombol, plus satu blok
  ber-border di bawah kartu form berisi keterangan kredensial yang dipakai
  (`@DEFAULT_EMAIL_DOMAIN` atau NIPAM; domain ditambahkan otomatis bila kosong). Nilai domain diambil
  dari env, bukan ditulis di teks.

### 14.1 Latar panel — datar, tanpa animasi

- Panel merek **tidak lagi memakai gradient hijau dan animasi air** (`@keyframes water` +
  `--animate-water` sudah dihapus dari `globals.css`). Alasannya: tema baru memisahkan zona dengan
  border dan satu langkah permukaan, bukan glow/gradient. Animasi latar juga mengganggu
  keterbacaan pengguna 30+.
- **DILARANG** `<canvas>`/requestAnimationFrame, particle lib, animated SVG/Lottie di halaman ini.
- Kolom form tetap diam sempurna (legibilitas).

### 14.2 Mobile

Brand panel menciut ke header ringkas (logo + nama, permukaan datar, lebih pendek) di atas
form; single column ~375px. Form tetap penuh & usable.

---

## 15. Profile page — `/profil` (CONTEXT §Profile page)

Ganti-password (dalam scope auth) di halaman **`/profil`**, dicapai dari item **"Profil"** di menu
pengguna top bar. Bukan dialog (butuh 3 field + validasi + state sukses/gagal → halaman penuh lebih
baik untuk lansia). **Dua kartu bertumpuk:**

- **Card 1 — "Informasi Akun" (read-only):** nama, email, peran — dari DAL `account.get()`
  (tanpa fetch tambah). Tak editable rilis 1 (akun dikelola admin/HR).
- **Card 2 — "Ganti Password" (form):** 3 field — password lama, password baru, konfirmasi baru —
  tiap-tiap **reveal toggle (👁)**. Panggil Appwrite `updatePassword(new, old)`. **Zod:** baru ≠
  lama, konfirmasi = baru, minimum length; error **inline** (grammar §10.3), JANGAN toast telanjang.
  Sukses → toast "Password berhasil diganti" + reset form. Tombol primer **Ganti Password**
  (Tirta Blue), kanan-bawah kartu.
- Field elderly-first (≥44px, label ≥15px, focus ring), single column label-on-top.
- **Migration note:** kelak bisa lipat ke modul `sistem`; dibangun standalone → relokasi, bukan rewrite.
