const prompt = require("prompt-sync")();

let bilangan = parseInt(prompt("Masukkan bilangan: "));

if (bilangan % 4 == 0) {
    console.log("Bilangan merupakan kelipatan 4");
} else {
    console.log("Bilangan bukan kelipatan 4");
}