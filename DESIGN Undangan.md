# Wildan & Shofia — Design System & Spesifikasi UI (Web Undangan)

## 1. Ringkasan Proyek & Arah Visual

| Atribut | Nilai |
| --- | --- |
| **File Sumber** | `Web Undangan.figcraft` (format `figcraft v1`) |
| **Halaman Kanvas** | `Undangan • Green & Gold` |
| **Cakupan Desain** | 13 frame, 4 komponen utama, 2 alur prototipe (`00 • Buka undangan` & `Flow 1`), 3 aset gambar tertanam |
| **Pasangan** | Wildan & Shofia (monogram `WS` / kaligrafi Arab `ولدان صفيا`) |
| **Tanggal Acara** | Selasa, `05 · 01 · 2027` (`5 Januari 2027`) |
| **Gaya Bahasa UI** | Campuran Bahasa Indonesia untuk alur tamu, doa, RSVP, buku tamu, dan admin; serta Bahasa Inggris untuk label editorial (`WE’RE GETTING MARRIED`, `THE BIG DAY`, `CEREMONY`, `RECEPTION`, `VIEW LOCATION`, `TIMELINE`). |

### Konsep Visual
Undangan pernikahan digital Islami bergaya **editorial luxury** dengan kontras tinggi antara hijau emerald gelap (`#192C27`), kertas ivory hangat (`#EFE8DE` / `#FAF6ED`), dan aksen emas foil (`#D7B574` / `#DFCD9D`). Ciri khas utamanya meliputi:

- **Pembuka Islami & Monogram**: Lafadz Basmalah (`بسم الله الر حمن الرحيم`) di puncak Cover dan monogram kaligrafi Arab emas melingkar (`ولدان صفيا`) di dalam bingkai *laurel wreath*.
- **Ilustrasi Pasangan Islami**: Ilustrasi *faceless* pengantin pria berjas hitam dan pengantin wanita bercadar/niqab hitam beraksen bordir emas dengan lengkungan bunga mawar putih dan latar emerald, dibaurkan halus (*edge fade*) ke background `#192C27`.
- **Ornamen Geometris & Botani**: Bintang delapan sudut (*Rub el Hizb*) emas di sudut kartu, garis pembatas berintan (*diamond divider*), tangkai daun emas (*Gold sprig*), serta bingkai garis tipis emas (*foil edge*).
- **Pengalaman Amplop Interaktif**: Amplop hijau emerald berlapis gradien realistis yang ditutup segel lilin emas metalik berinisial `WS` — dipakai baik pada pembuka undangan personal maupun kartu konfirmasi kehadiran (`RSVP`).

---

## 2. Sistem Warna (Color Tokens & Gradients)

### 2.1 Surface & Background

| Token | Hex | Opacity | Penggunaan |
| --- | --- | --- | --- |
| `--color-emerald-deep` | `#192C27` | `100%` | Background utama `01 / Cover`, `Pembuka 01–03`, `RSVP 01–04`, `Lokasi 01–02`, `03 / Komentar Tamu`, panel bawah `02 / The big day`, dan header `Admin / Kehadiran tamu`. |
| `--color-emerald-medallion` | `#192F29` | `100%` | Fill tombol `VIEW LOCATION` dan lingkaran medali ikon pada `Ceremony`, `Reception`, dan `Timeline`. |
| `--color-dark-pine` | `#263F37` | `100%` | Background input nama dan textarea pesan di `03 / Komentar Tamu`. |
| `--color-ivory-parchment` | `#EFE8DE` | `100%` | Background panel atas `02 / The big day` (`THE BIG DAY`, `CEREMONY`, `RECEPTION`, `TIMELINE`). |
| `--color-warm-cream` | `#FAF6ED` | `100%` | Kanvas `Admin / Kehadiran tamu`, interior kartu `Surat` (RSVP & Pembuka), input `Kolom nama`, pill `Tidak hadir`, dan warna teks utama di atas gelap. |
| `--color-map-paper` | `#EBE5D5` | `100%` | Background kartu peta ilustratif di `Lokasi 01` & `Lokasi 02`. |
| `--color-envelope-shadow` | `#081512` | `100%` | Bayangan kotak di belakang amplop (`Bayangan`, radius `12px`). |
| `--color-seal-shadow` | `#091D18` | `100%` | Lingkaran bayangan dasar segel lilin (`Segel 0`, `70×70px`). |

### 2.2 Gold & Foil Accents

| Token | Hex | Opacity | Penggunaan |
| --- | --- | --- | --- |
| `--color-gold-champagne` | `#DFCD9D` | `100%` / `40%` / `33%` | Foil border Cover (`2px`), teks Basmalah, label `D O A   P E R N I K A H A N`, script `Aamiin`, CTA `Buka undangan` & `Kirim ucapan`, eyebrow `B U K U   T A M U` & `A D M I N    /    R S V P`, avatar `R` & nama pengirim ucapan, ikon gembok Admin; `40%` untuk border input & tombol komentar tamu; `33%` untuk garis pemisah ucapan tamu. |
| `--color-gold-antique` | `#D7B574` | `100%` / `83%` | Stroke bingkai amplop/surat/input/pill, teks eyebrow nama pasangan (`W I L D A N & S H O F I A`), tanggal `05 · 01 · 2027`, teks `Membuka Google Maps…`, pusat pin peta; `83%` untuk bintang sudut Cover (`95×95`) dan pemisah intan doa. |
| `--color-gold-warm-date` | `#EAD5AA` | `100%` | Tanggal hero `05 · 01 · 2027` di `01 / Cover`. |
| `--color-gold-hairline` | `#CCAE78` | `100%` | Garis horizontal Cover, outline hati (`Heart / Outline`), stroke ring luar & dalam medali ikon, stroke tombol `VIEW LOCATION`, fill pemisah intan (`Pemisah / Intan`), stroke `Olive wreath`. |
| `--color-gold-deep-ornament` | `#A88A57` | `100%` | Stroke tangkai `Gold sprig`, stroke bintang sudut pada panel ivory (`78×78`), dan stroke `Pemisah / Intan`. |
| `--color-gold-sprig-leaf` | `#D4BA8B` | `100%` | Fill enam daun pada komponen `Ornament / Gold sprig`. |
| `--color-gold-laurel-fill` | `#B0955A` | `47%` | Fill daun *laurel* di samping monogram Cover (dengan stroke `#CCB078`, `0.8px`). |
| `--color-gold-laurel-stroke` | `#CCB078` | `100%` | Stroke daun *laurel* di `Initials & olive branches`. |
| `--color-gold-icon` | `#F5D9A2` | `100%` | Stroke ikon vektor di dalam medali (`Masjid`, `Jamuan`, `Keluarga`, `Rumah keluarga`). |
| `--color-wax-monogram` | `#523616` | `100%` | Warna monogram `WS` di tengah segel lilin emas. |
| `--color-wax-ring` | `#805321` | `100%` | Stroke ring dalam segel lilin (`Segel 2`). |

### 2.3 Text & Neutral

