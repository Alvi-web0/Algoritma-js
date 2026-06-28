const prompt = require("prompt-sync")();

let belanja = parseInt(prompt("Masukkan total belanja: "));

let hasil = belanja - (belanja % 25);

console.log("Hasil pembulatan: Rp" + hasil);