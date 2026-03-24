/*************************************************
 * VARIABLES Y TIPOS DE DATOS EN JAVASCRIPT
 * Archivo independiente
 *************************************************/

// ================================
// 1. VARIABLES: let y const
// ================================

// let → el valor puede cambiar
let edad = 30;
console.log("Edad inicial:", edad);

edad = 31;
console.log("Edad modificada:", edad);

// const → el valor NO puede reasignarse
const nombre = "Lucía";
console.log("Nombre:", nombre);

// nombre = "Ana"; // ❌ Error: no se puede reasignar una constante


// ================================
// 2. TIPOS DE DATOS BÁSICOS
// ================================

// number
let numeroEntero = 10;
let numeroDecimal = 2.5;

// string
let texto1 = "Hola";
let texto2 = 'Mundo';

// boolean
let esEstudiante = true;
let tieneTrabajo = false;

console.log("Número entero:", numeroEntero);
console.log("Número decimal:", numeroDecimal);
console.log("Textos:", texto1, texto2);
console.log("Booleanos:", esEstudiante, tieneTrabajo);


// ================================
// 3. undefined
// ================================

// Variable declarada sin valor
let sinDefinir;
console.log("Valor undefined:", sinDefinir);
console.log("Tipo de undefined:", typeof sinDefinir);


// ================================
// 4. null
// ================================

// Ausencia intencional de valor
let valorNulo = null;
console.log("Valor null:", valorNulo);
console.log("Tipo de null:", typeof valorNulo); // comportamiento histórico


// ================================
// 5. typeof (verificar tipos)
// ================================

console.log("Tipo de edad:", typeof edad);
console.log("Tipo de nombre:", typeof nombre);
console.log("Tipo de numeroEntero:", typeof numeroEntero);
console.log("Tipo de texto1:", typeof texto1);
console.log("Tipo de esEstudiante:", typeof esEstudiante);


// ================================
// 6. DIFERENCIAS IMPORTANTES
// ================================

// let vs const
let contador = 1;
contador = 2; // permitido

const PI = 3.1416;
// PI = 3.15; // ❌ no permitido

console.log("Contador:", contador);
console.log("PI:", PI);

// undefined vs null
let ejemploUndefined;
let ejemploNull = null;

console.log("ejemploUndefined:", ejemploUndefined);
console.log("ejemploNull:", ejemploNull);

console.log("typeof undefined:", typeof ejemploUndefined);
console.log("typeof null:", typeof ejemploNull);


// ================================
// FIN DEL ARCHIVO
// ================================
console.log("Fin del programa: variables y tipos");
