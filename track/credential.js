// ============================================================================
// credential.js — Konfigurasi Kredensial Awal Tim (Hash SHA-256 + Salt)
// Dimuat oleh index.html melalui <script src="./credential.js"></script>.
//
// Catatan:
// - Nilai yang disimpan adalah `salt` dan `nipHash` (SHA-256 dari `${salt}:${nickname}:${nip}`),
//   bukan NIP mentah.
// - Pastikan `credential.js` berada di folder yang sama dengan `index.html` saat dijalankan
//   di `localhost` maupun GitHub Pages (`./credential.js`).
// - Untuk menambahkan anggota baru secara permanen, gunakan tombol
//   "Generator SHA-256 + Salt" di dalam dashboard Admin lalu salin objek
//   JSON-nya ke dalam array `window.WMC_CREDENTIALS` di bawah ini.
// ============================================================================

window.WMC_CREDENTIALS = [
  {
    nickname: 'ketua',
    salt: '8f4b21d9c3a7e05162489b3d7f10e4c2',
    nipHash: '1b8b423bf05e42466bfad9210777df8a7069823c97987c2463d514af685cb7ca',
    role: 'ADMIN',
    memberId: null,
    displayName: 'Ketua Tim (Admin)'
  },
  {
    nickname: 'raka',
    salt: '3a9c71e2b4d6f801552379ab1cd3e5f7',
    nipHash: 'b4ea4bcff5e496e4b4f3a3cb0c4b14d8e44c506c136a43aa0746cf773156b2e9',
    role: 'MEMBER',
    memberId: 'crew-1',
    displayName: 'Raka Pratama, S.Si., M.Si.'
  },
  {
    nickname: 'dian',
    salt: '6e1d43a8c7f290541182b6d9e3f5a7c1',
    nipHash: '4d5d882c011c0c4bd1b9cc5e30a46eb6ea75c4cf69703c0a8a3d52a866f6be42',
    role: 'MEMBER',
    memberId: 'crew-2',
    displayName: 'Dian Pertiwi, S.T.'
  },
  {
    nickname: 'bima',
    salt: 'c27f59a138e4b60d7193f5a2c8e4b160',
    nipHash: '03c1b30b04f58f48c0a80db147e5eb15df56f5355966a3c6fe23805be1270b37',
    role: 'MEMBER',
    memberId: 'crew-3',
    displayName: 'Bima Sakti Wijaya'
  }
];