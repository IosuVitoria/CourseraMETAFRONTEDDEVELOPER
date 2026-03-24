"use strict";

/*
========================================
HERENCIA Y CONSTRUCTORES EN JAVASCRIPT
Archivo práctico ejecutable
========================================
*/

/*
----------------------------------------
1️⃣ CLASE BASE (PADRE)
----------------------------------------
*/

class Persona {

  constructor(nombre, edad){
    console.log("➡️ Constructor de Persona ejecutado");

    this.nombre = nombre;
    this.edad = edad;
  }

  presentarse(){
    return `Soy ${this.nombre} y tengo ${this.edad} años`;
  }
}

const p = new Persona("Ana", 25);
console.log(p.presentarse());


/*
----------------------------------------
2️⃣ HERENCIA BÁSICA (extends)
----------------------------------------
Una clase hija hereda propiedades y métodos
*/

class Estudiante extends Persona {

}

const e1 = new Estudiante("Luis", 20);

console.log("\n=== HERENCIA SIMPLE ===");
console.log(e1.presentarse());


/*
----------------------------------------
3️⃣ CONSTRUCTOR EN CLASE HIJA
----------------------------------------
Si la hija tiene constructor propio:
DEBE llamar a super() primero
*/

class Profesor extends Persona {

  constructor(nombre, edad, asignatura){

    console.log("➡️ Constructor de Profesor iniciado");

    // Llama al constructor del padre
    super(nombre, edad);

    console.log("➡️ Constructor del padre ya ejecutado");

    this.asignatura = asignatura;
  }

  info(){
    return `${this.nombre} enseña ${this.asignatura}`;
  }
}

const prof = new Profesor("María", 40, "Matemáticas");

console.log("\n=== HERENCIA CON CONSTRUCTOR ===");
console.log(prof.presentarse());
console.log(prof.info());


/*
----------------------------------------
4️⃣ SOBRESCRIBIR MÉTODOS
----------------------------------------
La hija puede reemplazar métodos del padre
*/

class Animal {

  constructor(nombre){
    this.nombre = nombre;
  }

  hablar(){
    return "Hace un sonido";
  }
}

class Perro extends Animal {

  hablar(){
    return `${this.nombre} dice: Guau`;
  }
}

const perro = new Perro("Toby");

console.log("\n=== SOBRESCRITURA ===");
console.log(perro.hablar());


/*
----------------------------------------
5️⃣ USAR super PARA LLAMAR MÉTODO DEL PADRE
----------------------------------------
*/

class Gato extends Animal {

  hablar(){
    // Llama al método del padre y añade algo
    return super.hablar() + `... pero ${this.nombre} maúlla`;
  }
}

const gato = new Gato("Misu");

console.log("\n=== super EN MÉTODOS ===");
console.log(gato.hablar());


/*
----------------------------------------
6️⃣ CADENA DE HERENCIA (abuelo → padre → hijo)
----------------------------------------
*/

class Vehiculo {

  constructor(marca){
    console.log("Constructor Vehiculo");
    this.marca = marca;
  }

  info(){
    return `Marca: ${this.marca}`;
  }
}

class Coche extends Vehiculo {

  constructor(marca, modelo){
    console.log("Constructor Coche");
    super(marca);
    this.modelo = modelo;
  }
}

class CocheElectrico extends Coche {

  constructor(marca, modelo, bateria){
    console.log("Constructor CocheElectrico");
    super(marca, modelo);
    this.bateria = bateria;
  }

  detalles(){
    return `${this.marca} ${this.modelo} - batería ${this.bateria} kWh`;
  }
}

const tesla = new CocheElectrico("Tesla", "Model 3", 75);

console.log("\n=== CADENA DE HERENCIA ===");
console.log(tesla.info());
console.log(tesla.detalles());


/*
----------------------------------------
7️⃣ instanceof (comprobar herencia)
----------------------------------------
*/

console.log("\n=== instanceof ===");

console.log(tesla instanceof CocheElectrico); // true
console.log(tesla instanceof Coche);          // true
console.log(tesla instanceof Vehiculo);       // true
console.log(tesla instanceof Persona);        // false


/*
----------------------------------------
8️⃣ RESUMEN IMPORTANTE
----------------------------------------

✔ extends = heredar de otra clase
✔ constructor hijo → debe llamar a super()
✔ super() ejecuta constructor padre
✔ super.metodo() llama método del padre
✔ la hija hereda propiedades y métodos
✔ puede sobrescribir métodos

----------------------------------------
FIN DEL SCRIPT
----------------------------------------
*/

console.log("\n=== FIN ===");
