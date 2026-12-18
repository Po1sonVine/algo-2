const prompt = require('prompt-sync')({sigint: true});

console.log("--------------------------------");
console.log("PENENTUAN JENIS SEGITIGA");
console.log("--------------------------------");

let a = Number(prompt("Masukkan sisi a: "));
let b = Number(prompt("Masukkan sisi b: "));
let c = Number(prompt("Masukkan sisi c (terpanjang): "));

let jenisSegitiga = "";

if (a + b <= c) {
    jenisSegitiga = "Bukan segitiga yang valid";
} else if (a * a + b * b === c * c) {
    jenisSegitiga = "Segitiga siku-siku";
} else if (a * a + b * b > c * c) {
    jenisSegitiga = "Segitiga lancip";
} else {
    jenisSegitiga = "Segitiga tumpul";
}

console.log(`
    Sisi Segitiga         : a = ${a}, b = ${b}, c = ${c}
    Jenis Segitiga        : ${jenisSegitiga}
`);