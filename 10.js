const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const UPAH_PER_JAM = 2000;
const UPAH_LEMBUR = 3000;

rl.question("Masukkan jumlah jam kerja selama seminggu: ", (jam) => {
    jam = Number(jam);

    let gaji;

    if (jam > 48) {
        let lembur = jam - 48;
        gaji = (48 * UPAH_PER_JAM) + (lembur * UPAH_LEMBUR);
    } else {
        gaji = jam * UPAH_PER_JAM;
    }

    console.log("Upah mingguan = Rp" + gaji);

    rl.close();
});