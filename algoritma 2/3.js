const prompt = require('prompt-sync')({sigint: true});
 
console.log("--------------")
console.log("BILANGAN BULAT")
console.log("--------------");

let bilangan = Number(prompt("Masukkan sebuah bilangan bulat: "));

if (bilangan > 0) {
  console.log("Bilangan Positif");
} else if (bilangan < 0) {
  console.log("Bilangan Negatif");
} else {
  console.log("Nol");
}