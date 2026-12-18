const prompt = require('prompt-sync')({sigint: true});

console.log('-----------');
console.log("KELIPATAN 4");
console.log('-----------');

let bilangan = Number(prompt("Masukkan bilangan bulat positif: "));

if (bilangan > 0) {
    if (bilangan % 4 === 0) {
        console.log(`${bilangan} adalah kelipatan 4.`);
    } else {
        console.log(`${bilangan} bukan kelipatan 4.`);
    }
} else {
    console.log("Bilangan tidak valid!");
}