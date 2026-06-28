const prompt = require("prompt-sync")();

let tinggi = parseInt(prompt("Masukkan tinggi badan (cm): "));
let berat = parseInt(prompt("Masukkan berat badan (kg): "));

let beratIdeal = tinggi - 100;
let selisih = berat - beratIdeal;

if (selisih >= -2 && selisih <= 2) {
    console.log("Berat badan ideal");
} else {
    console.log("Berat badan tidak ideal");
}