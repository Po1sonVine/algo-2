const prompt = require('prompt-sync')({sigint: true});

console.log("-------------")
console.log("TAHUN KABISAT")
console.log("_____________");

let tahun = Number(prompt("Masukkan tahun: "));

let tahunKabisat;
if ((tahun % 4 === 0 && tahun % 100 != 0) || tahun % 400 === 0) {
    tahunKabisat = "tahun kabisat"
} else {
    tahunKabisat = "bukan tahun kabisat"
}
console.log(tahunKabisat)