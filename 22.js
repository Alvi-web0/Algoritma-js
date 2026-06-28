const prompt = require("prompt-sync")();

let a = parseInt(prompt("Masukkan sisi a: "));
let b = parseInt(prompt("Masukkan sisi b: "));
let c = parseInt(prompt("Masukkan sisi c: "));

let jumlah = (a * a) + (b * b);
let sisiC = c * c;

if (jumlah == sisiC) {
    console.log("Segitiga siku-siku");
} else if (jumlah > sisiC) {
    console.log("Segitiga lancip");
} else {
    console.log("Segitiga tumpul");
}