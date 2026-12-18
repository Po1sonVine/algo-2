const prompt = require("prompt-sync")({ sigint: true });

console.log("---");
console.log("JAM");
console.log("---");

let hour = Number(prompt("Masukkan jam: "));
let minute = Number(prompt("Masukkan menit: "));
let second = Number(prompt("Masukkan detik: "));

const Jam_detik = 3600
const menit_detik = 60;

const jam_lama = hour * Jam_detik + minute * menit_detik + second;
const jam_baru = jam_lama + 1;

let hh = mm = ss = 0;

hh = (jam_baru / Jam_detik) % 24;
let sisa = jam_baru % Jam_detik;

mm = (sisa / menit_detik) % 60;
sisa = sisa % menit_detik;
ss = sisa;

hh = hh > 10 ? hh : "0" + hh;
mm = mm > 10 ? mm : "0" + mm;
ss = ss > 10 ? ss : "0" + ss;

console.log(`${hh}:${mm}:${ss}`);