/**
 * GUÍA DE ALMACENAMIENTO EN MATRICES (ARRAYS MULTIDIMENSIONALES)
 * Conceptos, manipulación y recorrido
 */

// 1. DEFINICIÓN
// Una matriz es una estructura de datos en filas (rows) y columnas (columns).
// En JS, se accede mediante índices: matriz[fila][columna]

const matriz = [
    [10, 20, 30], // Fila 0
    [40, 50, 60], // Fila 1
    [70, 80, 90]  // Fila 2
];

// Acceso básico:
console.log(matriz[1][2]); // 60 (Fila 1, Columna 2)

// ---------------------------------------------------------

// 2. CREACIÓN DINÁMICA
// A veces no conoces los datos de antemano. Así creas una matriz vacía de 3x3:
const filas = 3;
const columnas = 3;
let tablero = Array.from({ length: filas }, () => Array(columnas).fill(null));

tablero[0][0] = "X"; // Marcamos una posición
console.table(tablero); // console.table es ideal para visualizar matrices

// ---------------------------------------------------------

// 3. RECORRIDO DE MATRICES (Traversing)
// La forma más común es usar bucles anidados.

function imprimirMatriz(m) {
    for (let i = 0; i < m.length; i++) { // Recorre filas
        let filaTexto = "";
        for (let j = 0; j < m[i].length; j++) { // Recorre columnas de esa fila
            filaTexto += m[i][j] + "\t";
        }
        console.log(filaTexto);
    }
}

// ---------------------------------------------------------

// 4. MÉTODOS MODERNOS (Flat y Map)
// JavaScript moderno ofrece herramientas para "aplanar" o transformar matrices.

const numeros = [[1, 2], [3, 4], [5, 6]];

// a. flat(): Convierte la matriz en un array de una sola dimensión
const aplanado = numeros.flat(); // [1, 2, 3, 4, 5, 6]

// b. flatMap(): Mapea cada elemento y luego aplana el resultado
const duplicados = numeros.flatMap(fila => fila.map(n => n * 2)); 
// [2, 4, 6, 8, 10, 12]

// ---------------------------------------------------------

// 5. BÚSQUEDA EN MATRICES
// ¿Cómo saber si un valor existe en una estructura 2D?

function buscarEnMatriz(m, objetivo) {
    for (let i = 0; i < m.length; i++) {
        if (m[i].includes(objetivo)) {
            return { fila: i, columna: m[i].indexOf(objetivo) };
        }
    }
    return null;
}

// ---------------------------------------------------------

// 6. MATRICES IRREGULARES (Jagged Arrays)
// En JS, las sub-matrices no tienen por qué tener el mismo tamaño.
const irregular = [
    [1, 2],
    [3, 4, 5, 6],
    [7]
];

// ---------------------------------------------------------

// 7. APLICACIÓN PRÁCTICA: TRASPONER UNA MATRIZ
// Intercambiar filas por columnas (un clásico de algoritmos).

const original = [
    [1, 2],
    [3, 4],
    [5, 6]
];

const traspuesta = original[0].map((_, colIndex) => original.map(row => row[colIndex]));
// Resultado: [[1, 3, 5], [2, 4, 6]]