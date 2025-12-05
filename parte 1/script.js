// =========================================================
// inicio del primer trabajo
// =========================================================

// =========================================================
// Verificar si un número es positivo o negativo
// =========================================================
let numero = parseFloat(prompt(" 3:"));
if (numero > 0) {
  console.log("El número es positivo");
} else if (numero < 0) {
  console.log("El número es negativo");
} else {
  console.log("El número es cero");
}

// =========================================================
//  Imprimir el día de la semana según número del 1 al 7
// =========================================================
let dia = parseInt(prompt("4:"));
switch (dia) {
  case 1:
    console.log("Lunes");
    break;
  case 2:
    console.log("Martes");
    break;
  case 3:
    console.log("Miércoles");
    break;
  case 4:
    console.log("Jueves");
    break;
  case 5:
    console.log("Viernes");
    break;
  case 6:
    console.log("Sábado");
    break;
  case 7:
    console.log("Domingo");
    break;
  default:
    console.log("Número no válido (1 al 7)");
    break;
}

// =========================================================
//  Bucle for que imprima los números del 1 al 10
// =========================================================
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// =========================================================
//  Calcular el factorial de un número con while
// =========================================================
let n = parseInt(prompt("8:"));
let factorial = 1;
let i = 1;
while (i <= n) {
  factorial *= i;
  i++;
}
console.log(`El factorial de ${n} es ${factorial}`);

// =========================================================
//  Determinar si una persona puede votar según su edad
// =========================================================
let edad = parseInt(prompt("22"));
if (edad >= 18) {
  console.log("Puedes votar 🗳️");
} else {
  console.log("No puedes votar aún ❌");
}

// =========================================================
//  Imprimir los números pares entre 1 y 20 con for
// =========================================================
for (let num = 2; num <= 20; num += 2) {
  console.log(num);
}

// =========================================================
//  switch según calificación (A, B, C, D, F)
// =========================================================
let nota = prompt("A:").toUpperCase();
switch (nota) {
  case "A":
    console.log("Excelente 👏");
    break;
  case "B":
    console.log("Muy bien 👍");
    break;
  case "C":
    console.log("Bien 😃");
    break;
  case "D":
    console.log("Suficiente 😐");
    break;
  case "F":
    console.log("Reprobado ❌");
    break;
  default:
    console.log("Calificación no válida");
    break;
}

// =========================================================
//  Sumar dos números si ambos son positivos
// =========================================================
let a = parseFloat(prompt(" 5:"));
let b = parseFloat(prompt("7:"));
if (a > 0 && b > 0) {
  console.log(`La suma es: ${a + b}`);
} else {
  console.log("Ambos números deben ser positivos");
}

// =========================================================
//  while que cuente de 10 a 1 en orden descendente
// =========================================================
let contador = 10;
while (contador >= 1) {
  console.log(contador);
  contador--;
}

// =========================================================
//  Calculadora básica: sumar o restar según operador
// =========================================================
let num1 = parseFloat(prompt("7:"));
let num2 = parseFloat(prompt("5:"));
let operador = prompt("-:");

if (operador === "+") {
  console.log(`Resultado: ${num1 + num2}`);
} else if (operador === "-") {
  console.log(`Resultado: ${num1 - num2}`);
} else {
  console.log("Operador no válido");
}

// =========================================================
// fin del primer trabajo
// =========================================================