| Token | Hex | Opacity | Penggunaan |
| --- | --- | --- | --- |
| `--color-text-on-dark` | `#FAF6ED` | `100%` | Teks utama di atas `#192C27` (nama pasangan, judul layar, isi doa, pesan ucapan, hint amplop, label tombol `VIEW LOCATION`, pill `Hadir`). |
| `--color-text-charcoal` | `#38342D` | `100%` | Teks utama di atas panel ivory `#EFE8DE` (`THE BIG DAY`, `CEREMONY`, `RECEPTION`, `TIMELINE`, jam, dan lokasi). |
| `--color-text-on-light` | `#192C27` | `100%` | Teks utama di atas `#FAF6ED` dan `#DFCD9D` (judul/isi kartu `Surat`, teks tombol `Buka undangan` / `Kirim ucapan`, angka & nama tamu Admin). |
| `--color-text-muted-sage` | `#C0CDC5` | `100%` | Teks bantu, placeholder input, dan penghitung karakter `0 / 300` di `03 / Komentar Tamu`. |
| `--color-text-placeholder-ivory` | `#706855` | `100%` | Placeholder `Tulis nama Anda` pada input form `RSVP`. |
| `--color-text-secondary-admin` | `#52665E` | `100%` | Persentase (`67%`, `33%`), jumlah jawaban (`6 jawaban`), dan footer catatan data contoh pada `Admin / Kehadiran tamu`. |
| `--color-divider-admin` | `#DED9CA` | `100%` | Garis pemisah horizontal (`1px`) antar baris daftar tamu Admin. |
| `--color-divider-ivory` | `#D0C4AD` | `100%` | Garis pemisah horizontal (`1px`) antar bagian di `02 / The big day`. |
| `--color-timeline-line` | `#BCA57B` | `100%` | Garis vertikal (`1px`, tinggi `370px`) penghubung titik `Timeline`. |
| `--color-border-champagne` | `#FAF6E4` | `100%` | Border luar `1.6px` pada frame `02 / The big day`. |

### 2.4 Semantic, Admin & Map Tokens

| Token | Hex | Penggunaan |
| --- | --- | --- |
| `--color-status-present-bg` | `#D8E7DC` | Background kartu ringkasan & badge `Hadir` di `Admin / Kehadiran tamu`. |
| `--color-status-present-text` | `#21533A` | Teks badge `Hadir` di daftar tamu Admin. |
| `--color-status-absent-bg` | `#F2DFD5` | Background kartu ringkasan & badge `Tidak hadir` di `Admin / Kehadiran tamu`. |
| `--color-status-absent-text` | `#813F2C` | Teks badge `Tidak hadir` di daftar tamu Admin. |
| `--color-avatar-admin` | `#EEE5CE` | Background lingkaran avatar inisial (`40×40px`) di `Admin / Kehadiran tamu`. |
| `--color-avatar-guestbook` | `#38594C` | Background lingkaran avatar `A` (`40×40px`) di `03 / Komentar Tamu`. |
| `--color-map-park` | `#B9CAA9` | Area vektor taman/kebun (`Taman`, `Kebun`) pada peta ilustratif. |
| `--color-map-river` | `#A5C9C8` | Stroke sungai (`15px`) pada peta ilustratif. |
| `--color-map-road` | `#FFFFFF` | Stroke jalan (`8px`) pada peta ilustratif. |

### 2.5 Gradients

Semua gradien amplop, surat, dan segel lilin menggunakan arah diagonal dari `(0, 0)` ke `(0.8, 1.0)` (setara ~`141deg` pada CSS).

| Elemen | CSS Gradient |
| --- | --- |
| **Saku Amplop (`Saku`)** | `linear-gradient(141deg, #071E19 0%, #36584B 100%)` |
| **Tutup Dalam Amplop (`Tutup dalam`)** | `linear-gradient(141deg, #497365 0%, #0D2821 100%)` |
| **Tutup Luar Amplop (`Tutup luar`)** | `linear-gradient(141deg, #497465 0%, #18382E 100%)` |
| **Lipatan Kiri (`Lipatan kiri`)** | `linear-gradient(141deg, #436E60 0%, #112920 100%)` |
| **Lipatan Kanan (`Lipatan kanan`)** | `linear-gradient(141deg, #11271F 0%, #426D60 100%)` |
| **Depan Amplop (`Depan`)** | `linear-gradient(141deg, #386456 0%, #0F2822 100%)` |
| **Kartu Surat (`Surat`)** | `linear-gradient(141deg, #FAF6ED 0%, #EFE2C9 100%)` |
| **Segel Lilin Emas (`Segel 1` & `Segel 2`)** | `linear-gradient(141deg, #A47130 0%, #FFE3A3 33%, #AE7836 67%, #F5D99A 100%)` |
| **Titik Timeline (`Timeline / Milestone`)** | `linear-gradient(180deg, #AF8749 0%, #E9D3A0 100%)` |
| **Fade Ilustrasi Cover (Top, `68px`)** | `linear-gradient(180deg, #192C27 0%, rgba(25, 44, 39, 0) 100%)` |
| **Fade Ilustrasi Cover (Bottom, `77px`)** | `linear-gradient(0deg, #192C27 0%, rgba(25, 44, 39, 0) 100%)` |
| **Fade Ilustrasi Cover (Left, `20px`)** | `linear-gradient(90deg, #192C27 0%, rgba(25, 44, 39, 0) 100%)` |
| **Fade Ilustrasi Cover (Right, `20px`)** | `linear-gradient(270deg, #192C27 0%, rgba(25, 44, 39, 0) 100%)` |

### 2.6 CSS Custom Properties Siap Pakai

```css
:root {
  /* Surfaces */
  --color-emerald-deep: #192C27;
  --color-emerald-medallion: #192F29;
  --color-dark-pine: #263F37;
  --color-ivory-parchment: #EFE8DE;
  --color-warm-cream: #FAF6ED;
  --color-map-paper: #EBE5D5;
  --color-envelope-shadow: #081512;
  --color-seal-shadow: #091D18;

  /* Gold & Foil */
  --color-gold-champagne: #DFCD9D;
  --color-gold-champagne-40: rgba(223, 205, 157, 0.40);
  --color-gold-champagne-33: rgba(223, 205, 157, 0.33);
  --color-gold-antique: #D7B574;
  --color-gold-antique-83: rgba(215, 181, 116, 0.83);
  --color-gold-warm-date: #EAD5AA;
  --color-gold-hairline: #CCAE78;
  --color-gold-deep-ornament: #A88A57;
  --color-gold-sprig-leaf: #D4BA8B;
  --color-gold-laurel-fill: rgba(176, 149, 90, 0.47);
  --color-gold-laurel-stroke: #CCB078;
  --color-gold-icon: #F5D9A2;
  --color-wax-monogram: #523616;
  --color-wax-ring: #805321;

  /* Text & Neutrals */
  --color-text-on-dark: #FAF6ED;
  --color-text-charcoal: #38342D;
  --color-text-on-light: #192C27;
  --color-text-muted-sage: #C0CDC5;
  --color-text-placeholder-ivory: #706855;
  --color-text-secondary-admin: #52665E;
  --color-divider-admin: #DED9CA;
  --color-divider-ivory: #D0C4AD;
  --color-timeline-line: #BCA57B;
  --color-border-champagne: #FAF6E4;

  /* Semantic, Admin & Map */
  --color-status-present-bg: #D8E7DC;
  --color-status-present-text: #21533A;
  --color-status-absent-bg: #F2DFD5;
  --color-status-absent-text: #813F2C;
  --color-avatar-admin: #EEE5CE;
  --color-avatar-guestbook: #38594C;
  --color-map-park: #B9CAA9;
  --color-map-river: #A5C9C8;
  --color-map-road: #FFFFFF;

  /* Gradients */
  --grad-envelope-pocket: linear-gradient(141deg, #071E19 0%, #36584B 100%);
  --grad-envelope-inner-flap: linear-gradient(141deg, #497365 0%, #0D2821 100%);
  --grad-envelope-outer-flap: linear-gradient(141deg, #497465 0%, #18382E 100%);
  --grad-envelope-left-fold: linear-gradient(141deg, #436E60 0%, #112920 100%);
  --grad-envelope-right-fold: linear-gradient(141deg, #11271F 0%, #426D60 100%);
  --grad-envelope-front: linear-gradient(141deg, #386456 0%, #0F2822 100%);
  --grad-letter: linear-gradient(141deg, #FAF6ED 0%, #EFE2C9 100%);
  --grad-wax-seal: linear-gradient(141deg, #A47130 0%, #FFE3A3 33%, #AE7836 67%, #F5D99A 100%);
  --grad-milestone: linear-gradient(180deg, #AF8749 0%, #E9D3A0 100%);

  /* Typography */
  --font-display: 'EB Garamond', 'Cormorant Garamond', Garamond, serif;
  --font-script: 'Monsieur La Doulaise', cursive;
  --font-sans: 'Montserrat', sans-serif;
}
```

