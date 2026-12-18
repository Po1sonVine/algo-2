const prompt = require('prompt-sync')({sigint: true});

console.log("------------------");
console.log("BILANGAN BULAT 1-4");
console.log("------------------");

let angka = Number(prompt("Masukkan angka bulat (1-4): "));

switch (angka) {
    case 1:
        console.log("Satu");
        break;
    case 2:
        console.log("Dua");
        break;
    case 3:
        console.log("Tiga");
        break;
    case 4:
        console.log("Empat");
        break;
    default:
        console.log("Angka yang dimasukkan salah!");
}