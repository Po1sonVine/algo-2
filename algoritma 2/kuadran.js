const prompt = require('prompt-sync')({sigint: true});

console.log("------------")
console.log("SOAL KUADRAN")
console.log("____________");

let x = Number(prompt("Masukkan nilai x: "))
let y = Number(prompt("Masukkan nilai y: "));
let kuadran;
if (x > 0 && y > 0) {
    kuadran = "I"
} else if (x < 0 && y > 0) {
    kuadran = "II"
} else if (x < 0 && y < 0) {
    kuadran = "III"
} else if (x > 0 && y < 0) {
    kuadran = "IV"
} else {
    console.log("Titik ini tak terletak di dalam kuadran mana pun")
}

console.log(`
    hasil : ${kuadran}
    `)