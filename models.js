// ===== DAFTAR BARANG: dipakai oleh index.html (beranda) dan ar.html (aplikasi AR) =====
// name  : nama barang.
// file  : path file .glb (satuan meter).
// scale : pengali ukuran. 1 = model sudah dalam meter.
//         Jika model terbaca 100x terlalu besar (cm), isi 0.01. Jika 1000x (mm), isi 0.001.
// rotX  : putar model di sumbu X (derajat) jika model tampil rebah/terbalik, mis. -90 atau 90.
// Opsional:
// desc     : keterangan singkat, tampil di kartu beranda dan detail di halaman AR.
// thumb    : path gambar mini, mis. 'models/thumbs/patung.jpg'.
//            Biarkan kosong ('') supaya gambar mini dibuat otomatis dari model 3D.
// category : kelompok barang, mis. 'Patung', 'Perabot'. Filter kategori muncul otomatis di halaman AR.
export const MODELS = [
  { name: 'Patung', file: 'models/fotnon%20ar.glb', scale: 0.01, rotX: 0,
    desc: 'Patung hasil pemodelan fotogrametri.', thumb: '' },
  { name: 'Sepatu', file: 'models/sepatu.glb', scale: 1, rotX: 0,
    desc: 'Sepatu hasil pemodelan fotogrametri.', thumb: '' },
  { name: 'Mouse', file: 'models/mouse.glb', scale: 1, rotX: 0,
    desc: 'Mouse hasil pemodelan fotogrametri.', thumb: '' },
  { name: 'Keyboard', file: 'models/keyboard.glb', scale: 1, rotX: 0,
    desc: 'Keyboard hasil pemodelan fotogrametri.', thumb: '' },
  // Tambah benda lain di sini, contoh:
  // { name: 'Lampu', file: 'models/lampu.glb', scale: 1, rotX: 0, desc: 'Lampu meja belajar.', thumb: '' },
];
