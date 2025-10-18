# Changelog

Semua perubahan penting pada proyek ini akan didokumentasikan dalam file ini.

## [1.1.0] - 2024-07-26

### Ditambahkan
- **Login & Dasbor Admin**: Mengimplementasikan alur login terpisah untuk administrator.
  - Akun admin dapat dibuat menggunakan email apa pun yang berakhiran `@admin.sk` dengan kata sandi `admin`.
  - Setelah login, admin diarahkan ke dasbor khusus.
  - Dasbor menampilkan daftar semua pengguna terdaftar dan buku yang tersedia untuk pengelolaan yang mudah.
- **Render UI Bersyarat**: UI aplikasi sekarang beradaptasi berdasarkan peran pengguna.
  - Header utama menyembunyikan bilah pencarian dan opsi filter untuk admin yang masuk untuk memberikan antarmuka yang lebih bersih dan terfokus.
  - Menu dropdown navigasi utama menampilkan tampilan "Dasbor" dan "Keluar" yang disederhanakan untuk admin.
- **Ikon Baru**: Menambahkan `ClipboardListIcon` untuk item menu dasbor admin.

### Diubah
- Memperbarui definisi tipe `User` untuk menyertakan flag boolean `isAdmin` opsional.

## [1.0.0] - 2024-07-25

### Ditambahkan
- Rilis awal aplikasi Pacil Book.
- Fungsionalitas pendaftaran dan login pengguna.
- Menjelajahi, mencari, dan memfilter koleksi e-book.
- Mengunduh buku ke perpustakaan pribadi ("Punyaku").
- Mengatur buku ke dalam folder khusus ("Tas").
- Manajemen profil pengguna dan pengaturan aplikasi, termasuk pemilihan tema dan bahasa.
- Sistem notifikasi untuk tindakan pengguna dan pembaruan aplikasi.
- Bagian bantuan dan dukungan dengan FAQ dan formulir umpan balik.
- Dukungan multi-bahasa (Indonesia, Inggris, Korea, Jepang).
- Dukungan tema gelap dan terang.
