
// --- 1. FUNDAMENTOS DE OBJETOS ---

// 1. Crea un objeto llamado 'coche' con propiedades: marca, modelo y encendido (booleano).

console.log("\n==============================");
console.log("EJERCICIO 1: FUNDAMENTOS DE OBJETOS");
console.log("==============================");

class Coche {
    constructor(marca, modelo, encendido) {
        this.marca = marca;
        this.modelo = modelo;
        this.encendido = encendido;
    }
}

// 2. Añade un método al objeto 'coche' llamado 'arrancar' que cambie 'encendido' a true y muestre un mensaje en consola.

console.log("\n==============================");
console.log("EJERCICIO 2: FUNDAMENTOS DE OBJETOS");
console.log("==============================");

class Coche2 {
    
    constructor(marca, modelo, encendido) {
        this.marca = marca;
        this.modelo = modelo;
        this.encendido = encendido;
    }
    
    arrancar() {
        this.encendido = true;
        console.log("El coche ha arrancado.");
    }
}


// 3. Accede a la propiedad 'modelo' usando la notación de corchetes [].

console.log("\n==============================");
console.log("EJERCICIO 3: FUNDAMENTOS DE OBJETOS");
console.log("==============================");

let coche = new Coche ("Opel", "Meriva", true);

console.log(coche.modelo);

// 4. Crea un objeto 'usuario' y usa 'Object.freeze()' para evitar que se puedan cambiar sus propiedades.

console.log("\n==============================");
console.log("EJERCICIO 4: FUNDAMENTOS DE OBJETOS");
console.log("==============================");

class Usuario {
    constructor (nombre, edad, curso) {
        this.nombre = nombre;
        this.edad = edad;
        this.curso = curso;
    }
}

let usuario = new Usuario ("Iosu", 40, 3);

Object.freeze(usuario);

usuario.edad = 18;

console.log(usuario.edad);

// 5. Usa 'Object.keys()' para obtener un array con todas las propiedades de cualquier objeto que crees.

console.log("\n==============================");
console.log("EJERCICIO 5: FUNDAMENTOS DE OBJETOS");
console.log("==============================");

let propiedades = Object.keys(usuario);

console.log(propiedades)

// --- 2. ITERACIÓN DE OBJETOS ---

// 6. Dado el objeto { a: 10, b: 20, c: 30 }, usa un bucle 'for...in' para sumar todos sus valores.

console.log("\n==============================");
console.log("EJERCICIO 6: ITERACIÓN DE OBJETOS");
console.log("==============================");

const objeto = { a: 10, b: 20, c: 30 };

let suma = 0;

for (let key in objeto) {
    suma += objeto[key];
}

console.log(suma);

// 7. Usa 'Object.entries()' para iterar sobre un objeto y mostrar cada clave y valor en el formato: "Clave: [key], Valor: [value]".

console.log("\n==============================");
console.log("EJERCICIO 7: ITERACIÓN DE OBJETOS");
console.log("==============================");

let entries = Object.entries(objeto);

console.log("OBJETO: " + entries);

// 8. Crea un objeto que represente los precios de frutas: { manzana: 2, pera: 3, banana: 1.5 }. Multiplica todos los precios por 1.1 (10% de aumento) y guarda los resultados en un nuevo objeto.

console.log("\n==============================");
console.log("EJERCICIO 8: ITERACIÓN DE OBJETOS");
console.log("==============================");

let frutas = { manzana: 2, pera: 3, banana: 1.5 }

function subirPrecio (objeto) {
    for (let key in objeto) {
        objeto[key] *= 1.1;
    }
    console.log(objeto);
}

subirPrecio(frutas)


// --- 3. ARRAYS DE OBJETOS (DATOS TIPO API) ---

const inventario = [
    { id: 1, nombre: "Laptop", precio: 1000, stock: 5 },
    { id: 2, nombre: "Ratón", precio: 25, stock: 0 },
    { id: 3, nombre: "Teclado", precio: 50, stock: 12 },
    { id: 4, nombre: "Monitor", precio: 200, stock: 3 }
];