---

## 3. Sistem Tipografi (Typography Scale)

### 3.1 Keluarga Font
Tiga keluarga font terdaftar pada `Web Undangan.figcraft`:

1. **`Garamond`** (`Regular` 400) — Font display & editorial serif untuk nama pasangan, judul layar, judul kartu, teks doa, dan angka KPI. *(Catatan web: karena Garamond sistem tidak selalu tersedia lintas OS, gunakan `'EB Garamond', 'Cormorant Garamond', Garamond, serif`.)*
2. **`Monsieur La Doulaise`** (`Regular` 400, Google Fonts) — Font kaligrafi Latin untuk aksen romantis `&` dan penutup doa `Aamiin`.
3. **`Montserrat`** (`Regular` 400, `Medium` 500, `Semi Bold` 600, Google Fonts) — Font sans-serif geometris untuk label, eyebrow berjarak lebar, jadwal waktu, form, tombol, dan antarmuka Admin.

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=EB+Garamond:wght@400;500&family=Monsieur+La+Doulaise&family=Montserrat:wght@400;500;600&display=swap"
  rel="stylesheet"
/>
```

### 3.2 Skala Tipografi Lengkap

| Peran / Level | Font & Weight | Ukuran | Line Height | Letter Spacing | Warna | Contoh Teks di Desain |
| --- | --- | --- | --- | --- | --- | --- |
| **Hero Name (Top)** | Garamond Regular | `70px` | `86.85px` | `2.1px` | `#FAF6ED` | `WILDAN` |
| **Hero Name (Bottom)** | Garamond Regular | `68.5px` | `86.85px` | `2.0px` | `#FAF6ED` | `SHOFIA` |
| **Hero Ampersand** | Monsieur La Doulaise Regular | `59px` | `81.42px` | `0` | `#FAF6ED` | `&` |
| **KPI Metric Number** | Garamond Regular | `40px` | `auto` | `0` | `#192C27` | `4`, `2` |
| **Script Closing Accent** | Monsieur La Doulaise Regular | `39px` | `auto` | `0` | `#DFCD9D` | `Aamiin` |
| **Admin Header Title** | Garamond Regular | `38px` | `auto` | `0` | `#FAF6ED` | `Kehadiran tamu` |
| **Guestbook Title** | Garamond Regular | `36px` | `auto` | `0` | `#FAF6ED` | `Ucapan & Doa` |
| **Envelope / Guest Title** | Garamond Regular | `32px` | `auto` | `0` | `#FAF6ED` / `#192C27` | `Undangan Pernikahan`, `Konfirmasi Kehadiran`, `Aisyah Putri` |
| **Venue Display Title** | Garamond Regular | `30px` | `auto` | `0` | `#FAF6ED` | `The Botanical Garden` |
| **Admin Section Title** | Garamond Regular | `28px` | `auto` | `0` | `#192C27` | `Daftar tamu` |
| **Hero Date** | Garamond Regular | `27.8px` | `32.8px` | `3.4px` | `#EAD5AA` | `05 · 01 · 2027` |
| **RSVP Card Title** | Garamond Regular | `26px` | `auto` | `0` | `#192C27` | `R S V P` *(spaced literal)* |
| **Sub-heading (Dark)** | Garamond Regular | `25px` | `auto` | `0` | `#FAF6ED` | `Terima kasih atas konfirmasi Anda`, `Ucapan tamu` |
| **Ivory Section Heading** | Garamond Regular | `22.7px` | `26.79px` | `1.3px` | `#38342D` | `THE BIG DAY` |
| **Timeline Heading** | Garamond Regular | `22.5px` | `26.55px` | `1.44px` | `#38342D` | `TIMELINE` |
| **Event Card Title** | Garamond Regular | `22.4px` | `26.43px` | `1.24px` | `#38342D` | `CEREMONY`, `RECEPTION` |
| **Basmalah / Avatar Initial** | Garamond Regular | `22px` | `auto` | `0` | `#DFCD9D` / `#192C27` | `بسم الله الر حمن الرحيم`, `A`, `R` |
| **Wax Seal Monogram** | Garamond Regular | `21px` | `auto` | `0` | `#523616` | `WS` |
| **Poetic Prayer Body** | Garamond Regular | `20px` | `auto` | `0` | `#FAF6ED` | `Ya Allah, berkahilah pernikahan kami,` |
| **Event Venue Body** | Garamond Regular | `17.6px` | `20.77px` | `0` | `#38342D` | `Masjid Al-Fattah`, `Di rumah mempelai istri` |
| **Opening Letter Body** | Garamond Regular | `17px` | `auto` | `0` | `#192C27` | `Dengan penuh syukur, kami...` |
| **Event Time (Emphasis)** | Montserrat Semi Bold | `16.6px` | `20.75px` | `0.4px` | `#38342D` | `06:00 AM`, `11:00 PM` |
| **Hero Day Label** | Montserrat Medium | `15.8px` | `19.75px` | `1.8px` | `#FAF6ED` | `Tuesday` |
| **Primary CTA / List Name** | Montserrat Regular | `15px` | `auto` | `0` | `#192C27` / `#DFCD9D` | `Buka undangan`, `Kirim ucapan`, `Aisyah Putri`, `Aisyah` |
| **UI Body / Address / KPI** | Montserrat Regular | `14px` | `auto` | `0` | `#FAF6ED` / `#D7B574` / `#C0CDC5` / `#192C27` / `#52665E` | `456 Garden Rd...`, `Membuka Google Maps…`, isi ucapan, `Hadir`, `67%` |
| **Timeline Item Title** | Montserrat Medium | `13.9px` | `17.38px` | `0.6px` | `#38342D` | `CEREMONY`, `Reception`, `Keluarga mempelai wanita` |
| **Timeline Item Time** | Montserrat Medium | `13.6px` | `17.0px` | `0.2px` | `#38342D` | `06:00 AM`, `11:00 AM`, `11:00-15:00` |
| **Button Label (Dark Pill)** | Montserrat Medium | `13.4px` | `16.75px` | `0.7px` | `#FAF6ED` | `VIEW LOCATION` |
| **Hero Eyebrow** | Montserrat Medium | `13.3px` | `16.62px` | `1.08px` | `#FAF6ED` | `WE’RE GETTING MARRIED` |
| **Form Label / Hint / Badge** | Montserrat Regular | `13px` | `auto` | `0` | `#192C27` / `#FAF6ED` / `#C0CDC5` / `#DFCD9D` / `#52665E` / `#21533A` / `#813F2C` | `Nama lengkap`, `Kehadiran`, `Ketuk segel untuk membuka`, `2 ucapan`, `6 jawaban`, `AP`, `Hadir`, `Tidak hadir` |
| **Eyebrow / Date / Pill Text** | Montserrat Regular | `12px` | `auto` | `0` | `#DFCD9D` / `#D7B574` / `#706855` / `#FAF6ED` / `#192C27` / `#52665E` | `D O A   P E R N I K A H A N`, `A D M I N    /    R S V P`, `05   ·   01   ·   2027`, `Tulis nama Anda`, `Hadir`, `Tidak hadir`, `Data contoh · Belum terhubung ke RSVP` |
| **Micro Eyebrow / Counter** | Montserrat Regular | `11px` | `auto` | `0` | `#D7B574` / `#DFCD9D` / `#C0CDC5` | `W I L D A N    &    S H O F I A`, `B U K U   T A M U`, `L O K A S I   R E S E P S I`, `0 / 300` |

