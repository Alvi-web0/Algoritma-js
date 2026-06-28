const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Masukkan tahun: ", (tahun) => {
    tahun = Number(tahun);

    if (tahun % 4 === 0) {
        console.log(tahun + " adalah tahun kabisat.");
    } else {
        console.log(tahun + " bukan tahun kabisat.");
    }

    rl.close();
});