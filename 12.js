const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Masukkan sebuah bilangan bulat: ", (bilangan) => {
    bilangan = Number(bilangan);

    if (bilangan > 0) {
        console.log("Bilangan positif");
    } else if (bilangan < 0) {
        console.log("Bilangan negatif");
    } else {
        console.log("Bilangan nol");
    }

    rl.close();
});