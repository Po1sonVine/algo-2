const prompt = require('prompt-sync')({sigint: true});

console.log("----")
console.log("GAJI")
console.log("----");

let jamKerja = Number(prompt("Masukkan jumlah jam kerja: "))
let gaji;
if (jamKerja < 48) {
    gaji = jamKerja * 2000
} else {
    gaji = jamKerja * 3000
}

console.log(`
    gaji per minggu : ${gaji}
    `);