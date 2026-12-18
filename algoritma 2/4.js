const prompt = require('prompt-sync')({sigint: true});

console.log("------------")
console.log("RINCIAN GAJI")
console.log("------------")

const nama = prompt("Masukkan nama karyawan: ");
const golongan = prompt("Masukkan golongan (A/B/C/D): ").toUpperCase();
const jamKerja = Number(prompt("Masukkan jumlah jam kerja: "));

let upahPerJam = 0;
switch (golongan) {
    case 'A': upahPerJam = 4000; break;
    case 'B': upahPerJam = 5000; break;
    case 'C': upahPerJam = 6000; break;
    case 'D': upahPerJam = 7500; break;
    default:
        console.log("Golongan tidak valid!");
}

let jamNormal, jamLembur;
if (jamKerja > 48) {
    jamNormal = 48;
    jamLembur = jamKerja - 48;
} else {
    jamNormal = jamKerja;
    jamLembur = 0;
}

let gaji = (jamNormal * upahPerJam) + (jamLembur * 3000);

console.log(`
    Nama Karyawan   : ${nama}
    Golongan        : ${golongan}
    Jam Kerja       : ${jamKerja} jam
    Gaji per minggu : Rp${gaji}
`);