const prompt = require('prompt-sync')({sigint: true});

console.log("--------------------------------");
console.log("CEK BERAT BADAN IDEAL");
console.log("--------------------------------");

let tinggiBadan = Number(prompt("Masukkan tinggi badan (cm): "));
let beratBadan = Number(prompt("Masukkan berat badan (kg): "));

let beratIdeal = (tinggiBadan - 100) - ((tinggiBadan - 100) * 0.10);
let selisih = Math.abs(beratBadan - beratIdeal);
let status = "";

if (selisih <= 2) {
    status = "ideal";
} else {
    status = "tidak ideal";
}

console.log(`
    Tinggi Badan          : ${tinggiBadan} cm
    Berat Badan           : ${beratBadan} kg
    Berat Badan Ideal     : ${beratIdeal} kg
    Status                : ${status}
`);