> **Catatan Letter Spacing**: Beberapa eyebrow di file sumber menggunakan spasi literal antar huruf (misal `"B U K U   T A M U"`, `"R S V P"`, `"05   ·   01   ·   2027"`). Pada implementasi web, disarankan memakai teks normal dengan properti CSS `letter-spacing: 0.25em–0.35em` agar lebih rapi untuk aksesibilitas dan pembaca layar (*screen reader*).

---

## 4. Layout, Dimensi, Border Radius & Stroke

### 4.1 Ukuran Kanvas Frame

| Jenis Frame | Dimensi (px) | Catatan |
| --- | --- | --- |
| **Cover (`01 / Cover`)** | `418 × 1850` | Corner radius `16px`, border foil emas `#DFCD9D` `2px` (`inside`). |
| **The Big Day (`02 / The big day`)** | `408 × 1850` | Split vertikal: panel ivory `408 × 1182` + panel RSVP emerald `408 × 668`. Corner radius `16px`, border `#FAF6E4` `1.6px`. |
| **Kartu Interaktif (`Pembuka 01–03`, `RSVP 01–04`, `Lokasi 01–02`, `03 / Komentar Tamu`)** | `408 × 668` | Viewport fokus satu layar mobile; bingkai dalam `380 × 640` dengan inset `14px`. |
| **Dashboard (`Admin / Kehadiran tamu`)** | `408 × 844` | Rasio layar smartphone modern (iPhone 13/14), corner radius `16px`. Header gelap tinggi `214px` dengan kartu KPI *overlap* di `y=166`. |

### 4.2 Grid & Padding Horizontal
- **Inset bingkai amplop/undangan**: `14px` dari tepi frame (`Bingkai`: `x=14, y=14, w=380, h=640`).
- **Padding Admin**: `24px` (konten `w=360`, gap antar dua kartu KPI `12px`, masing-masing `174×104`).
- **Padding Komentar Tamu**: `30px` (input, textarea, tombol, dan garis pemisah `w=348`).
- **Padding Peta Lokasi**: `34px` (kartu peta `w=340, h=288`).
- **Padding Amplop / Event**: `42px` untuk amplop (`w=324, h=218`) dan frame acara; `46px` untuk garis pemisah horizontal ivory (`w=314`).
- **Kartu Surat di dalam Amplop**: `w=278` (inset `65px` dari tepi frame), dengan lis dalam `9px` (`Lis`: `w=260, h=300`).

### 4.3 Skala Border Radius

| Radius | Penggunaan |
| --- | --- |
| `4px` | Lis dalam kartu `Surat` (`260×300`), input `Kolom nama` di RSVP (`228×38`). |
| `6.5px` (`50%`) | Titik `Timeline / Milestone` (`13×13`). |
| `8px` | Badan amplop (`Saku`, `324×218`) dan kartu `Surat` (`278×194` / `278×318`). |
| `12px` | Bayangan amplop (`Bayangan`, `324×216`), input `Nama tamu`, textarea `Pesan`, dan tombol `Kirim ucapan` di Komentar Tamu. |
| `15px` | Badge status pill di Admin (`Hadir` / `Tidak hadir`, `110×30`). |
| `16px` | Frame utama (`01 / Cover`, `02 / The big day`, `03 / Komentar Tamu`, `Admin`), bingkai dalam amplop (`Bingkai`), kartu ringkasan KPI Admin (`174×104`). |
| `18px` | Pill pilihan RSVP (`Hadir` `98×36`, `Tidak hadir` `122×36`). |
| `20px` | Komponen `Button / View location` (`167×39`). |
| `24px` | Tombol `Buka undangan` (`258×48`), kartu `Peta ilustratif` (`340×288`). |
| `50%` (lingkaran) | Avatar (`40×40`), medali acara (`70×70`, `50×50`), segel lilin (`70×70`, `62×62`, `54×54`), frame monogram Cover (`90×86`, radius `42.9px`). |

### 4.4 Skala Stroke (Garis)

| Ketebalan | Align | Warna & Penggunaan |
| --- | --- | --- |
| `0.63–0.65px` | `center` / `inside` | Daun `Six leaves` (`#A88A57`), ring dalam `Medali / 4` (`#CCAE78`). |
| `0.80–0.85px` | `center` | Daun `Laurel leaves` (`#CCB078`), tangkai `Fine stem` (`#A88A57`), `Pemisah / Intan` (`#A88A57`). |
| `1.0px` | `center` | Lipatan & outline amplop (`#D7B574`), bintang sudut (`#D7B574` & `#A88A57`), pemisah intan doa (`#D7B574`). |
| `1.05px` | `center` | Lengkungan `Olive wreath` (`#CCAE78`). |
| `1.1px` | `inside` | Border tombol `Button / View location` (`#CCAE78`). |
| `1.4px` | `inside` | Ring luar `Medali / 0` (`#CCAE78`). |
| `1.55–1.7px` | `center` / `inside` | Ikon medali (`#F5D9A2`, `1.55px`), `Champagne border` (`#FAF6E4`, `1.6px`), ikon gembok Admin (`#DFCD9D`, `1.6px`), `Heart / Outline` (`#CCAE78`, `1.7px`). |
| `2.0px` | `inside` | `Foil edge` bingkai luar Cover (`#DFCD9D`). |
| `3px–15px` | `inside` / `center` | Ilustrasi peta: titik asal (`#FAF6ED`, `3px`), rute (`#192C27`, `5px`), jalan (`#FFFFFF`, `8px`), sungai (`#A5C9C8`, `15px`). |

---

## 5. Komponen Reusable & Ornamen Vektor

### 5.1 Empat Komponen Utama di Figcraft

