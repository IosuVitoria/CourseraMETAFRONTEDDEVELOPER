/**
 * EL VACÍO EN JAVASCRIPT: UNDEFINED, NULL Y VALORES VACÍOS
 * Teoría de la ausencia de valor
 */

// ---------------------------------------------------------
// 1. UNDEFINED (La ausencia involuntaria)
// Significa que una variable ha sido declarada, pero aún no tiene un valor asignado.
// Es el valor por defecto que JS otorga a las cosas.

let valorX; 
console.log(valorX); // undefined

function sinRetorno() {}
console.log(sinRetorno()); // undefined (las funciones sin 'return' devuelven esto)

const objeto = { nombre: "Ana" };
console.log(objeto.edad); // undefined (propiedad que no existe)

// ---------------------------------------------------------
// 2. NULL (La ausencia intencional)
// Es un valor que el programador asigna para decir: "Sé que esto debería ser 
// un objeto, pero ahora mismo está vacío".

let usuarioActual = null; // El usuario no ha iniciado sesión todavía

// IMPORTANTE: typeof null es "object". Es un error histórico de JS.
console.log(typeof null); // "object"

// ---------------------------------------------------------
// 3. VALORES VACÍOS (Empty values)
// Aquí la variable SÍ tiene un valor y un tipo, pero su contenido es nulo o cero.

let cadenaVacia = "";      // Tipo: string. Longitud: 0.
let arrayVacio = [];       // Tipo: object. Longitud: 0.
let objetoVacio = {};      // Tipo: object. Sin llaves.
let numeroCero = 0;        // Tipo: number.

// ---------------------------------------------------------
// 4. COMPARACIONES: EL GRAN DILEMA
// Es vital entender la diferencia entre igualdad abstracta (==) y estricta (===).

console.log(null == undefined);  // true  (JS dice: "ambos son 'nada'")
console.log(null === undefined); // false (JS dice: "no son el mismo tipo")

// ¿Cómo comprobar si algo es "nada"?
let dato = obtenerDatoDeAPI();

if (dato == null) {
    // Esto atrapa tanto 'null' como 'undefined'. Es un truco común.
    console.log("El dato es nulo o indefinido");
}

// ---------------------------------------------------------
// 5. VALORES "FALSY" (Lo que cuenta como falso)
// En JavaScript, en un contexto booleano (como un 'if'), estos valores fallan:

if (!undefined) console.log("undefined es falsy");
if (!null)      console.log("null es falsy");
if (!0)         console.log("0 es falsy");
if (!"")        console.log("String vacío es falsy");
if (!NaN)       console.log("NaN es falsy");

// OJO: Los arrays y objetos vacíos [] y {} son TRUTHY (cuentan como verdadero).
if ([]) console.log("Un array vacío SIEMPRE es true");

// ---------------------------------------------------------
// 6. OPERADORES MODERNOS PARA MANEJAR EL VACÍO (ES2020+)

// a. Operador de Coalescencia Nula (??)
// Solo usa el valor de la derecha si el de la izquierda es null o undefined.
let nombreServidor = null;
let nombreFinal = nombreServidor ?? "Default-Server"; // "Default-Server"

// b. Optional Chaining (?.)
// Evita errores al intentar acceder a propiedades de algo que podría ser null.
const config = { db: null };
// console.log(config.db.puerto); // ¡ERROR! Rompe el código.
console.log(config.db?.puerto);    // undefined (No rompe, se detiene antes)