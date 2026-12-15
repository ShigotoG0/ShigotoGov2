# ShigotoGo untuk Android

Aplikasi ini hanya pembungkus: ia membuka `https://shigotog0.github.io/ShigotoGov2/app.html` lewat Chrome (Trusted Web Activity). Semua perubahan di situs langsung terlihat di aplikasi, jadi APK **tidak perlu dibangun ulang** tiap kali situs berubah. Bangun ulang hanya kalau mengganti ikon, nama, atau alamat situs.

Aplikasi tidak meminta izin Android apa pun. Mikrofon dan suara dijalankan oleh Chrome, bukan oleh aplikasi ini, jadi izinnya diminta Chrome seperti di situs.

## Mengambil dan memasang APK

1. Buka halaman **Releases** repo ini, pilih rilis `apk-latest`, unduh `ShigotoGo.apk`.
   Tautan langsung: `https://github.com/ShigotoG0/ShigotoGov2/releases/download/apk-latest/ShigotoGo.apk`
2. Buka berkas di HP, izinkan pemasangan dari sumber ini bila diminta.
3. Chrome harus terpasang di HP.

## Membangun ulang

- Otomatis setiap ada perubahan di folder `android/` (cabang `main` atau `android-app`).
- Manual: tab **Actions** > **Bangun APK Android** > **Run workflow** (tombol ini muncul setelah workflow ada di cabang `main`).
- Kalau build gagal, rilis **Build gagal** berisi log-nya.

## Kunci tanda tangan

Selama belum ada rahasia repo, tiap build dibuat dengan kunci sementara yang berbeda. Akibatnya APK baru **tidak bisa dipasang di atas** yang lama: hapus dulu aplikasi lama. Data situs tidak ikut hilang karena disimpan oleh Chrome, bukan oleh aplikasi pembungkus.

Untuk kunci tetap:

```
keytool -genkeypair -keystore shigotogo.jks -storetype PKCS12 -alias shigotogo -keyalg RSA -keysize 2048 -validity 10000
base64 -w0 shigotogo.jks
```

Lalu di GitHub: **Settings > Secrets and variables > Actions > New repository secret**, buat empat rahasia:

| Nama | Isi |
| --- | --- |
| `ANDROID_KEYSTORE_BASE64` | hasil perintah `base64` di atas |
| `ANDROID_KEYSTORE_PASSWORD` | kata sandi keystore |
| `ANDROID_KEY_ALIAS` | `shigotogo` |
| `ANDROID_KEY_PASSWORD` | kata sandi kunci (sama dengan kata sandi keystore) |

Simpan `shigotogo.jks` di tempat aman dan jangan masukkan ke repo. Kalau hilang, aplikasi tidak bisa diperbarui dengan kunci yang sama.

## Layar penuh tanpa bilah alamat

Sebelum situs "mengakui" aplikasinya, Chrome menampilkan aplikasi dengan bilah alamat di atas. Supaya layar penuh, Chrome harus menemukan file Digital Asset Links di **akar domain**: `https://shigotog0.github.io/.well-known/assetlinks.json`. Alamat `/ShigotoGov2/` tidak bisa dipakai untuk ini.

1. Pasang kunci tetap (bagian di atas), lalu bangun ulang. Sidik jari SHA-256 sertifikat tertulis di catatan rilis.
2. Buat repo publik bernama `shigotog0.github.io`, aktifkan GitHub Pages (Settings > Pages > Deploy from a branch > `main` / root).
3. Di repo itu tambahkan berkas kosong `.nojekyll` dan `.well-known/assetlinks.json`:

```json
[{
  "relation": ["delegate_permission/common.handle_all_urls"],
  "target": {
    "namespace": "android_app",
    "package_name": "app.shigotogo",
    "sha256_cert_fingerprints": ["ISI_DENGAN_SHA-256_DARI_CATATAN_RILIS"]
  }
}]
```

4. Pastikan alamat file itu bisa dibuka di browser, pasang ulang APK, tutup paksa Chrome, lalu buka aplikasi.

## Membangun di komputer sendiri

Buka folder `android/` di Android Studio, atau jalankan `./gradlew assembleDebug` (butuh JDK 17 dan Android SDK).
