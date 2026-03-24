// 1. Crea un array con 5 números y muestra su suma.

console.log("EJERCICIO 1");

let arrayNumeros = [1,2,3,4,5]

let suma = 0;

arrayNumeros.forEach(element => {
    suma += element
});

console.log(`La suma total de arraNumeros es: ${suma}`);

// 2. Dado un array de números, muestra solo los números pares.

console.log("EJERCICIO 2");

let arrayNumeros2 = [6,7,8,9,10];

let filtrado = arrayNumeros2.filter((element) => element % 2 == 0);
console.log(`Este es el array filtrado por números pares: ${filtrado}`);

// 3. Encuentra el número mayor de un array.

console.log("EJERCICIO 3");

let numMayor = Math.max(...arrayNumeros2);

console.log(`El número mayor de: ${arrayNumeros2} es : ${numMayor}`);

// 4. Encuentra el número menor de un array.

console.log("EJERCICIO 4");

let numMenor = Math.min(...arrayNumeros2);

console.log(`El número menor de: ${arrayNumeros2} es : ${numMenor}`);

// 5. Dado un array de strings, muestra su longitud total.

console.log("EJERCICIO 5");

let arrayStrings = ["HOLA", "soy", "Iosu", "y", "soy", "developer"];

console.log(arrayStrings.length);

// 6. Convierte un array de strings a mayúsculas.

console.log("EJERCICIO 6");

let transformado = arrayStrings.map(function mayusElemen (elemento) {
    return elemento.toUpperCase();
});

console.log("Array transformado: ", transformado);

// 7. Invierte el orden de un array sin usar .reverse().

console.log("EJERCICIO 7");

let arrayInvertido = [];

for (let i = arrayStrings.length - 1; i >=0 ; i--){
   arrayInvertido.push(arrayStrings[i]);
}

console.log(`Este es mi array final: ${arrayInvertido}`);

// 8. Cuenta cuántas veces aparece un número específico en un array.

console.log("EJERCICIO 8");

let arrayNumeros3 = [1,2,3,3,3,3,4,5]

function contarElementos (numero, array) {
    let contador = 0;
    array.map((elemento) => elemento === numero ? contador++ : contador = contador);
    return contador;
}

console.log("El número 3 en el array está: ", contarElementos(3, arrayNumeros3));

// 9. Elimina los elementos duplicados de un array.

console.log("EJERCICIO 9");

arrayNumeros3 = Array.from(new Set(arrayNumeros3));

console.log(`Este es el arrayNumeros3 sin elementos duplicados: ${arrayNumeros3}`);

// 10. Dado un array, crea otro con solo los valores mayores a 10.

console.log("EJERCICIO 10");

let arrayNumeros4 = [8, 9, 10, 11, 12];

let mayoresA10 = arrayNumeros4.filter(function (numero) {
    return numero > 10;
});

console.log("Mayores a 10:", mayoresA10);