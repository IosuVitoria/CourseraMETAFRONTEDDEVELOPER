"use strict";

/*
====================================================
APUNTES EJECUTABLES: HIGH ORDER FUNCTIONS (HOF)
====================================================

Una High Order Function (HOF) es una función que:

1️⃣ Recibe otra función como parámetro
2️⃣ Devuelve una función
3️⃣ O ambas cosas

Las HOF son fundamentales en programación funcional.
====================================================
*/

console.log("\n==============================");
console.log("1️⃣ FUNCIÓN QUE RECIBE OTRA FUNCIÓN");
console.log("==============================");

/*
Aquí 'operacion' es una función que recibimos como parámetro.
*/

/**
 * @param {number} a
 * @param {number} b
 * @param {(x:number, y:number) => number} operacion
 * @returns {number}
 */
function calcular(a, b, operacion) {
  return operacion(a, b);
}

function sumar(x, y) {
  return x + y;
}

function multiplicar(x, y) {
  return x * y;
}

console.log("Suma:", calcular(4, 3, sumar));
console.log("Multiplicación:", calcular(4, 3, multiplicar));



console.log("\n==============================");
console.log("2️⃣ FUNCIÓN ANÓNIMA COMO ARGUMENTO");
console.log("==============================");

console.log(
  "Resta:",
  calcular(10, 5, function (x, y) {
    return x - y;
  })
);

console.log(
  "División:",
  calcular(10, 2, (x, y) => x / y)
);



console.log("\n==============================");
console.log("3️⃣ FUNCIÓN QUE DEVUELVE OTRA FUNCIÓN");
console.log("==============================");

/*
Closure + HOF
*/

/**
 * @param {number} factor
 * @returns {(n:number) => number}
 */
function crearMultiplicador(factor) {
  return function (n) {
    return n * factor;
  };
}

const porDos = crearMultiplicador(2);
const porCinco = crearMultiplicador(5);

console.log("2 x 4 =", porDos(4));
console.log("5 x 4 =", porCinco(4));



console.log("\n==============================");
console.log("4️⃣ MÉTODOS HOF DE ARRAYS");
console.log("==============================");

const numeros = [1, 2, 3, 4, 5];


// MAP → transforma
const duplicados = numeros.map(n => n * 2);
console.log("Map:", duplicados);


// FILTER → filtra
const pares = numeros.filter(n => n % 2 === 0);
console.log("Filter:", pares);


// REDUCE → acumula
const sumaTotal = numeros.reduce((acc, n) => acc + n, 0);
console.log("Reduce:", sumaTotal);



console.log("\n==============================");
console.log("5️⃣ COMPOSICIÓN DE FUNCIONES");
console.log("==============================");

/*
Combinar funciones pequeñas
*/

const doble = x => x * 2;
const masUno = x => x + 1;

function componer(f, g) {
  return function (x) {
    return f(g(x));
  };
}

const dobleLuegoMasUno = componer(masUno, doble);

console.log("Composición:", dobleLuegoMasUno(5));



console.log("\n==============================");
console.log("6️⃣ HOF EN UN TODO LIST");
console.log("==============================");

const tareas = [
  { texto: "Aprender JS", completada: true },
  { texto: "Practicar HOF", completada: false },
  { texto: "Estudiar closures", completada: false }
];

// Filtrar tareas pendientes
const pendientes = tareas.filter(t => !t.completada);
console.log("Pendientes:", pendientes);

// Obtener solo textos
const textos = tareas.map(t => t.texto);
console.log("Textos:", textos);

// Contar completadas
const completadas = tareas.reduce((acc, t) => {
  return t.completada ? acc + 1 : acc;
}, 0);

console.log("Completadas:", completadas);



console.log("\n==============================");
console.log("7️⃣ EJEMPLO PROFESIONAL: LOGGER HOF");
console.log("==============================");

/*
Una HOF que añade comportamiento extra
a otra función (decorator pattern)
*/

function withLogging(fn) {
  return function (...args) {
    console.log("Ejecutando función con argumentos:", args);
    const resultado = fn(...args);
    console.log("Resultado:", resultado);
    return resultado;
  };
}

function saludar(nombre) {
  return `Hola ${nombre}`;
}

const saludarConLog = withLogging(saludar);

saludarConLog("Carlos");



console.log("\n==============================");
console.log("8️⃣ HOF PARA VALIDACIÓN");
console.log("==============================");

function withValidation(fn) {
  return function (...args) {
    if (args.some(arg => arg == null)) {
      throw new Error("Argumentos inválidos");
    }
    return fn(...args);
  };
}

const sumaSegura = withValidation(sumar);

try {
  console.log("Suma segura:", sumaSegura(2, 3));
  console.log("Error:", sumaSegura(2, null));
} catch (error) {
  console.log("Error capturado:", error.message);
}



/*
====================================================
CONCLUSIÓN
====================================================

✔ Una HOF recibe o devuelve funciones
✔ Son la base de:
   - map
   - filter
   - reduce
   - composición
   - middlewares
   - decorators
✔ Permiten código reutilizable y modular
✔ Son fundamentales en React, Node, Express, etc.

Este archivo es completamente ejecutable
y sirve como apuntes prácticos.
====================================================
*/
