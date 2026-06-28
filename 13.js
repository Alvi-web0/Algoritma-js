const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Masukkan nama karyawan: ", (nama) => {
    rl.question("Masukkan golongan (A/B/C/D): ", (golongan) => {
        rl.question("Masukkan jumlah jam kerja: ", (jam) => {

            jam = Number(jam);
            golongan = golongan.toUpperCase();

            let upahPerJam;

            switch (golongan) {
                case "A":
                    upahPerJam = 4000;
                    break;
                case "B":
                    upahPerJam = 5000;
                    break;
                case "C":
                    upahPerJam = 6000;
                    break;
                case "D":
                    upahPerJam = 7500;
                    break;
                default:
                    console.log("Golongan tidak valid!");
                    rl.close();
                    return;
            }

            let gaji;

            if (jam > 48) {
                let lembur = jam - 48;
                gaji = (48 * upahPerJam) + (lembur * 3000);
            } else {
                gaji = jam * upahPerJam;
            }

            console.log("\n===== HASIL =====");
            console.log("Nama Karyawan : " + nama);
            console.log("Golongan      : " + golongan);
            console.log("Jam Kerja     : " + jam);
            console.log("Gaji Mingguan : Rp" + gaji);

            rl.close();
        });
    });
});