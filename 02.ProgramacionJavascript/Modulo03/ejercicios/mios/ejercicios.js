// 🧠 Ejercicio 1 — Closure básico

// Crea una función:

// createCounter()

// Debe devolver otra función que:

// Cada vez que se llame, incremente un contador interno

// Devuelva el nuevo valor

// El contador no debe ser accesible desde fuera

console.log("EJERCICIO 1 ");

let createCounter = (function () {
    let contador = 0;
    return function () {
        return contador++;
    };
})();

console.log(createCounter());
console.log(createCounter()); 
console.log(createCounter())


// **Enunciado:**  
// Crea una función `obtenerLongitudADN(secuencia)` que reciba una cadena de ADN (por ejemplo `"ATCGGTA"`) y 
// devuelva su longitud.  
// Prueba la función con diferentes secuencias y muestra los resultados usando `console.log`.

console.log("EJERCICIO 2");

function obtenerLongitudADN (secuencia) {
    return Array.from(secuencia).length;
}

console.log("La longitud de la secuencia ATTAACAGATAGA es de " + obtenerLongitudADN("ATTAACAGATAGA"));
console.log("La longitud de la secuencia AAACAGATAGA es de " + obtenerLongitudADN("AAACAGATAGA"));
console.log("La longitud de la secuencia ATTAACAGAT es de " + obtenerLongitudADN("ATTAACAGAT"));

// **Enunciado:**  
// Se quiere calcular la **población de bacterias** que se duplica cada hora.  
// Crea una función recursiva `bacterias(horas)` que reciba un número de horas y devuelva el número de bacterias,
//  empezando con 1 bacteria en la hora 0.  
// Ejemplo: 

console.log("EJERCICIO 3"); 

function bacterias(horas) {
    if (horas === 0) {
        return 1;
    } else {
        return bacterias(horas - 1) * 2;
    }
}

console.log("En la hora 0 hay " + bacterias(0) + " bacterias");
console.log("En la hora 1 hay " + bacterias(1) + " bacterias");
console.log("En la hora 2 hay " + bacterias(2) + " bacterias");
console.log("En la hora 3 hay " + bacterias(3) + " bacterias");
console.log("En la hora 4 hay " + bacterias(4) + " bacterias");
console.log("En la hora 5 hay " + bacterias(5) + " bacterias");