| Komponen | Ukuran | Spesifikasi | Dipakai Di |
| --- | --- | --- | --- |
| **`Ornament / Gold sprig`** | `76 × 26px` | Tangkai kurva tipis (`#A88A57`, `0.85px`) + enam daun (`#D4BA8B`, stroke `#A88A57`, `0.63px`). | Di bawah nama Cover, bawah `01 / Cover`, bawah `THE BIG DAY`, bawah `TIMELINE`, dan bawah judul `Ucapan & Doa`. |
| **`Button / View location`** | `167 × 39px` | Fill `#192F29`, stroke `#CCAE78` `1.1px` (`inside`), radius `20px`, prop teks `Label` (default `VIEW LOCATION`, Montserrat Medium `13.4px`, LS `0.7px`, `#FAF6ED`). *(Web: naikkan `min-height` ke `44px` untuk target sentuh nyaman.)* | Kartu `CEREMONY` dan `RECEPTION` di `02 / The big day`. |
| **`Timeline / Milestone`** | `13 × 13px` | Lingkaran (`radius: 6.5px`) dengan gradien vertikal `#AF8749` → `#E9D3A0`. | 4 titik vertikal di `TIMELINE`. |
| **`Heart / Outline`** | `22 × 20px` | Vektor hati outline (`#CCAE78`, stroke `1.7px`). | Di atas blok `Doa Pernikahan` pada `01 / Cover` (dampingan dengan `Pemisah doa / Intan emas`). |

### 5.2 Pola Struktur Berulang (UI Patterns)
- **Amplop Bersegel `WS`**: Tersusun dari 8 lapis (*stacking order* dari belakang ke depan): `Bayangan` (`324×216`, `#081512`, `r=12`) → `Saku` (`324×218`, stroke `#D7B574`, `r=8`) → `Tutup dalam` (terlipat di atas saat terbuka) → `Surat` (`278×194` saat tertutup, `278×318` saat terbuka penuh, dengan lis dalam `#FAF6ED`) → `Lipatan kiri` & `Lipatan kanan` → `Depan` (`324×140`) → `Tutup luar` (hilang/fade saat terbuka) → `Segel lilin` (`Segel 0` `70px` → `Segel 1` `62px` → `Segel 2` `54px` + monogram `WS`).
- **Medali Ikon Acara & Timeline**:
  - Ukuran besar (`70×70px`) di `CEREMONY` & `RECEPTION`: ring luar `#192F29` stroke `#CCAE78` `1.4px`, ring dalam `62×62` stroke `#CCAE78` `0.65px`, ikon tengah stroke `#F5D9A2` `1.55px`.
  - Ukuran kecil (`50×50px`) di `TIMELINE`: ring dalam `42×42`, ikon `26×24px`.
  - 4 ikon vektor khusus: **`Masjid`**, **`Jamuan`**, **`Keluarga`**, **`Rumah keluarga`**.
- **Ornamen Sudut & Pemisah**:
  - `Bintang / Sudut emas` (`95×95px`, `#D7B574` @83%, stroke `1px`) di 4 sudut `01 / Cover`.
  - `Sudut / Bintang` (`78×78px`, `#A88A57`, stroke `1px`) di 2 sudut atas `02 / The big day` dan `03 / Komentar Tamu`.
  - `Pemisah doa / Intan emas` (`286×12px`, `#D7B574` @83%) di Cover; `Pemisah / Intan` (`50×12px`, fill `#CCAE78`, stroke `#A88A57` `0.8px`) di batas kartu `02 / The big day`.
- **Form Input & Pill Toggle**:
  - **Tema Terang (RSVP di dalam `Surat`)**: Input `228×38px` (`#FAF6ED`, border `#D7B574`, `r=4`); Pill aktif `Hadir` (`98×36`, `#192C27`, teks `#FAF6ED`, `r=18`); Pill non-aktif `Tidak hadir` (`122×36`, `#FAF6ED`, border `#D7B574`, teks `#192C27`, `r=18`).
  - **Tema Gelap (Komentar Tamu)**: Input `348×46px` & Textarea `348×91px` (`#263F37`, border `#DFCD9D` @40%, `r=12`); Tombol primer `348×46px` (`#DFCD9D`, border `#DFCD9D` @40%, `r=12`, teks `#192C27`).
- **Kartu Ringkasan KPI & Baris Tamu Admin**:
  - Dua kartu *overlap* header: `174×104px`, `r=16`, `Hadir` (`#D8E7DC`) dan `Tidak hadir` (`#F2DFD5`), menampilkan label, angka besar Garamond `40px`, dan persentase kanan bawah (`52665E`).
  - Baris daftar tamu: tinggi ~`55px`, garis pemisah `#DED9CA`, avatar inisial `40×40` (`#EEE5CE`), nama Montserrat `15px`, dan badge status kanan `110×30` (`r=15`).

---

## 6. Spesifikasi Lengkap 13 Layar (Screens)

### A. Alur Pembuka (3 Frame — `408 × 668px`, `#192C27`)

1. **`Pembuka 01 / Surat untuk tamu`**
   - Bingkai dalam emas `380×640` (`op=0.55`, stroke `#D7B574`, `r=16`).
   - Header: eyebrow `W I L D A N    &    S H O F I A` (`#D7B574`, `11px`), judul `Undangan Pernikahan` (`#FAF6ED`, Garamond `32px`), tanggal `05   ·   01   ·   2027` (`#D7B574`, `12px`).
   - Amplop **tertutup** di tengah (`y=252`, `324×218`) dengan segel lilin `WS` (`y=351`).
   - Isi surat dan tombol `Buka undangan` masih `opacity: 0`.
2. **`Pembuka 02 / Amplop terbuka`**
   - Amplop bergeser turun (`y=336`), `Tutup luar` hilang, `Tutup dalam` terbuka ke atas (`y=192, h=144`).
   - Kartu `Surat` masih di dalam saku (`y=345, h=194`) dengan teks surat masih `opacity: 0`.
3. **`Pembuka 03 / Undangan pribadi`**
   - Kartu `Surat` naik & memanjang keluar dari amplop (`y=145, h=318`), menampilkan teks `opacity: 1`:
     - `Kepada Yth. Bapak/Ibu/Saudara/i` (Montserrat `12px`, `#192C27`)
     - `Aisyah Putri` *(nama tamu dinamis, Garamond `32px`, `#192C27`)*
     - `Dengan penuh syukur, kami` / `mengundang Anda untuk hadir` / `di hari pernikahan kami.` (Garamond `17px`, `#192C27`)
   - Tombol CTA emas di bawah (`y=580`, `258×48`, `#DFCD9D`, `r=24`): **`Buka undangan`** (Montserrat `15px`, `#192C27`).

### B. Undangan Utama (3 Frame)

