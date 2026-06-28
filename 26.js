const prompt = require("prompt-sync")();

let pixel = parseInt(prompt("Masukkan nilai pixel: "));

if (pixel > 255) {
    pixel = 255;
} else if (pixel < 0) {
    pixel = 0;
}

console.log("Hasil clipping: " + pixel);