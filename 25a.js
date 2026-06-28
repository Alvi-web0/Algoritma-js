const prompt = require("prompt-sync")();

let angka = parseInt(prompt("Masukkan bilangan (1-10): "));

if (angka == 1) {
    console.log("I");
} else if (angka == 2) {
    console.log("II");
} else if (angka == 3) {
    console.log("III");
} else if (angka == 4) {
    console.log("IV");
} else if (angka == 5) {
    console.log("V");
} else if (angka == 6) {
    console.log("VI");
} else if (angka == 7) {
    console.log("VII");
} else if (angka == 8) {
    console.log("VIII");
} else if (angka == 9) {
    console.log("IX");
} else if (angka == 10) {
    console.log("X");
} else {
    console.log("Input tidak valid");
}