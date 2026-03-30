let num1 = Number(prompt("Escribe el primer número"));
let num2 = Number(prompt("Escribe el segundo número"));
let num3 = Number(prompt("Escribe el tercer número"));

if (num1 === num2 && num2 === num3) {
    alert("Los números son iguales");
}
let mayor = num1;
if (num2 > mayor) {
    mayor = num2;
}
if (num3 > mayor) {
    mayor = num3;
}
let menor = num1;
if (num2 < menor) {
    menor = num2;
}
if (num3 < menor) {
    menor = num3;
}
let centro;
if (num1 !== mayor && num1 !== menor) {
    centro = num1;
}
else if (num2 !== mayor && num2 !== menor) {
    centro = num2;
}
else {
    centro = num3;
}
document.getElementById("mayor").textContent =
"Mayor: " + mayor;
document.getElementById("centro").textContent =
"Centro: " + centro;
document.getElementById("menor").textContent =
"Menor: " + menor;