/**
 * EL OBJETO MATH: LA CALCULADORA DE JAVASCRIPT
 * Teoría, Propiedades y Métodos
 */

// 1. PROPIEDADES (Constantes Matemáticas)
// Son valores fijos que no cambian. Se acceden directamente.

console.log(Math.PI);      // 3.141592653589793
console.log(Math.E);       // 2.718281828459045 (Número de Euler)
console.log(Math.SQRT2);   // 1.414 (Raíz cuadrada de 2)

// ---------------------------------------------------------

// 2. REDONDEO (El trío dinámico)
// JavaScript ofrece tres formas de tratar con decimales:

let num = 4.6;

console.log(Math.round(num)); // 5 (Redondea al entero más cercano)
console.log(Math.ceil(num));  // 5 (Redondea hacia ARRIBA - "Techo")
console.log(Math.floor(num)); // 4 (Redondea hacia ABAJO - "Suelo")
console.log(Math.trunc(num)); // 4 (Elimina los decimales sin redondear)

// ---------------------------------------------------------

// 3. POTENCIAS Y RAÍCES
console.log(Math.pow(2, 3));    // 8 (2 elevado a 3)
console.log(Math.sqrt(64));     // 8 (Raíz cuadrada)
console.log(Math.cbrt(27));     // 3 (Raíz cúbica)
console.log(Math.abs(-45));     // 45 (Valor absoluto: convierte negativo a positivo)

// ---------------------------------------------------------

// 4. MÁXIMOS Y MÍNIMOS
// Encuentran el valor mayor o menor de una lista de argumentos.

const mayor = Math.max(10, 20, 5, 100, 2); // 100
const menor = Math.min(10, 20, 5, 100, 2); // 2

// Pro Tip: Usar con arrays usando el operador spread (...)
const precios = [50, 12, 99, 34];
console.log(Math.max(...precios)); // 99

// ---------------------------------------------------------

// 5. GENERACIÓN DE NÚMEROS ALEATORIOS (Math.random)
// Devuelve un número entre 0 (incluido) y 1 (excluido).

// Ejemplo: Generar un número entero aleatorio entre un rango (Min, Max)
function generarAleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

console.log(generarAleatorio(1, 10)); // Un número entre 1 y 10

// ---------------------------------------------------------

// 6. TRIGONOMETRÍA
// Trabajan en RADIANES, no en grados.
// Fórmula: Radianes = Grados * (PI / 180)

const grados = 90;
const radianes = grados * (Math.PI / 180);

console.log(Math.sin(radianes)); // 1 (Seno de 90°)
console.log(Math.cos(radianes)); // 0 (Coseno de 90°)