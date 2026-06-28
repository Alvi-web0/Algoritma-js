const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Masukkan nilai ujian: ", (nilai) => {
    nilai = Number(nilai);

    let indeks;

    if (nilai >= 80) {
        indeks = "A";
    } else if (nilai >= 70) {
        indeks = "B";
    } else if (nilai >= 55) {
        indeks = "C";
    } else if (nilai >= 40) {
        indeks = "D";
    } else {
        indeks = "E";
    }

    console.log("Nilai Ujian : " + nilai);
    console.log("Indeks Nilai: " + indeks);

    rl.close();
});