// 9. Usa '.forEach()' para imprimir el nombre de todos los productos del 'inventario'.

console.log("\n==============================");
console.log("EJERCICIO 9: ARRAYS DE OBJETOS");
console.log("==============================");

inventario.forEach(producto => {
    console.log(producto.nombre);
});

// 10. Usa '.filter()' para crear un nuevo array que solo contenga los productos que tienen stock (stock > 0).

console.log("\n==============================");
console.log("EJERCICIO 10: ARRAYS DE OBJETOS");
console.log("==============================");

let inventarioFiltrado = inventario.filter(elemento => elemento.stock > 0);

console.log(inventarioFiltrado);

// 11. Usa '.map()' para obtener un array que solo contenga los nombres de los productos en mayúsculas.


console.log("\n==============================");
console.log("EJERCICIO 11: ARRAYS DE OBJETOS");
console.log("==============================");

let inventarioFiltrado2 = inventario.map(elemento => elemento.nombre.toUpperCase());

console.log(inventarioFiltrado2)

// 12. Usa '.reduce()' para calcular el valor total de todo el inventario (precio * stock de cada producto).

console.log("\n==============================");
console.log("EJERCICIO 12: ARRAYS DE OBJETOS");
console.log("=============================="); 

let total = 0;

let inventarioTotalValor = inventario.reduce((acc, producto) => {
    return acc + (producto.precio * producto.stock)
}, 0)

console.log("El valor total de las mercancías es: " + inventarioTotalValor);


// 13. Usa '.find()' para buscar el producto con el id igual a 3.

console.log("\n==============================");
console.log("EJERCICIO 13: ARRAYS DE OBJETOS");
console.log("=============================="); 


let elemento = inventario.find(elemento => elemento.id == 3);

console.log("El elemento seleccionado es: " + elemento.nombre);
console.log(elemento)

// --- 4. CLASES Y ORIENTACIÓN A OBJETOS (POO) ---

// 14. Crea una clase llamada 'Persona' con un constructor que reciba 'nombre' y 'edad'.

console.log("\n==============================");
console.log("EJERCICIO 14: CLASES Y ORIENTACIÓN A OBJETOS (POO)");
console.log("=============================="); 

// class Persona {
//     constructor (nombre, edad) {
//         this.nombre = nombre;
//         this.edad = edad;
//     }
// }

// 15. Añade un método 'saludar' a la clase 'Persona' que diga: "Hola, soy [nombre] y tengo [edad] años".

console.log("\n==============================");
console.log("EJERCICIO 15: CLASES Y ORIENTACIÓN A OBJETOS (POO)");
console.log("=============================="); 

class Persona {
    constructor (nombre, edad) {
        this.nombre = nombre;
        this.edad = edad;
    }

    saludar () {
        return `Hola soy ${this.nombre} y tengo ${this.edad}`;
    }
}

let persona1 = new Persona("iosu", 40);

persona1.saludar();

// 16. Crea una clase 'Estudiante' que HEREDE de 'Persona' (extends) y añade la propiedad 'grado'.

console.log("\n==============================");
console.log("EJERCICIO 16: CLASES Y ORIENTACIÓN A OBJETOS (POO)");
console.log("==============================");  


// 17. Sobrescribe el método 'saludar' en 'Estudiante' para que incluya su grado.
// 18. Usa el método 'static' para crear una función en la clase 'Calculadora' que sume dos números sin necesidad de instanciar la clase (new).

// --- 5. CASO PRÁCTICO: GIS / MAPAS ---

// 19. Crea una clase 'Marcador' que tenga 'id', 'lat' y 'lng'. Crea un array con 3 instancias de 'Marcador'.
// 20. Itera sobre el array de marcadores y crea un nuevo array de strings con el formato "Punto: id (lat, lng)".

