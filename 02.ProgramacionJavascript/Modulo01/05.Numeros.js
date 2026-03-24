/**
 * PROFUNDIZANDO EN EL TIPO NUMBER Y MATH
 */

const logNum = (title) => {
    console.log(`\n%c# ${title}`, 'color: #27ae60; font-weight: bold; text-transform: uppercase;');
};

// 1. PROPIEDADES ESTÁTICAS (Límites del lenguaje)
logNum("1. Propiedades Estáticas de Number");

console.log("Número más grande permitido:", Number.MAX_VALUE);
console.log("Número más pequeño (positivo):", Number.MIN_VALUE);
console.log("Límite de precisión entera (Safe Integer):", Number.MAX_SAFE_INTEGER);
console.log("Representación de Infinito:", Number.POSITIVE_INFINITY);
console.log("NaN (Not a Number):", Number.NaN);

// 2. MÉTODOS DE FORMATEO (Propiedades de instancia)
logNum("2. Formateo y Precisión");

const pi = 3.1415926535;
const precio = 1250.85;

console.log("Fijar decimales (toFixed):", pi.toFixed(2)); // "3.14" (Retorna String)
console.log("Precisión total (toPrecision):", pi.toPrecision(4)); // "3.142"
console.log("Formato moneda (Intl.NumberFormat):", 
    new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(precio)
);

// 3. VALIDACIÓN
logNum("3. Métodos de Validación");

const valorRaro = "100px";
const numReal = 100;

console.log("¿Es un entero?", Number.isInteger(numReal)); // true
console.log("¿Es NaN? (isNaN):", Number.isNaN(NaN)); // true
console.log("¿Es un número finito?", Number.isFinite(1 / 0)); // false

// 4. CONVERSIÓN (Casting)
logNum("4. Parsing y Conversión");

console.log("De String a Entero (parseInt):", Number.parseInt("42.99")); // 42
console.log("De String a Flotante (parseFloat):", Number.parseFloat("42.99")); // 42.99
console.log("Conversión rápida con operador +:", +"500"); // 500 (Number)

// 5. OBJETO MATH (Propiedades matemáticas)
logNum("5. Operaciones con Math");

console.log("Valor absoluto:", Math.abs(-10));
console.log("Redondear al más cercano:", Math.round(4.6)); // 5
console.log("Redondear hacia arriba (Ceil):", Math.ceil(4.1)); // 5
console.log("Redondear hacia abajo (Floor):", Math.floor(4.9)); // 4
console.log("Máximo de una lista:", Math.max(10, 20, 5, 30));
console.log("Número aleatorio (0 a 1):", Math.random());