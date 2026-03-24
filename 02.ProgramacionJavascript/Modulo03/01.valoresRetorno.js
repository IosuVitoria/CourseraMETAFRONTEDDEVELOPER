"use strict";

/*
====================================================
APUNTES EJECUTABLES: VALORES DE RETORNO EN JS
====================================================

En JavaScript una función puede devolver:

1. undefined
2. Tipos primitivos (number, string, boolean, etc.)
3. Objetos
4. Arrays
5. Funciones
6. Promesas
7. Múltiples valores (usando objetos o arrays)

Además:
- JS NO tiene tipado estático
- Podemos usar JSDoc para tipado asistido
====================================================
*/


console.log("\n==============================");
console.log("1️⃣ RETORNO UNDEFINED");
console.log("==============================");

/*
Si una función no tiene return,
devuelve automáticamente undefined.
*/
function sinRetorno() {
  console.log("Hola desde sinRetorno");
}

const resultado1 = sinRetorno();
console.log("Valor retornado:", resultado1);



console.log("\n==============================");
console.log("2️⃣ RETORNO DE TIPOS PRIMITIVOS");
console.log("==============================");

/**
 * Suma dos números
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
function sumar(a, b) {
  return a + b;
}

console.log("Suma:", sumar(4, 6));



console.log("\n==============================");
console.log("3️⃣ RETORNO DE OBJETOS (MÚLTIPLES VALORES)");
console.log("==============================");

/**
 * @param {string} nombre
 * @param {number} edad
 * @returns {{nombre: string, edad: number, esMayor: boolean}}
 */
function crearUsuario(nombre, edad) {
  return {
    nombre,
    edad,
    esMayor: edad >= 18
  };
}

const usuario = crearUsuario("Carlos", 22);
console.log("Usuario:", usuario);



console.log("\n==============================");
console.log("4️⃣ RETORNO DE ARRAYS");
console.log("==============================");

/**
 * @returns {number[]}
 */
function obtenerNumeros() {
  return [1, 2, 3, 4];
}

console.log("Array retornado:", obtenerNumeros());



console.log("\n==============================");
console.log("5️⃣ RETORNO DE FUNCIONES (CLOSURES)");
console.log("==============================");

/**
 * @param {number} factor
 * @returns {(numero: number) => number}
 */
function multiplicador(factor) {
  return function (numero) {
    return numero * factor;
  };
}

const porTres = multiplicador(3);
console.log("Multiplicador:", porTres(5));



console.log("\n==============================");
console.log("6️⃣ RETORNO DE PROMESAS");
console.log("==============================");

/**
 * @returns {Promise<string>}
 */
function obtenerDatos() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Datos recibidos");
    }, 1000);
  });
}

obtenerDatos().then((data) => {
  console.log("Promesa resuelta:", data);
});



console.log("\n==============================");
console.log("7️⃣ RETORNO CON MÚLTIPLES TIPOS");
console.log("==============================");

/**
 * Puede devolver string o null
 * @returns {string | null}
 */
function obtenerNombreAleatorio() {
  return Math.random() > 0.5 ? "Ana" : null;
}

console.log("Nombre aleatorio:", obtenerNombreAleatorio());



console.log("\n==============================");
console.log("8️⃣ SIMULANDO GENÉRICOS CON JSDOC");
console.log("==============================");

/*
JSDoc permite usar plantillas (genéricos simulados)
*/

/**
 * @template T
 * @param {T} valor
 * @returns {T}
 */
function identidad(valor) {
  return valor;
}

console.log("Identidad número:", identidad(123));
console.log("Identidad string:", identidad("Hola"));
console.log("Identidad objeto:", identidad({ a: 1 }));



console.log("\n==============================");
console.log("9️⃣ TIPADO BASADO EN CALLBACKS")
