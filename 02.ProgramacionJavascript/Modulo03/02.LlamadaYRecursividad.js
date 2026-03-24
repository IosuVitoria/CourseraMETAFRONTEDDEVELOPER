"use strict";

/*
====================================================
APUNTES EJECUTABLES: LLAMADA DE FUNCIONES Y RECURSIVIDAD
====================================================

Temas:
1. Cómo se llaman las funciones
2. Parámetros vs argumentos
3. Stack de ejecución
4. Scope
5. Recursividad
6. Caso base
7. Recursión indirecta
8. Errores comunes
====================================================
*/


console.log("\n==============================");
console.log("1️⃣ LLAMADA BÁSICA DE FUNCIÓN");
console.log("==============================");

/*
Una función se ejecuta cuando la llamamos con ().
*/

function saludar() {
  console.log("Hola 👋");
}

saludar(); // llamada



console.log("\n==============================");
console.log("2️⃣ PARÁMETROS VS ARGUMENTOS");
console.log("==============================");

/*
Parámetros → lo que declara la función
Argumentos → lo que enviamos al llamarla
*/

function sumar(a, b) { // parámetros
  return a + b;
}

console.log("Resultado:", sumar(3, 4)); // argumentos



console.log("\n==============================");
console.log("3️⃣ STACK DE EJECUCIÓN (CALL STACK)");
console.log("==============================");

/*
Las funciones se apilan en el call stack.
La última en entrar es la primera en salir (LIFO).
*/

function funcionA() {
  console.log("Entrando en A");
  funcionB();
  console.log("Saliendo de A");
}

function funcionB() {
  console.log("Entrando en B");
  console.log("Saliendo de B");
}

funcionA();



console.log("\n==============================");
console.log("4️⃣ SCOPE (ÁMBITO)");
console.log("==============================");

let variableGlobal = "Soy global";

function mostrarScope() {
  let variableLocal = "Soy local";
  console.log(variableGlobal);
  console.log(variableLocal);
}

mostrarScope();
// console.log(variableLocal); // ❌ Error (no existe fuera)



console.log("\n==============================");
console.log("5️⃣ INTRODUCCIÓN A RECURSIVIDAD");
console.log("==============================");

/*
Una función recursiva es aquella que se llama a sí misma.
Debe tener:

1. Caso base (condición de parada)
2. Caso recursivo (donde se vuelve a llamar)
*/

function cuentaAtras(n) {
  if (n === 0) { // caso base
    console.log("Fin 🚀");
    return;
  }

  console.log(n);
  cuentaAtras(n - 1); // llamada recursiva
}

cuentaAtras(5);



console.log("\n==============================");
console.log("6️⃣ EJEMPLO CLÁSICO: FACTORIAL");
console.log("==============================");

/*
n! = n * (n - 1)!
0! = 1 (caso base)
*/

/**
 * @param {number} n
 * @returns {number}
 */
function factorial(n) {
  if (n === 0) return 1; // caso base
  return n * factorial(n - 1); // recursión
}

console.log("Factorial 5:", factorial(5));



console.log("\n==============================");
console.log("7️⃣ TRAZADO DEL STACK EN RECURSIÓN");
console.log("==============================");

/*
factorial(3)
→ 3 * factorial(2)
→ 2 * factorial(1)
→ 1 * factorial(0)
→ 1
*/

console.log("Factorial 3:", factorial(3));



console.log("\n==============================");
console.log("8️⃣ RECURSIÓN CON ARRAYS");
console.log("==============================");

/*
Sumar elementos de un array recursivamente
*/

function sumarArray(arr) {
  if (arr.length === 0) return 0; // caso base
  return arr[0] + sumarArray(arr.slice(1));
}

console.log("Suma array:", sumarArray([1, 2, 3, 4]));



console.log("\n==============================");
console.log("9️⃣ RECURSIÓN INDIRECTA");
console.log("==============================");

/*
Cuando dos funciones se llaman entre sí.
*/

function esPar(n) {
  if (n === 0) return true;
  return esImpar(n - 1);
}

function esImpar(n) {
  if (n === 0) return false;
  return esPar(n - 1);
}

console.log("¿4 es par?", esPar(4));
console.log("¿5 es impar?", esImpar(5));



console.log("\n==============================");
