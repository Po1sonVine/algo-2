const prompt = require('prompt-sync')({sigint: true});

console.log("--------------------------------");
console.log("CLIPPING NILAI PIXEL [0..255]");
console.log("--------------------------------");

let nilaiPixel = Number(prompt("Masukkan nilai hasil operasi pixel: "));
let hasilClipping = 0;

if (nilaiPixel > 255) {
    hasilClipping = 255;
} else if (nilaiPixel < 0) {
    hasilClipping = 0;
} else {
    hasilClipping = nilaiPixel;
}

console.log(`
    Nilai Asli            : ${nilaiPixel}
    Nilai Setelah Clipping: ${hasilClipping}
`);