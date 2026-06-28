const prompt = require("prompt-sync")();

let totalBelanja = parseFloat(prompt("Masukkan total belanja: "));
let diskon = 0;
let totalBayar;

if (totalBelanja > 100000) {
    diskon = totalBelanja * 0.10;
}

totalBayar = totalBelanja - diskon;

console.log("Diskon: Rp" + diskon);
console.log("Total bayar: Rp" + totalBayar);