"use strict";

/*
========================================
DESESTRUCTURACIÓN EN JAVASCRIPT
Arrays y Objetos
Ejemplos ejecutables
========================================
*/


/*
----------------------------------------
1️⃣ DESESTRUCTURACIÓN DE ARRAYS (BÁSICO)
----------------------------------------
*/

const numeros = [10, 20, 30];

// forma clásica
const a = numeros[0];
const b = numeros[1];

// destructuring
const [x, y, z] = numeros;

console.log("=== ARRAY BÁSICO ===");
console.log(x, y, z);



/*
----------------------------------------
2️⃣ SALTAR POSICIONES
----------------------------------------
*/

const colores = ["rojo", "verde", "azul", "amarillo"];

const [primero, , tercero] = colores;

console.log("\n=== SALTAR POSICIONES ===");
console.log(primero);
console.log(tercero);



/*
----------------------------------------
3️⃣ VALORES POR DEFECTO EN ARRAYS
----------------------------------------
*/

const [uno, dos, tres = 99] = [1,2];

console.log("\n=== DEFAULT EN ARRAY ===");
console.log(uno, dos, tres);



/*
----------------------------------------
4️⃣ REST OPERATOR EN ARRAYS (...)
----------------------------------------
*/

const [head, ...resto] = [1,2,3,4,5];

console.log("\n=== REST ARRAY ===");
console.log(head);
console.log(resto);



/*
----------------------------------------
5️⃣ INTERCAMBIAR VARIABLES
----------------------------------------
*/

let m = 1;
let n = 2;

[m, n] = [n, m];

console.log("\n=== SWAP ===");
console.log(m, n);



/*
----------------------------------------
6️⃣ DESESTRUCTURACIÓN DE OBJETOS (BÁSICO)
----------------------------------------
*/

const persona = {
    nombre: "Ana",
    edad: 28,
    ciudad: "Madrid"
};

// destructuring
const {nombre, edad} = persona;

console.log("\n=== OBJETO BÁSICO ===");
console.log(nombre, edad);



/*
----------------------------------------
7️⃣ RENOMBRAR VARIABLES
----------------------------------------
*/

const {nombre: userName, ciudad: city} = persona;

console.log("\n=== RENOMBRAR ===");
console.log(userName, city);



/*
----------------------------------------
8️⃣ VALORES POR DEFECTO EN OBJETOS
----------------------------------------
*/

const {pais = "España"} = persona;

console.log("\n=== DEFAULT OBJETO ===");
console.log(pais);



/*
----------------------------------------
9️⃣ REST EN OBJETOS
----------------------------------------
*/

const {nombre: n2, ...otrosDatos} = persona;

console.log("\n=== REST OBJETO ===");
console.log(n2);
console.log(otrosDatos);



/*
----------------------------------------
🔟 DESESTRUCTURACIÓN EN PARÁMETROS
----------------------------------------
*/

function mostrarUsuario({nombre, edad}){
    console.log(`Usuario ${nombre}, edad ${edad}`);
}

console.log("\n=== EN FUNCIÓN ===");
mostrarUsuario(persona);



/*
----------------------------------------
1️⃣1️⃣ OBJETOS ANIDADOS
----------------------------------------
*/

const usuario = {
    id: 1,
    info: {
        nick: "coder123",
        email: "coder@mail.com"
    }
};

const {info: {nick, email}} = usuario;

console.log("\n=== ANIDADO ===");
console.log(nick, email);



/*
----------------------------------------
1️⃣2️⃣ ARRAY DE OBJETOS
----------------------------------------
*/

const usuarios = [
    {nombre:"Luis", edad:20},
    {nombre:"Marta", edad:25}
];

const [{nombre:nombre1}, {edad:edad2}] = usuarios;

console.log("\n=== ARRAY DE OBJETOS ===");
console.log(nombre1);
console.log(edad2);



/*
----------------------------------------
1️⃣3️⃣ CASO REAL: RESPUESTA DE API
----------------------------------------
*/

const response = {
    status: 200,
    data: {
        user: "Pedro",
        role: "admin"
    }
};

const {
    data: {user, role}
} = response;

console.log("\n=== CASO API ===");
console.log(user, role);



/*
----------------------------------------
RESUMEN
----------------------------------------

ARRAY:
const [a,b] = array

OBJETO:
const {prop} = objeto

RENOMBRAR:
const {prop:nuevoNombre}

DEFAULT:
const {prop=valor}

REST:
const {prop,...resto}

----------------------------------------
FIN
----------------------------------------
*/

console.log("\n=== FIN SCRIPT ===");
