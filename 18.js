const prompt = require("prompt-sync")();

let bulan = parseInt(prompt("Masukkan nomor bulan (1-12): "));
let tahun = parseInt(prompt("Masukkan tahun: "));

let jumlahHari;

if (bulan == 1 || bulan == 3 || bulan == 5 || bulan == 7 || bulan == 8 || bulan == 10 || bulan == 12) {
    jumlahHari = 31;
}
else if (bulan == 4 || bulan == 6 || bulan == 9 || bulan == 11) {
    jumlahHari = 30;
}
else if (bulan == 2) {
    if ((tahun % 400 == 0) || (tahun % 4 == 0 && tahun % 100 != 0)) {
        jumlahHari = 29;
    } else {
        jumlahHari = 28;
    }
}
else {
    console.log("Nomor bulan tidak valid!");
    process.exit();
}

console.log("Jumlah hari pada bulan", bulan, "tahun", tahun, "adalah", jumlahHari);