/**
 * EL OPERADOR TYPEOF EN JAVASCRIPT
 * Teoría, comportamientos y curiosidades
 */

// 1. TIPOS PRIMITIVOS
// Son los tipos básicos de datos.

console.log(typeof "Hola Mundo");     // "string"
console.log(typeof 42);               // "number"
console.log(typeof 3.14);             // "number" (no hay tipo float separado)
console.log(typeof true);             // "boolean"
console.log(typeof undefined);        // "undefined"
console.log(typeof Symbol("id"));     // "symbol"
console.log(typeof 90071992n);        // "bigint"

// ---------------------------------------------------------

// 2. EL "ERROR" HISTÓRICO: null
// Este es el comportamiento más famoso de JavaScript. 
// null NO es un objeto, pero typeof dice que sí por un error de diseño original.

console.log(typeof null);             // "object" ⚠️ (Error histórico de JS)

// ---------------------------------------------------------

// 3. OBJETOS Y FUNCIONES
// Aunque las funciones técnicamente son objetos, typeof las distingue.

console.log(typeof { nombre: "AI" }); // "object"
console.log(typeof [1, 2, 3]);        // "object" (Los arrays son objetos en JS)
console.log(typeof function(){});     // "function"
console.log(typeof Math);             // "object"

// ---------------------------------------------------------

// 4. USO CON VARIABLES NO DEFINIDAS
// typeof es el único operador seguro para variables que no existen.
// No lanza un error de "ReferenceError".

if (typeof variableInexistente === "undefined") {
    console.log("La variable no está declarada, pero el código no rompe.");
}

// ---------------------------------------------------------

// 5. TYPEOF VS INSTANCEOF
// typeof sirve para tipos primitivos. 
// Para saber si un objeto es de una clase específica, usamos instanceof.

class Persona {}
const juan = new Persona();

console.log(typeof juan);             // "object" (No ayuda mucho)
console.log(juan instanceof Persona); // true (Esto es más preciso para objetos)

// ---------------------------------------------------------

// 6. CASOS ESPECIALES Y EXPRESIONES
console.log(typeof NaN);              // "number" (Not A Number es de tipo numérico)
console.log(typeof (1 + 2));          // "number"
console.log(typeof typeof 1);         // "string" (porque devuelve el texto "number")

// ---------------------------------------------------------

// 7. FUNCIÓN DE UTILIDAD: Identificador Real de Tipos
// Como typeof falla con null y arrays, los desarrolladores suelen usar esta función:

function obtenerTipoReal(valor) {
    if (valor === null) return "null";
    if (Array.isArray(valor)) return "array";
    return typeof valor;
}

console.log(obtenerTipoReal(null));   // "null"
console.log(obtenerTipoReal([1,2]));  // "array"