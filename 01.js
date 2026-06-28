const prompt = require("prompt-sync")();

let TotalDetik = parseInt(prompt("Masukkan Jumlah Detik:"));

let jam = Math.floor (TotalDetik / 3600);
let sisaSetelahjam = (TotalDetik % 3600);
let menit = Math.floor (sisaSetelahjam / 60);
let Detik = (sisaSetelahjam % 60);

console.log(`Total detik: ${TotalDetik}`);
console.log("Hasil konversi: " + jam + " jam " + menit + " menit " + Detik + " detik");

console.log("Hasil konversi: " + jam + " jam " + menit + " menit " + Detik + " detik");