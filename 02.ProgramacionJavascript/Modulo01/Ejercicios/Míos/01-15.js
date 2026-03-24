// --- 1. VARIABLES Y TIPOS PRIMITIVOS (1-15) ---
// 1. Declara una const con tu nombre y una let con tu edad e imprímelas.

const nombre = "Iosu";
let edad = 40;

console.log(`Mi nombre es ${nombre} y tengo ${edad} años.`)
// 2. Intercambia los valores de dos variables a y b sin crear una tercera variable.

let a = 15;
let b = 10;

b = a;

console.log(b)

// 3. Crea una variable null y otra undefined y comprueba su typeof.

let varUndefined;
let varnull = null;

console.log(typeof(varUndefined));
console.log(typeof(varnull));

// 4. Define un BigInt y súmale 1.

let otroGranNumero = BigInt("100000000000000000000000000000000000000000000000000000") + 1n;
console.log(otroGranNumero);

// 5. Crea un Symbol y úsalo como clave de un objeto.

const miSymbol = Symbol('id_unico');
const baseDeDatos = {
    [miSymbol]: "Valor oculto y único",
    nombre: "Servidor GIS"
};

// Para acceder a él, necesitas la referencia del Symbol:
console.log(baseDeDatos[miSymbol]);

// 6. Convierte el número 123 a String de dos formas distintas.

console.log(typeof(String(123)))

let numero = 123;

console.log(typeof(numero.toString()));

// 7. Convierte el string "456" a Number de dos formas distintas.

console.log(typeof(Number("456")));

let numero2 = "456";

console.log(typeof(parseInt(numero2)));

// 8. ¿Qué devuelve typeof NaN? Compruébalo.

console.log(typeof(NaN));

// 9. Crea una constante que guarde el valor de PI usando el objeto Number.

const PI = Number(Math.PI);
console.log(PI);

// 10. Usa Number.isSafeInteger() para comprobar si 2**53 - 1 es seguro.

console.log(Number.isSafeInteger(2**53 - 1));

// 11. Declara una variable sin valor e imprime su tipo.

let variable;

console.log(typeof(variable));

// 12. Crea un booleano a partir de la comparación de dos números.

let booleano = 18 > 17;
console.log(booleano);

// 13. Suma un número y un string y explica el resultado.

let numero1 = 123;
let string = "456";

console.log(numero1 + string);

console.log(string + numero1)

// 14. Crea un string usando backticks que incluya una variable.

console.log(`Mi número prefereido es: ${numero1}`);

// 15. Usa Boolean() para ver si el número 0 es truthy o falsy.

console.log(`El número 0 es para boolean: ${Boolean(0)}`);
