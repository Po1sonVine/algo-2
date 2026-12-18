const prompt = require('prompt-sync')({sigint: true});

console.log("--------------------------------");
console.log("KONVERSI KE ANGKA ROMAWI");
console.log("--------------------------------");

let angkaA = Number(prompt("[A] Masukkan bilangan bulat (1 - 10): "));
let romawiA = "";

if (angkaA === 1) romawiA = "I";
else if (angkaA === 2) romawiA = "II";
else if (angkaA === 3) romawiA = "III";
else if (angkaA === 4) romawiA = "IV";
else if (angkaA === 5) romawiA = "V";
else if (angkaA === 6) romawiA = "VI";
else if (angkaA === 7) romawiA = "VII";
else if (angkaA === 8) romawiA = "VIII";
else if (angkaA === 9) romawiA = "IX";
else if (angkaA === 10) romawiA = "X";
else romawiA = "Di luar rentang 1-10";

let angkaB = Number(prompt("[B] Masukkan bilangan bulat positif sembarang: "));
let sisa = angkaB;
let romawiB = "";

const nilaiRomawi = [
    [1000, "M"],
    [900, "CM"],
    [500, "D"],
    [400, "CD"],
    [100, "C"],
    [90, "XC"],
    [50, "L"],
    [40, "XL"],
    [10, "X"],
    [9, "IX"],
    [5, "V"],
    [4, "IV"],
    [1, "I"]
];

for (let i = 0; i < nilaiRomawi.length; i++) {
    let nilai = nilaiRomawi[i][0];
    let simbol = nilaiRomawi[i][1];
    while (sisa >= nilai) {
        romawiB += simbol;
        sisa -= nilai;
    }
}

console.log(`
    Romawi [A] (1 - 10)   : ${romawiA}
    Romawi [B] (${angkaB})      : ${romawiB}
`);