/**
 * EL UNIVERSO DE LOS OBJETOS EN JAVASCRIPT
 * Desde lo básico hasta la Programación Orientada a Objetos (POO)
 */

// 1. CREACIÓN Y ANATOMÍA BÁSICA
const usuario = {
    id: 101,
    nombre: "Alex",
    "fecha-registro": "2026-02-10", // Llaves con guiones requieren comillas
    estaActivo: true,
    
    // Métodos (Funciones dentro de objetos)
    saludar: function() {
        return `Hola, soy ${this.nombre}`;
    },
    
    // Sintaxis moderna de métodos
    despedir() {
        return "Adiós!";
    }
};

// Acceso
console.log(usuario.nombre);          // Notación de punto (preferida)
console.log(usuario["fecha-registro"]); // Notación de corchetes (para llaves dinámicas)

// ---------------------------------------------------------

// 2. DINAMISMO Y MANIPULACIÓN
// Los objetos son mutables (puedes cambiarlos aunque sean 'const')
usuario.edad = 25;           // Agregar propiedad
delete usuario.estaActivo;    // Eliminar propiedad

// ---------------------------------------------------------

// 3. OBJETOS DENTRO DE OBJETOS (Anidación)
const empresa = {
    nombre: "TechCorp",
    direccion: {
        calle: "Vía Láctea 42",
        ciudad: "Bilbao"
    }
};
console.log(empresa.direccion.ciudad); // Bilbao

// ---------------------------------------------------------

// 4. SHORTHAND Y DESTRUCTURACIÓN (ES6+)
const marca = "Tesla";
const modelo = "Model 3";

// Propiedad abreviada
const auto = { marca, modelo }; // En lugar de {marca: marca, modelo: modelo}

// Destructuración (Extraer valores de forma limpia)
const { nombre, id } = usuario;
console.log(nombre); // "Alex"

// ---------------------------------------------------------

// 5. MÉTODOS ESTÁTICOS DE 'Object' (Indispensables)
const base = { a: 1, b: 2 };

console.log(Object.keys(base));   // ["a", "b"] (Obtiene las llaves)
console.log(Object.values(base)); // [1, 2] (Obtiene los valores)
console.log(Object.entries(base));// [["a", 1], ["b", 2]] (Pares llave-valor)

// Congelar un objeto para que no se pueda modificar NADA
Object.freeze(usuario); 

// ---------------------------------------------------------

// 6. CLASES Y PROTOTIPOS (POO)
// Las clases son plantillas para crear muchos objetos similares.

class Animal {
    constructor(nombre, especie) {
        this.nombre = nombre;
        this.especie = especie;
    }

    hacerSonido() {
        return `${this.nombre} está haciendo un sonido.`;
    }
}

// Herencia
class Perro extends Animal {
    constructor(nombre, raza) {
        super(nombre, "Canino"); // Llama al constructor del padre
        this.raza = raza;
    }

    ladrar() {
        return "¡Guau!";
    }
}

const miPerro = new Perro("Firulais", "Labrador");
console.log(miPerro.hacerSonido()); // Firulais está haciendo un sonido.

// ---------------------------------------------------------

// 7. EL VALOR DE 'this' (Contexto)
// 'this' hace referencia al objeto que está ejecutando el código.
const persona = {
    nombre: "Lucía",
    decirNombre: function() {
        console.log(this.nombre);
    }
};
// ¡CUIDADO!: Las funciones flecha (=>) NO tienen su propio 'this',
// heredan el 'this' del ámbito donde fueron creadas.

// ---------------------------------------------------------

// 8. COPIAR OBJETOS (Referencia vs Valor)
// En JS, los objetos se pasan por REFERENCIA, no por valor.
let original = { x: 10 };
let copia = original; // No es una copia real, ambos apuntan al mismo sitio
copia.x = 99;
console.log(original.x); // 99 (¡Ups!)

// Para copiar de verdad (Shallow Copy):
let copiaReal = { ...original };