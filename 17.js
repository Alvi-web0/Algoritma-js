let jam = 23;
let menit = 59;
let detik = 12;

detik = detik + 1;

if (detik === 60) {
    detik = 0;         
    menit = menit + 1; 

    if (menit === 60) {
        menit = 0;     
        jam = jam + 1;  

        if (jam === 24) {
            jam = 0;   
        }
    }
}

console.log("Jam baru setelah ditambah 1 detik adalah:");
console.log(jam + ":" + menit + ":" + detik);