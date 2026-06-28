let tgl1 = 10;
let bln1 = 5;
let thn1 = 2024;

let tgl2 = 20;
let bln2 = 7;
let thn2 = 2025;

let total1 = thn1 * 365 + bln1 * 30 + tgl1;
let total2 = thn2 * 365 + bln2 * 30 + tgl2;

let selisih = Math.abs(total2 - total1);

let tahun = Math.floor(selisih / 365);
selisih = selisih % 365;

let bulan = Math.floor(selisih / 30);
let hari = selisih % 30;

console.log("Selisih:");
console.log("Tahun :", tahun);
console.log("Bulan :", bulan);
console.log("Hari :", hari);