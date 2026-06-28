let x = 3;
let y = -5;

if (x > 0 && y > 0) {
    console.log("Titik P terletak di Kuadran I");
} else if (x < 0 && y > 0) {
    console.log("Titik P terletak di Kuadran II");
} else if (x < 0 && y < 0) {
    console.log("Titik P terletak di Kuadran III");
} else if (x > 0 && y < 0) {
    console.log("Titik P terletak di Kuadran IV");
} else {
    console.log("Titik P tidak terletak di kuadran manapun");
}