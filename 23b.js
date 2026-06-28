const prompt = require("prompt-sync")();

let karakter = prompt("Masukkan sebuah karakter: ");

let angka;

if (karakter >= '0' && karakter <= '9') {
    angka = parseInt(karakter);
} else {
    angka = -99;
}

console.log("Nilai integer: " + angka);