/**
 * GUÍA MAESTRA DE FUNCIONES EN JAVASCRIPT
 * 2026 Edition - Teoría y Práctica
 */

// 1. ¿QUÉ ES UNA FUNCIÓN?
// Es un bloque de código diseñado para realizar una tarea específica. 
// Se ejecuta cuando "algo" lo invoca (lo llama).
// Beneficios: Reutilización de código, modularidad y legibilidad.

// ---------------------------------------------------------

// 2. DECLARACIÓN DE FUNCIONES (Function Declaration)
// Es la forma clásica. Tienen "Hoisting", lo que significa que puedes 
// llamarlas antes de que aparezcan en el código.

saludar("Mundo"); // Funciona gracias al hoisting

function saludar(nombre) {
    return `Hola, ${nombre}!`;
}

// ---------------------------------------------------------

// 3. EXPRESIONES DE FUNCIÓN (Function Expression)
// Aquí la función se guarda en una variable. No tienen hoisting.
const sumar = function(a, b) {
    return a + b;
};
console.log(sumar(5, 10)); // 15

// ---------------------------------------------------------

// 4. FUNCIONES FLECHA (Arrow Functions) - ES6
// Son más cortas y tienen un comportamiento diferente con la palabra 'this'.
const multiplicar = (a, b) => a * b; 

// Si solo tiene un parámetro, no necesita paréntesis:
const cuadrado = x => x * x;

// ---------------------------------------------------------

// 5. PARÁMETROS Y ARGUMENTOS
// Parámetros: Los nombres en la definición.
// Argumentos: Los valores reales que pasas al llamar.

// Parámetros por defecto:
function configurarUsuario(nombre = "Invitado", nivel = 1) {
    return `User: ${nombre}, Level: ${nivel}`;
}

// Parámetros Rest (...): Permiten recibir un número indefinido de argumentos como un array.
function sumarTodos(...numeros) {
    return numeros.reduce((acc, n) => acc + n, 0);
}
console.log(sumarTodos(1, 2, 3, 4, 5)); // 15

// ---------------------------------------------------------

// 6. FUNCIONES DE ORDEN SUPERIOR (Higher-Order Functions)
// Son funciones que reciben otras funciones como argumentos o devuelven funciones.
// Es la base de la programación funcional.

function operar(a, b, operacion) {
    return operacion(a, b);
}
console.log(operar(10, 5, (x, y) => x - y)); // 5 (Pasamos una resta)

// ---------------------------------------------------------

// 7. CLOSURES (Clausuras)
// Una función que "recuerda" el entorno en el que fue creada, 
// incluso después de que ese entorno haya terminado.

function crearContador() {
    let cuenta = 0; // Variable privada
    return function() {
        cuenta++;
        return cuenta;
    };
}
const miContador = crearContador();
console.log(miContador()); // 1
console.log(miContador()); // 2

// ---------------------------------------------------------

// 8. FUNCIONES AUTOINVOCADAS (IIFE)
// Se ejecutan justo en el momento en que se definen.
(function() {
    console.log("Este código se ejecuta solo y protege el scope global.");
})();

// ---------------------------------------------------------

// 9. FUNCIONES ASÍNCRONAS (Async / Await)
// Fundamentales para manejar peticiones a APIs o bases de datos sin bloquear el programa.

async function obtenerDatos() {
    try {
        // Simulamos una espera de red
        let respuesta = await new Promise(res => setTimeout(() => res("Datos recibidos"), 1000));
        console.log(respuesta);
    } catch (error) {
        console.error("Algo salió mal:", error);
    }
}

// ---------------------------------------------------------

// 10. RECURSIVIDAD
// Una función que se llama a sí misma. ¡Cuidado con el bucle infinito!
function factorial(n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}
console.log(factorial(5)); // 120