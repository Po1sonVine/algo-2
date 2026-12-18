const prompt = require('prompt-sync')({sigint: true});

console.log("--------------------------------");
console.log("PENGURUTAN 3 BILANGAN BULAT");
console.log("--------------------------------");

let a = Number(prompt("Masukkan bilangan ke-1: "));
let b = Number(prompt("Masukkan bilangan ke-2: "));
let c = Number(prompt("Masukkan bilangan ke-3: "));

let temp = 0;

if (a > b) {
    temp = a;
    a = b;
    b = temp;
}
if (a > c) {
    temp = a;
    a = c;
    c = temp;
}
if (b > c) {
    temp = b;
    b = c;
    c = temp;
}

console.log(`
    Bilangan Terurut      : ${a}, ${b}, ${c}
`);