const prompt = require('prompt-sync')({sigint: true});

console.log("--------------------------------");
console.log("KONVERSI KARAKTER DIGIT KE INTEGER");
console.log("--------------------------------");

let karA = prompt("[A] Masukkan karakter digit ('0'-'9'): ");
let hasilA = karA.charCodeAt(0) - '0'.charCodeAt(0);

let karB = prompt("[B] Masukkan karakter ('0'-'9'): ");
let hasilB = 0;

if (karB.length === 1 && karB >= '0' && karB <= '9') {
    hasilB = karB.charCodeAt(0) - '0'.charCodeAt(0);
} else {
    hasilB = -99;
}

console.log(`
    Hasil Konversi [A]    : ${hasilA}
    Hasil Konversi [B]    : ${hasilB}
`);