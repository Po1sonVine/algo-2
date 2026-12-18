const prompt = require('prompt-sync')({sigint: true});

console.log("--------------");
console.log("DISKON BELANJA");
console.log("--------------");

let totalBelanja = Number(prompt("Masukkan total belanja: "));

let diskon = 0;
if (totalBelanja >= 100000) {
    diskon = 10 / 100;
}

const totalBayar = totalBelanja - (totalBelanja * diskon);

console.log(`Total Belanja: Rp${totalBelanja}
Diskon: ${diskon * 100}%
Total Bayar: Rp${totalBayar}`);