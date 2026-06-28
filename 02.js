const prompt = require("prompt-sync")();

let totalHari = parseInt(prompt("Masukkan jumlah hari:"));

let tahun = Math.floor(totalHari / 365);
let sisaSetelahTahun = (totalHari % 365);

let bulan = Math.floor(sisaSetelahTahun / 30);
let sisaSetelahBulan = (sisaSetelahTahun % 30);

let minggu = Math.floor(sisaSetelahBulan / 7);
let hari = (sisaSetelahBulan % 7);

let totalJam = (totalHari * 24);
let totalMenit = (totalHari * 24 * 60);
let totalDetik = (totalHari * 24 * 60 * 60);

console.log("Total hari: " + totalHari);
console.log("Hasil konversi: " + tahun + " tahun " + bulan + " bulan " + minggu + " minggu " + hari + " hari");
console.log("Setara dengan: " + totalJam + " jam");
console.log("Setara dengan: " + totalMenit + " menit");
console.log("Setara dengan: " + totalDetik + " detik");

console.log (
  "Hasil konversi:\n" +
  tahun + " tahun " + bulan + " bulan " + minggu + " minggu " + hari + " hari\n\n" +
  "Setara dengan:\n" +
  totalJam + " jam\n" +
  totalMenit + " menit\n" +
  totalDetik + " detik"
);