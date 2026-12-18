const prompt = require('prompt-sync')({sigint: true});

console.log("--------------------------------");
console.log("PEMBULATAN BELANJA PECAHAN TERENDAH");
console.log("--------------------------------");

let totalBelanja = Number(prompt("Masukkan nilai total belanja: Rp"));
let pecahan = Number(prompt("Masukkan pecahan terendah (misal 25, 50, 100): Rp"));

let hasilBulat = Math.floor(totalBelanja / pecahan) * pecahan;
let selisih = totalBelanja - hasilBulat;

console.log(`
    Total Belanja Awal    : Rp${totalBelanja}
    Pecahan Acuan         : Rp${pecahan}
    Nilai Setelah Dibulat : Rp${hasilBulat}
    Selisih Pembulatan    : Rp${selisih}
`);