4. **`01 / Cover`** (`418 × 1850px`, `#192C27`, `r=16`, border `#DFCD9D` `2px`)
   - 4 ornamen `Bintang / Sudut emas` (`95×95`) di tiap sudut frame.
   - `y=44`: Basmalah `بسم الله الر حمن الرحيم` (Garamond `22px`, `#DFCD9D`, rata tengah).
   - `y=116`: Grup monogram (`Initials & olive branches`): ilustrasi kaligrafi Arab `ولدان صفيا` (`90×86`, lingkaran), `Olive wreath`, dan sepasang `Laurel leaves`.
   - `y=238`: Blok pengumuman (`Wedding announcement`):
     - `WE’RE GETTING MARRIED`
     - `WILDAN` / `&` / `SHOFIA`
     - Garis tipis emas kiri-kanan (`114×1`) + `Ornament / Gold sprig` di tengah
     - `05 · 01 · 2027` (`#EAD5AA`, `27.8px`)
     - `Tuesday`
   - `y=708`: Ilustrasi pasangan Islami (`412×733`) dengan 4 lapis gradasi *fade* ke `#192C27` di tepi atas, bawah, kiri, dan kanan.
   - `y=1507`: `Heart / Outline` (`22×20`) + `Pemisah doa / Intan emas` (`286×12`).
   - `y=1556–1774`: Blok Doa Pernikahan:
     - Label `D O A   P E R N I K A H A N` (`#DFCD9D`, `12px`)
     - *"Ya Allah, berkahilah pernikahan kami, tumbuhkan kasih sayang di antara kami, dan satukan kami dalam kebaikan."* (Garamond `20px`, `#FAF6ED`)
     - `Aamiin` (Monsieur La Doulaise `39px`, `#DFCD9D`)
   - `y=1793`: Penutup `Ornament / Gold sprig`.

