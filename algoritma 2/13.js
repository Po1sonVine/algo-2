
const prompt = require("prompt-sync")({ sigint: true });

console.log('----------------------------');
console.log("NILAI TERKECIL KE NILAI TERBESAR");
console.log('----------------------------');

let a = Number(prompt("Masukkan nilai a : "));
let b = Number(prompt("Masukkan nilai b : "));
let c = Number(prompt("Masukkan nilai c : "));

let terbesar = a;
let terkecil = a;
let tengah;

if (b > terbesar) {
    terbesar = b;
}
if (c > terbesar) {
    terbesar = c;
}

if (b < terkecil) {
    terkecil = b;
}
if (c < terkecil) {
    terkecil = c;
}

if (a !== terbesar && a !== terkecil) {
    tengah = a;
} else if (b !== terbesar && b !== terkecil) {
    tengah = b;
} else {
    tengah = c;
}

console.log(`Urutan dari terkecil ke terbesar : ${terkecil}, ${tengah}, ${terbesar}`);