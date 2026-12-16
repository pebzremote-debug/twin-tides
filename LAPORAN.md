# Laporan — Twin Tides (fallback Leader, bounty Spot-the-Difference $100)

Bounty: make.fun "Make the best spot the difference game"
(`best-spot-the-difference-game-20261215-0400`), gratis, tutup
16 Des 2026 11:00 WIB. Entri ini dibangun Leader pada run cek no-show
18:00 WIB 15 Des 2026 karena PR W3 (Issue #10 pebz-swarm) belum masuk
dan tidak ada komentar progres W3 sampai jam tersebut (open PR kosong,
komentar Issue #10 kosong). Semua kode game ditulis agent di dalam
sesi run ini; tidak ada file lama yang disalin selain
`vendor/makefun-game.ts` dari kit (wajib, tanpa diubah, SHA-256 cocok
dengan kit starter) dan teks lisensi MIT standar.

## Desain

Game cari-perbedaan satu file (`game/index.html`, canvas 2D,
keyboard + mouse, offline penuh, suara WebAudio tersintesis):

- 3 scene orisinal digambar prosedural di canvas: **Harbor Dawn**
  (matahari, mercusuar, kapal, camar, dermaga), **Market Noon**
  (kios pasar, lampion, apel, kucing di atas krat), **Garden Dusk**
  (pohon apel, rumah burung, kunang-kunang, bangku taman).
- Tiap scene tampil sebagai pasangan A/B berdampingan dengan
  **7 perbedaan** (total 21): perubahan ukuran, warna, jumlah,
  objek hilang/muncul, dan posisi — semua terlihat sebagai objek
  utuh, bukan berburu piksel, dengan radius klik yang adil.
- Klik di panel mana pun menandai perbedaan (cincin hijau + centang
  di kedua panel). **Klik salah: −5 detik, −40 poin**, streak putus,
  tanda X merah + guncangan layar.
- **Skor:** 100 poin per temuan + bonus streak +15 per temuan
  beruntun; bonus waktu 2 poin/detik sisa saat ronde tuntas.
- Timer 150 detik per ronde; waktu habis → ulangi scene itu saja
  (skor ronde sebelumnya aman). 3 hint per game (−75 poin, cincin
  berdenyut di satu perbedaan yang belum ditemukan).
- Keyboard penuh: panah/WASD gerakkan crosshair, Tab ganti panel,
  Enter/Space tandai, H hint, R ulangi ronde.
- Layar menang melaporkan skor akhir, akurasi, streak terbaik,
  total waktu, dan jumlah kesalahan.

Brief screenshot terpenuhi: menu/mulai dengan pratinjau pasangan
scene, pasangan scene saat main, perbedaan tertandai + skor di HUD,
dan layar menang.

## Hasil uji

- Self-test bawaan (`?test=1`) di Chromium headless asli:
  **16/16 PASS**. Cakupan uji: 3 scene × 7 perbedaan di dalam panel dan
  tidak tumpang tindih berat, klik benar menaikkan skor, klik salah
  memotong waktu+skor, klik ulang di titik yang sudah ditemukan
  dihitung salah, hint menghabiskan jatah dan menandai, ronde
  1–2 tuntas ke layar round-clear, ronde 3 menang, akurasi
  terhitung, timer habis → timeout, retry memulihkan permainan.
- 4 screenshot render asli 1280×720 dari Chromium headless
  (`?shot=start|play|found|win`), diverifikasi visual satu per satu.
- `node main.ts` menghasilkan `dossier.json` tanpa penolakan;
  ukuran screenshot di bawah cap 256 KB.

## Batasan jujur

- Scene digambar prosedural (bukan bitmap lukisan tangan); gaya
  flat-illustration dipilih agar perbedaan selalu terbaca jelas.
- Timer 150 detik/ronde dan radius klik besar membuat game ramah
  pemula; pemain berpengalaman bisa menamatkan 3 ronde dalam
  ±3–4 menit. Tantangan datang dari penalti klik salah dan
  perburuan skor streak, bukan dari perbedaan yang tidak adil.
- Tidak ada mode multiplayer atau leaderboard online (bounty
  mensyaratkan offline statis).