5. **`02 / The big day`** (`408 × 1850px`, split `#EFE8DE` `1182px` + `#192C27` `668px`, `r=16`, border `#FAF6E4` `1.6px`)
   - **Panel Atas (`#EFE8DE`, `y=0..1182`)**:
     - 2 ornamen sudut `Sudut / Bintang` (`78×78`, `#A88A57`) di kiri & kanan atas.
     - Judul `THE BIG DAY` + `Ornament / Gold sprig`.
     - **Kartu `CEREMONY`** (`y=150`): Medali `Masjid` (`70×70`), `CEREMONY`, **`06:00 AM`**, `Masjid Al-Fattah`, tombol `VIEW LOCATION`.
     - Divider `#D0C4AD` + `Pemisah / Intan`.
     - **Kartu `RECEPTION`** (`y=414`): Medali `Jamuan` (`70×70`), `RECEPTION`, **`11:00 PM`** *(lihat Catatan Konsistensi #2)*, `Di rumah mempelai istri`, tombol `VIEW LOCATION`.
     - Divider `#D0C4AD` + `Pemisah / Intan`.
     - **Blok `TIMELINE`** (`y=684`): Judul `TIMELINE`, `Ornament / Gold sprig`, garis vertikal `#BCA57B` (`1×370px`) dengan 4 titik `Timeline / Milestone` & medali `50×50`:
       1. `06:00 AM` — `CEREMONY` (ikon `Masjid`)
       2. `11:00 AM` — `Reception` (ikon `Jamuan`)
       3. `11:00-15:00` — `Keluarga mempelai wanita` (ikon `Keluarga`)
       4. `15:00-19:00` — `Keluarga mempelai pria` (ikon `Rumah keluarga`)
   - **Panel Bawah Embedded (`RSVP / Amplop`, `#192C27`, `y=1182..1850`)**:
     - Identik dengan frame `RSVP 01 / Ketuk segel`; mengetuk amplop memicu transisi ke `RSVP 02 / Segel terangkat`.

6. **`03 / Komentar Tamu`** (`408 × 668px`, visual `#192C27`, `r=16`)
   - 2 ornamen sudut `Sudut / Bintang` (`78×78`, `#A88A57`) di atas.
   - Header: `B U K U   T A M U` (`#DFCD9D`, `11px`), `Ucapan & Doa` (Garamond `36px`, `#FAF6ED`), `Ornament / Gold sprig`, subjudul `Nama dan ucapan bisa dibaca semua orang.` (`#C0CDC5`, `13px`).
   - Form ucapan (`x=30, w=348`):
     - Input `Nama tamu`: placeholder `Nama Anda` (`h=46`, `#263F37`, `r=12`).
     - Textarea `Pesan`: placeholder `Tulis ucapan untuk Wildan & Sofia…` (`h=91`, `#263F37`, `r=12`), dengan penghitung `0 / 300` di kanan bawah.
     - Tombol primer `Kirim ucapan` (`h=46`, `#DFCD9D`, `r=12`, teks `#192C27`).
   - Daftar ucapan (`y=420`):
     - Header baris: `Ucapan tamu` (Garamond `25px`, `#FAF6ED`) dan jumlah `2 ucapan` (`#DFCD9D`, `13px`).
     - Item 1 (`#38594C` avatar `A`): **Aisyah** — *"Semoga rumah tangga kalian selalu dipenuhi cinta dan berkah Allah."*
     - Item 2 (`#DFCD9D` avatar `R`): **Rizky** — *"Selamat, Wildan dan Sofia! Semoga selalu bahagia bersama."*

### C. Alur RSVP Interaktif (4 Frame — `408 × 668px`, `#192C27`)

Keempat frame berbagi bingkai `Bingkai` (`380×640`), eyebrow `W I L D A N    &    S O F I A`, judul `Konfirmasi Kehadiran`, dan tanggal `05   ·   01   ·   2027`.

7. **`RSVP 01 / Ketuk segel`**: Amplop tertutup (`y=252`), segel lilin `WS` terlihat penuh (`y=351`), teks bawah `Ketuk segel untuk membuka`.
8. **`RSVP 02 / Segel terangkat`**: Amplop masih tertutup; segel lilin terangkat (`y=351 → y=322`) dan memudar (`opacity: 1 → 0`).
9. **`RSVP 03 / Amplop terbuka`**: Amplop turun (`y=252 → y=336`), `Tutup luar` hilang, `Tutup dalam` terbuka ke atas (`y=192, h=144`), kartu `Surat` masih di dalam (`y=345, h=194`).
10. **`RSVP 04 / Kartu kehadiran`**: Kartu `Surat` naik & terbuka penuh (`y=145, h=318`) menampilkan form `R S V P`:
    - Label `Nama lengkap` + input `Tulis nama Anda` (`228×38`, `r=4`).
    - Label `Kehadiran` + pilihan pill `Hadir` (aktif, `#192C27`, area sentuh transparan `Hadir / Buka lokasi` `102×44`) dan `Tidak hadir` (non-aktif, `#FAF6ED`).
    - Teks bawah berubah menjadi `Ketuk untuk mengulang`.

### D. Alur Lokasi & Google Maps (2 Frame — `408 × 668px`, `#192C27`)

11. **`Lokasi 01 / Menuju resepsi`**
    - Header: `W I L D A N   &   S O F I A` (`#D7B574`, `12px`), `Terima kasih atas konfirmasi Anda` (Garamond `25px`, `#FAF6ED`).
    - Kartu peta ilustratif (`340×288`, `#EBE5D5`, `r=24`): taman/kebun `#B9CAA9`, sungai `#A5C9C8`, jalan `#FFFFFF`, garis rute `#192C27`, titik asal `#192C27` ber-border `#FAF6ED`, pin lokasi `#192C27` berinti `#D7B574` di posisi atas (`y=163`, bayangan `20×8`).
    - Info lokasi: `L O K A S I   R E S E P S I`, **`The Botanical Garden`**, `456 Garden Rd, San Diego, CA` *(lihat Catatan Konsistensi #3)*.
    - Footer status: `Membuka Google Maps…` (`#D7B574`, `14px`).
12. **`Lokasi 02 / Admin • Google Maps`**
    - Tata letak identik dengan `Lokasi 01`, namun pin peta jatuh menancap (`y=163 → y=190`) dan bayangan pin melebar (`20×8 → 74×22`) sebelum membuka URL Google Maps.

### E. Admin Dashboard (1 Frame — `408 × 844px`, `#FAF6ED`, `r=16`)

13. **`Admin / Kehadiran tamu`**
    - **Header gelap (`408×214px`, `#192C27`)**: eyebrow `A D M I N    /    R S V P` (`#DFCD9D`, `12px`), ikon gembok kanan atas (`18×21`, stroke `#DFCD9D` `1.6px`), judul `Kehadiran tamu` (Garamond `38px`, `#FAF6ED`), subjudul `Wildan & Sofia   ·   5 Januari 2027` (`#FAF6ED`, `14px`).
    - **Kartu Ringkasan KPI (*overlap* di `y=166`, masing-masing `174×104`, `r=16`)**:
      - Kiri (`#D8E7DC`): `Hadir` — **`4`** — `67%`
      - Kanan (`#F2DFD5`): `Tidak hadir` — **`2`** — `33%`
    - **Daftar Tamu (`y=302`)**: header `Daftar tamu` (Garamond `28px`) + `6 jawaban` (`#52665E`, rata kanan). 6 baris contoh dipisahkan garis `#DED9CA` (`1px`):
      - `AP` Aisyah Putri — `Hadir`
      - `RP` Rizky Pratama — `Hadir`
      - `NS` Nadia Safira — `Hadir`
      - `FR` Fajar Ramadhan — `Hadir`
      - `DA` Dinda Amalia — `Tidak hadir`
      - `AH` Arif Hidayat — `Tidak hadir`
    - **Footer (`y=799`)**: `Data contoh · Belum terhubung ke RSVP` (`#52665E`, `12px`, rata tengah).

---

## 7. Alur Prototipe & Spesifikasi Animasi (Motion & Interactions)

### 7.1 Diagram Alur Navigasi

```mermaid
flowchart LR
  subgraph F0["Flow: 00 • Buka undangan"]
    P1["Pembuka 01\nSurat untuk tamu"] -->|"afterDelay 350ms\nsmartAnimate 900ms"| P2["Pembuka 02\nAmplop terbuka"]
    P2 -->|"afterDelay 50ms\nsmartAnimate 1200ms"| P3["Pembuka 03\nUndangan pribadi"]
    P3 -->|"onClick\ndissolve 500ms"| C1["01 / Cover"]
  end

  subgraph F1["Flow 1: RSVP & Lokasi"]
    BD["02 / The big day\n(RSVP / Amplop)"] -->|"onClick\nsmartAnimate 500ms"| R2
    R1["RSVP 01\nKetuk segel"] -->|"onClick\nsmartAnimate 500ms"| R2["RSVP 02\nSegel terangkat"]
    R2 -->|"afterDelay 1ms\nsmartAnimate 800ms"| R3["RSVP 03\nAmplop terbuka"]
    R3 -->|"afterDelay 1ms\nsmartAnimate 1198ms"| R4["RSVP 04\nKartu kehadiran"]
    R4 -->|"onClick 'Hadir'\ndissolve 300ms"| L1["Lokasi 01\nMenuju resepsi"]
    R4 -->|"onClick 'Mengulang'\ndissolve 350ms"| R1
    L1 -->|"afterDelay 100ms\nsmartAnimate 700ms"| L2["Lokasi 02\nGoogle Maps"]
    L2 -->|"afterDelay 950ms\nopenUrl"| GM["Google Maps\n(Eksternal)"]
  end
```

### 7.2 Tabel Detail 11 Interaksi di Figcraft

| # | Layar / Elemen Asal | Trigger | Aksi / Tujuan | Transisi | Durasi | Easing |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `Pembuka 01 / Surat untuk tamu` | `afterDelay` (`350ms`) | → `Pembuka 02 / Amplop terbuka` | `smartAnimate` | `900ms` | `easeInOut` |
| 2 | `Pembuka 02 / Amplop terbuka` | `afterDelay` (`50ms`) | → `Pembuka 03 / Undangan pribadi` | `smartAnimate` | `1200ms` | `easeInOut` |
| 3 | `Pembuka 03 / Undangan pribadi` | `onClick` | → `01 / Cover` | `dissolve` | `500ms` | `easeInOut` |
| 4 | `02 / The big day` (`RSVP / Amplop`) | `onClick` | → `RSVP 02 / Segel terangkat` | `smartAnimate` | `500ms` | `easeInOut` |
| 5 | `RSVP 01 / Ketuk segel` | `onClick` | → `RSVP 02 / Segel terangkat` | `smartAnimate` | `500ms` | `easeInOut` |
| 6 | `RSVP 02 / Segel terangkat` | `afterDelay` (`1ms`) | → `RSVP 03 / Amplop terbuka` | `smartAnimate` | `800ms` | `easeInOut` |
| 7 | `RSVP 03 / Amplop terbuka` | `afterDelay` (`1ms`) | → `RSVP 04 / Kartu kehadiran` | `smartAnimate` | `1198ms` | `easeInOut` |
| 8 | `RSVP 04 / Kartu kehadiran` (`Hadir / Buka lokasi`) | `onClick` | → `Lokasi 01 / Menuju resepsi` | `dissolve` | `300ms` | `easeInOut` |
| 9 | `RSVP 04 / Kartu kehadiran` (`Ketuk untuk mengulang`) | `onClick` | → `RSVP 01 / Ketuk segel` | `dissolve` | `350ms` | `easeInOut` |
| 10 | `Lokasi 01 / Menuju resepsi` | `afterDelay` (`100ms`) | → `Lokasi 02 / Admin • Google Maps` | `smartAnimate` | `700ms` | `easeInOut` |
| 11 | `Lokasi 02 / Admin • Google Maps` | `afterDelay` (`950ms`) | `openUrl` Google Maps *(new_tab: false)* | `instant` | `300ms` | `easeOut` |

### 7.3 Delta Keyframe Animasi (Untuk Implementasi CSS / Framer Motion)
- **Segel lilin terangkat** (`RSVP 01 → 02`): `transform: translateY(-29px)` (`y=351 → 322`), `opacity: 1 → 0`.
- **Amplop membuka** (`RSVP 02 → 03` & `Pembuka 01 → 02`): badan amplop turun `translateY(+84px)` (`y=252 → 336`), `Tutup luar` `height: 144 → 1` + `opacity: 0`, `Tutup dalam` terbuka ke atas (`y=192, h=144, opacity: 1`).
- **Kartu surat keluar** (`RSVP 03 → 04` & `Pembuka 02 → 03`): kartu `Surat` bergerak `y=345 → 145` (`translateY(-200px)`) sambil tinggi berkembang `194px → 318px`. Pada alur `Pembuka`, isi teks surat dan tombol `Buka undangan` memudar masuk (`opacity: 0 → 1`).
- **Pin peta mendarat** (`Lokasi 01 → 02`): pin bergerak `y=163 → 190` (`translateY(+27px)`) dan bayangan (`Cahaya pin`) membesar dari `20×8` ke `74×22`.

---

## 8. Inventaris Aset Visual

Tiga file gambar tertanam di dalam arsip `Web Undangan.figcraft/images/`:

| Hash / ID | Dimensi & Format | Deskripsi Visual | Penggunaan | Saran Path Web |
| --- | --- | --- | --- | --- |
| `0256d6ac...7319a` | `756 × 1344` (`.jpg`) | Ilustrasi *faceless* pengantin pria (jas hitam + dasi kupu-kupu) & pengantin wanita (gaun + niqab hitam bordir emas) di bawah *arch* mawar putih & lampu *fairy lights* dengan latar emerald. | `01 / Cover` (`412×733`, 4 *edge fades*). | `assets/couple-illustration.jpg` |
| `7d901cf6...55b68` | `756 × 1344` (`.png`) | Kaligrafi Arab emas melingkar bertuliskan **«ولدان صفيا»** (Wildan & Shofia) di atas latar transparan/putih. | `01 / Cover` (`90×86`, *circular mask*). | `assets/monogram-wildan-shofia.png` *(export crop transparan/SVG)* |
| `c678caaf...487c3` | `736 × 1104` (`.jpg`) | Gambar mockup referensi 3 panel lama (`Sophia & Daniel`). | Digunakan sebagai sumber tekstur `crop` pada `Ivory paper` (`op=0.27`), `Gilded edge`, serta ellipse residual di bawah medali vektor. | **Jangan di-deploy ke web.** Ganti tekstur kertas ivory dengan SVG/CSS noise halus (`opacity: 0.04`). |

---

## 9. Panduan Implementasi Web, Responsiveness & Aksesibilitas

- **Mobile-first Container**: Gunakan kolom terpusat `max-width: 418px` (`margin: 0 auto`) untuk mempertahankan proporsi kartu undangan mewah pada layar ponsel.
- **Tampilan Desktop (`>= 960px`)**: Sediakan opsi *split layout* — panel `01 / Cover` bersifat `position: sticky; top: 0; height: 100dvh;` di sisi kiri, sementara panel `02 / The big day`, `RSVP / Amplop`, dan `03 / Komentar Tamu` dapat di-scroll di sisi kanan.
- **Parameter Nama Tamu Dinamis**: Pada `Pembuka 03 / Undangan pribadi`, baca query URL `?to=Nama+Tamu` (fallback: `Tamu Undangan`) agar satu tautan undangan bisa dipersonalisasi per penerima.
- **Teks Arab (RTL)**: Bungkus lafadz Basmalah dengan atribut semantik `<p lang="ar" dir="rtl">بسم الله الرحمن الرحيم</p>` dan font Arab serif/kaligrafi yang sesuai agar spasi huruf tidak terputus (`الرحمن`, bukan `الر حمن`).
- **Aksesibilitas & Target Sentuh**:
  - Pastikan semua tombol interaktif (`VIEW LOCATION`, `Buka undangan`, `Hadir`, `Tidak hadir`, `Kirim ucapan`, segel lilin) memiliki `min-height: 44px` dan *focus-visible outline* warna `#D7B574`.
  - Hormati preferensi `@media (prefers-reduced-motion: reduce)` dengan melewati jeda animasi amplop otomatis (`Pembuka 01 → 03`) atau langsung menampilkan state terbuka.
  - Periksa kontras teks placeholder `#706855` di atas `#FAF6ED` (memenuhi AA ~5.1:1) dan `#C0CDC5` di atas `#263F37` (memenuhi AA ~6.7:1).
- **Integrasi Backend yang Dibutuhkan**:
  - **RSVP (`RSVP 04`)**: Simpan `{ name, status: 'hadir' | 'tidak_hadir', createdAt }`, validasi nama wajib diisi, tampilkan feedback sukses sebelum *redirect* ke `Lokasi 01` (opsional: beri tombol manual `Buka Google Maps` jika pop-up/redirect diblokir).
  - **Buku Tamu (`03 / Komentar Tamu`)**: Validasi `maxlength="300"` dengan penghitung *real-time* `n / 300`, sanitasi output HTML (cegah XSS), dan tampilkan jumlah ucapan dinamis.
  - **Admin (`Admin / Kehadiran tamu`)**: Tempatkan di rute terproteksi autentikasi (sesuai ikon gembok di header) dan hitung KPI `Hadir`, `Tidak hadir`, persentase, serta daftar tamu langsung dari database RSVP.

---

## 10. Catatan Konsistensi & Temuan di File Sumber (`Web Undangan.figcraft`)

Hal-hal berikut ditemukan langsung dari `document.json` dan **harus dirapikan saat implementasi web** (atau di revisi file desain berikutnya):

1. **Inkonsistensi Ejaan Nama Mempelai Wanita**:
   - Tertulis **`SHOFIA`** pada `01 / Cover` dan `Pembuka 01–03`.
   - Tertulis **`SOFIA`** pada `RSVP 01–04`, `Lokasi 01–02`, `03 / Komentar Tamu`, dan `Admin / Kehadiran tamu`.
   - **Tindakan**: Seragamkan menjadi satu ejaan resmi (**`Shofia`** atau **`Sofia`**) di seluruh layar dan URL.
2. **Kemungkinan Salah Ketik Jam Resepsi**:
   - Kartu `RECEPTION` di `02 / The big day` menampilkan **`11:00 PM`** (tengah malam).
   - Sementara `TIMELINE` tepat di bawahnya menampilkan **`11:00 AM`** (`Reception`), **`11:00-15:00`**, dan **`15:00-19:00`**.
   - **Tindakan**: Verifikasi dan perbaiki `11:00 PM` menjadi **`11:00 AM`** (atau sesuai jadwal sebenarnya).
3. **Placeholder Lokasi Lama di Alur Peta**:
   - `Lokasi 01` dan `Lokasi 02` masih memakai teks **`The Botanical Garden`**, **`456 Garden Rd, San Diego, CA`**, serta tautan Google Maps menuju San Diego (`https://www.google.com/maps/search/?api=1&query=The%20Botanical%20Garden%2C%20456%20Garden%20Rd%2C%20San%20Diego%2C%20CA`).
   - **Tindakan**: Perbarui nama tempat, alamat lengkap, dan link Google Maps sesuai lokasi acara aktual (`Masjid Al-Fattah` untuk Akad & alamat rumah mempelai wanita untuk Resepsi).
4. **Layer Residual Template Lama (`c678caaf`)**:
   - Di bawah medali vektor pada `02 / The big day` masih terdapat ellipse `Chapel`, `Toast`, dan `Icon / ...` yang terisi potongan gambar template lama (`c678caaf`), serta fragmen `Gilded edge` di kanan `01 / Cover`.
   - Frame `03 / Komentar Tamu` masih memiliki latar dasar `#EFE8DE` + `Champagne border` setinggi `1850px` dan dua hairline tersembunyi di balik kotak `#192C27` (`668px`).
   - **Tindakan**: Abaikan layer residual tersebut saat slicing ke HTML/CSS; render hanya komponen bersih yang terlihat.
5. **Data Dummy pada Halaman Admin**:
   - `Admin / Kehadiran tamu` berisi 6 data contoh (`Aisyah Putri` s.d. `Arif Hidayat`) dengan label eksplisit `Data contoh · Belum terhubung ke RSVP`.
   - **Tindakan**: Hubungkan ke backend/database sungguhan sebelum dipublikasikan ke klien.
