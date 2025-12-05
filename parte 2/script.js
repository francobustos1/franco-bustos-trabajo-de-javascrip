// =========================================================
// inicio del segundo trabajo
// =========================================================

// =========================================================
// Función que calcule el área de un triángulo
// =========================================================
function areaTriangulo(base, altura) {
  return (base * altura) / 2;
}
console.log("Área del triángulo:", areaTriangulo(5, 10));


// =========================================================
// Función anónima que determine si un número es par o impar
// =========================================================
const esPar = function(numero) {
  return numero % 2 === 0 ? "Par" : "Impar";
};
console.log("El número es:", esPar(7));


// =========================================================
// Función de flecha para multiplicar dos números
// =========================================================
const multiplicar = (a, b) => a * b;
console.log("Multiplicación:", multiplicar(4, 6));


// =========================================================
// Función que convierta una palabra a mayúsculas
// =========================================================
function aMayusculas(palabra) {
  return palabra.toUpperCase();
}
console.log("Palabra en mayúsculas:", aMayusculas("javascript"));


// =========================================================
// Función que reciba dos números y retorne el mayor
// =========================================================
function mayorDeDos(a, b) {
  return a > b ? a : b;
}
console.log("El mayor es:", mayorDeDos(12, 8));


// =========================================================
// Función que invierta una cadena
// =========================================================
function invertirCadena(texto) {
  return texto.split("").reverse().join("");
}
console.log("Cadena invertida:", invertirCadena("hola"));


// =========================================================
// Función que convierta grados Celsius a Fahrenheit
// =========================================================
function celsiusAFahrenheit(celsius) {
  return (celsius * 9/5) + 32;
}
console.log("30°C en Fahrenheit son:", celsiusAFahrenheit(30));


// =========================================================
// Función que verifique si una palabra es un palíndromo
// =========================================================
function esPalindromo(palabra) {
  const invertida = palabra.split("").reverse().join("");
  return palabra.toLowerCase() === invertida.toLowerCase();
}
console.log("¿Es palíndromo?:", esPalindromo("Radar"));


// =========================================================
// Función que calcule la suma de los números de un arreglo
// =========================================================
function sumaArreglo(numeros) {
  let suma = 0;
  for (let num of numeros) {
    suma += num;
  }
  return suma;
}
console.log("Suma total:", sumaArreglo([1, 2, 3, 4, 5]));


// =========================================================
// Funciones para simular una calculadora básica
// =========================================================
function sumar(a, b) { return a + b; }
function restar(a, b) { return a - b; }
function multiplicarCalc(a, b) { return a * b; }
function dividir(a, b) { return b !== 0 ? a / b : "Error: división por cero"; }

let operacion = "*";
let num1 = 8, num2 = 4;
let resultado;

switch (operacion) {
  case "+": resultado = sumar(num1, num2); break;
  case "-": resultado = restar(num1, num2); break;
  case "*": resultado = multiplicarCalc(num1, num2); break;
  case "/": resultado = dividir(num1, num2); break;
  default: resultado = "Operación no válida";
}

console.log("Resultado:", resultado);

// =========================================================
// fin del segundo trabajo
// =========================================================