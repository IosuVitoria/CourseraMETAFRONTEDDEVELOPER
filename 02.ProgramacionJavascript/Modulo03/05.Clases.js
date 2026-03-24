"use strict";

/*
========================================
CURSO BÁSICO DE CLASES EN JAVASCRIPT
Archivo ejecutable con ejemplos
========================================
*/

/*
----------------------------------------
1️⃣ DEFINIR UNA CLASE (plantilla)
----------------------------------------
*/

class Persona {

  // El constructor se ejecuta al crear el objeto
  constructor(nombre, edad) {
    // this = el objeto que se está creando
    this.nombre = nombre;
    this.edad = edad;
  }

  // Método = función dentro de la clase
  saludar() {
    return `Hola, soy ${this.nombre} y tengo ${this.edad} años`;
  }
}

/*
----------------------------------------
2️⃣ CREAR OBJETOS (instancias)
----------------------------------------
*/

const persona1 = new Persona("Ana", 25);
const persona2 = new Persona("Luis", 30);

console.log("=== PERSONAS ===");
console.log(persona1.saludar());
console.log(persona2.saludar());


/*
----------------------------------------
3️⃣ AÑADIR MÁS MÉTODOS
----------------------------------------
*/

class Calculadora {

  sumar(a, b) {
    return a + b;
  }

  restar(a, b) {
    return a - b;
  }
}

const calc = new Calculadora();

console.log("\n=== CALCULADORA ===");
console.log("2 + 3 =", calc.sumar(2,3));
console.log("10 - 4 =", calc.restar(10,4));


/*
----------------------------------------
4️⃣ PROPIEDADES PRIVADAS (#)
No pueden leerse desde fuera
----------------------------------------
*/

class CuentaBancaria {

  #saldo = 0; // propiedad privada

  ingresar(cantidad){
    this.#saldo += cantidad;
  }

  retirar(cantidad){
    this.#saldo -= cantidad;
  }

  verSaldo(){
    return this.#saldo;
  }
}

const cuenta = new CuentaBancaria();
cuenta.ingresar(100);
cuenta.retirar(40);

console.log("\n=== CUENTA ===");
console.log("Saldo:", cuenta.verSaldo());

// cuenta.#saldo   // ❌ ERROR si lo descomentas


/*
----------------------------------------
5️⃣ GETTERS Y SETTERS
Controlan cómo se lee o cambia un dato
----------------------------------------
*/

class Usuario {

  constructor(nombre){
    this._nombre = nombre;
  }

  // Getter → cuando lees usuario.nombre
  get nombre(){
    return this._nombre;
  }

  // Setter → cuando haces usuario.nombre = algo
  set nombre(valor){
    this._nombre = valor.toUpperCase();
  }
}

const user = new Usuario("ana");

console.log("\n=== GETTERS / SETTERS ===");
console.log(user.nombre);

user.nombre = "juan";
console.log(user.nombre);


/*
----------------------------------------
6️⃣ MÉTODOS ESTÁTICOS
Se llaman desde la clase, no desde objetos
----------------------------------------
*/

class Matematica {

  static cuadrado(x){
    return x*x;
  }

  static doble(x){
    return x*2;
  }
}

console.log("\n=== MÉTODOS ESTÁTICOS ===");
console.log("Cuadrado de 4:", Matematica.cuadrado(4));
console.log("Doble de 7:", Matematica.doble(7));


/*
----------------------------------------
7️⃣ HERENCIA (extends)
Una clase puede heredar otra
----------------------------------------
*/

class Animal {

  constructor(nombre){
    this.nombre = nombre;
  }

  hablar(){
    return "Hace un sonido";
  }
}

// Perro hereda de Animal
class Perro extends Animal {

  constructor(nombre, raza){
    super(nombre); // llama al constructor del padre
    this.raza = raza;
  }

  // Sobrescribe el método hablar
  hablar(){
    return `Guau! Soy ${this.nombre} (${this.raza})`;
  }
}

const perro = new Perro("Toby", "Labrador");

console.log("\n=== HERENCIA ===");
console.log(perro.hablar());


/*
----------------------------------------
8️⃣ PROPIEDADES PÚBLICAS MODERNAS
----------------------------------------
*/

class Producto {

  // propiedad pública directa
  impuesto = 0.21;

  constructor(nombre, precio){
    this.nombre = nombre;
    this.precio = precio;
  }

  precioFinal(){
    return this.precio + this.precio*this.impuesto;
  }
}

const prod = new Producto("Teclado", 100);

console.log("\n=== PRODUCTO ===");
console.log(prod.nombre);
console.log("Precio final:", prod.precioFinal());


/*
----------------------------------------
9️⃣ RESUMEN MENTAL
----------------------------------------

class = plano
constructor = inicializa datos
this = objeto actual
new = crea objeto
método = acción del objeto
# = privado
static = pertenece a la clase
extends = herencia
super() = llama al padre

----------------------------------------
FIN DEL ARCHIVO
----------------------------------------
*/

console.log("\n=== FIN DEL SCRIPT ===");
