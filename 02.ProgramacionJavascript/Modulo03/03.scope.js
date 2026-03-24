"use strict";

/*
====================================================
APUNTES EJECUTABLES: SCOPE EN JAVASCRIPT
Ejemplo práctico: TODO LIST
====================================================

Vamos a ver:

1. Scope global
2. Scope de función
3. Scope de bloque
4. Closures
5. Encapsulación con IIFE
6. Problemas comunes

====================================================
*/


console.log("\n==============================");
console.log("1️⃣ SCOPE GLOBAL");
console.log("==============================");

/*
Variables globales pueden ser accedidas desde cualquier función.
*/

let appName = "Mi TODO App"; // scope global

function mostrarApp() {
  console.log("App:", appName);
}

mostrarApp();



console.log("\n==============================");
console.log("2️⃣ SCOPE DE FUNCIÓN");
console.log("==============================");

/*
Variables declaradas dentro de una función
NO son accesibles fuera.
*/

function crearTarea(texto) {
  let estado = "pendiente"; // scope local
  return { texto, estado };
}

const tarea1 = crearTarea("Aprender scope");
console.log(tarea1);

// console.log(estado); ❌ Error



console.log("\n==============================");
console.log("3️⃣ SCOPE DE BLOQUE (let / const)");
console.log("==============================");

/*
let y const respetan el bloque {}
*/

function ejemploBloque() {
  if (true) {
    let mensaje = "Estoy dentro del bloque";
    console.log(mensaje);
  }

  // console.log(mensaje); ❌ Error
}

ejemploBloque();



console.log("\n==============================");
console.log("4️⃣ PROBLEMA CLÁSICO: VAR");
console.log("==============================");

/*
var NO respeta el bloque, solo la función.
*/

function ejemploVar() {
  if (true) {
    var prueba = "Soy var";
  }

  console.log(prueba); // funciona (scope de función)
}

ejemploVar();



console.log("\n==============================");
console.log("5️⃣ CLOSURES EN UN TODO LIST");
console.log("==============================");

/*
Un closure ocurre cuando una función interna
recuerda variables del scope externo.
*/

function crearTodoList() {
  let tareas = []; // variable privada

  return {
    agregar(texto) {
      tareas.push({ texto, completada: false });
    },

    completar(index) {
      tareas[index].completada = true;
    },

    listar() {
      return tareas;
    }
  };
}

const miLista = crearTodoList();

miLista.agregar("Estudiar JS");
miLista.agregar("Practicar closures");
miLista.completar(0);

console.log("Tareas:", miLista.listar());

/*
Aquí tareas es PRIVADA.
No podemos acceder directamente:
*/

// console.log(miLista.tareas); ❌ undefined



console.log("\n==============================");
console.log("6️⃣ ENCAPSULACIÓN CON IIFE");
console.log("==============================");

/*
IIFE = Immediately Invoked Function Expression
Sirve para crear scope privado.
*/

const TodoApp = (function () {
  let tareas = [];

  function agregar(texto) {
    tareas.push({ texto, completada: false });
  }

  function listar() {
    return tareas;
  }

  return {
    agregar,
    listar
  };
})();

TodoApp.agregar("Tarea desde IIFE");
console.log("IIFE tareas:", TodoApp.listar());



console.log("\n==============================");
console.log("7️⃣ EJEMPLO DE PROBLEMA DE SCOPE EN BUCLES");
console.log("==============================");

/*
Clásico problema con var en loops
*/

for (var i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log("Con var:", i);
  }, 100);
}

/*
Solución con let
*/

for (let j = 0; j < 3; j++) {
  setTimeout(() => {
    console.log("Con let:", j);
  }, 200);
}



/*
====================================================
CONCLUSIÓN
====================================================

✔ Global → accesible en todo el archivo
✔ Función → solo dentro de la función
✔ Bloque → solo dentro de {}
✔ var → scope de función
✔ let/const → scope de bloque
✔ Closures permiten variables privadas
✔ IIFE permite encapsulación

Este archivo es completamente ejecutable
y sirve como apuntes prácticos.
====================================================
*/
