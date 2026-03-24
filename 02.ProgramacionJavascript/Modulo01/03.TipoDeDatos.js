/**
 * RESUMEN INTEGRAL DE TIPOS DE DATOS Y PROPIEDADES EN JS
 */

const logSection = (title) => {
    console.log(`\n%c--- ${title} ---`, 'color: #3498db; font-weight: bold; font-size: 12px;');
};

// 1. TIPOS PRIMITIVOS (Inmutables, por valor)
logSection("1. TIPOS PRIMITIVOS");

const string = "Hola Mundo";       // String
const number = 42.5;               // Number (integra enteros y flotantes)
const boolean = true;              // Boolean
const nullVar = null;              // Null (Intencionalmente vacío)
const undefinedVar = undefined;    // Undefined (Declarado pero no definido)
const symbol = Symbol('id');       // Symbol (Único e inmutable)
const bigInt = 9007199254740991n;  // BigInt (Para números muy grandes)

console.table([
    { tipo: typeof string, valor: string, propiedad: 'length: ' + string.length },
    { tipo: typeof number, valor: number, propiedad: 'toFixed(1): ' + number.toFixed(1) },
    { tipo: typeof boolean, valor: boolean, propiedad: 'N/A' },
    { tipo: typeof nullVar, valor: 'null', nota: 'Curiosidad: typeof null es "object"' },
    { tipo: typeof undefinedVar, valor: 'undefined' },
    { tipo: typeof symbol, valor: 'Symbol()', nota: 'Garantiza unicidad' },
    { tipo: typeof bigInt, valor: bigInt }
]);


// 2. OBJETOS Y PROPIEDADES (Mutables, por referencia)
logSection("2. OBJETOS (Tipos de Referencia)");

const usuario = {
    nombre: "Gemini",
    version: 3,
    online: true,
    saludar() { return "Hola!"; }
};

console.log("Objeto completo:", usuario);
console.log("Acceso a propiedad (punto):", usuario.nombre);
console.log("Acceso a propiedad (corchete):", usuario['version']);

// Métodos útiles de Object
console.log("Claves del objeto:", Object.keys(usuario));
console.log("Valores del objeto:", Object.values(usuario));


// 3. ARRAYS (Listas indexadas)
logSection("3. ARRAYS Y MÉTODOS");

const frutas = ["🍎", "🍌", "🥝"];
frutas.push("🍇"); // Añadir al final

console.log("Array original:", frutas);
console.log("Longitud (property .length):", frutas.length);
console.log("Primer elemento:", frutas[0]);

// Métodos de iteración profesional
const fraseFrutas = frutas.map(f => `Fruta: ${f}`);
console.log("Resultado de .map():", fraseFrutas);


// 4. VERIFICACIÓN DE TIPOS Y COERCIÓN
logSection("4. TEORÍA DE TIPADO");

console.log("¿Es Array?", Array.isArray(frutas)); // true
console.log("Coerción débil (5 + '5'):", 5 + '5'); // "55" (Number se vuelve String)
console.log("Coerción fuerte (5 == '5'):", 5 == '5'); // true
console.log("Igualdad estricta (5 === '5'):", 5 === '5'); // false (RECOMENDADO)


// 5. FUNCIONES (También son objetos)
logSection("5. FUNCIONES");

function sumar(a, b) { return a + b; }
const restar = (a, b) => a - b;

console.log("Tipo de una función:", typeof sumar);
console.log("Ejecución suma:", sumar(10, 5));