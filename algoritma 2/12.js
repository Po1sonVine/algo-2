const prompt = require('prompt-sync')({sigint: true});

console.log("------------------");
console.log("PERHITUNGAN DISKON");
console.log("------------------");

let totalBelanja = Number(prompt("Masukkan nilai total belanja: Rp"));

let diskon = 0;
let belanja = 0;

if (totalBelanja > 100000) {
    diskon = totalBelanja * 0.10;
} else {
    diskon = 0;
}

belanja = totalBelanja - diskon;

console.log(`
    Total Belanja         : Rp${totalBelanja}
    Diskon Harga          : Rp${diskon}
    Nilai Belanja Akhir   : Rp${belanja}
`);