const prompt = require("prompt-sync")({sigint: true });

console.log("----------------------");
console.log("INDEKS NILAI MAHASISWA");
console.log("----------------------");

let nilai = Number(prompt("Masukkan nilai ujian: "));
let indeks;

switch (true) {
    case (nilai < 0 || nilai > 100):
        indeks = 'Nilai tidak valid! (Harus 0 - 100)';
        break;
    case (nilai >= 80):
        indeks = 'A';
        break;
    case (nilai >= 70):
        indeks = 'B';
        break;
    case (nilai >= 55):
        indeks = 'C';
        break;
    case (nilai >= 40):
        indeks = 'D';
        break;
    default:
        indeks = 'E';
}

console.log(`Indeks Nilai : ${indeks}`);