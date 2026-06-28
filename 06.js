let x = 261341;

let km = Math.floor(x / 100000);
x = x % 100000;

let m = Math.floor(x / 100);
let cm = x % 100;

console.log("Kilometer :", km);
console.log("Meter :", m);
console.log("Centimeter :", cm);