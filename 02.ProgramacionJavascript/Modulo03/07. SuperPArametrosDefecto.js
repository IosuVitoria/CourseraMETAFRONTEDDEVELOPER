"use strict";

/*
========================================
SUPER Y PARÁMETROS POR DEFECTO
Ejemplos ejecutables y comentados
========================================
*/


/*
----------------------------------------
1️⃣ PARÁMETROS POR DEFECTO (funciones normales)
Si no pasas valor, usa el predeterminado
----------------------------------------
*/

function saludar(nombre = "Invitado"){
  return `Hola ${nombre}`;
}

console.log("=== PARÁMETROS POR DEFECTO ===");
console.log(saludar("Ana"));
console.log(saludar()); // usa "Invitado"



/*
----------------------------------------
2️⃣ PARÁMETROS POR DEFECTO EN CONSTRUCTORES
----------------------------------------
*/

class Usuario {

  constructor(nombre = "Anónimo", rol = "usuario"){
    this.nombre = nombre;
    this.rol = rol;
  }

  info(){
    return `${this.nombre} (${this.rol})`;
  }
}

const u1 = new Usuario("Luis", "admin");
const u2 = new Usuario("María");
const u3 = new Usuario();

console.log("\n=== CONSTRUCTOR CON DEFAULT ===");
console.log(u1.info());
console.log(u2.info());
console.log(u3.info());



/*
----------------------------------------
3️⃣ super() EN HERENCIA
Sirve para llamar al constructor padre
----------------------------------------
*/

class Persona {

  constructor(nombre = "Sin nombre", edad = 0){
    console.log("➡️ Constructor Persona");
    this.nombre = nombre;
    this.edad = edad;
  }

  presentarse(){
    return `Soy ${this.nombre}, ${this.edad} años`;
  }
}

class Empleado extends Persona {

  constructor(nombre, edad, puesto = "Empleado básico"){

    console.log("➡️ Constructor Empleado iniciado");

    // super() debe llamarse antes de usar this
    super(nombre, edad);

    this.puesto = puesto;
  }

  info(){
    return `${this.presentarse()} - Puesto: ${this.puesto}`;
  }
}

const emp1 = new Empleado("Ana", 30, "Gerente");
const emp2 = new Empleado("Luis", 22);

console.log("\n=== SUPER EN CONSTRUCTOR ===");
console.log(emp1.info());
console.log(emp2.info());



/*
----------------------------------------
4️⃣ super.metodo()
Llama al método del padre
----------------------------------------
*/

class Animal {

  constructor(nombre="Animal"){
    this.nombre = nombre;
  }

  hablar(){
    return `${this.nombre} hace un sonido`;
  }
}

class Perro extends Animal {

  hablar(){
    // usa el método del padre y añade texto
    return super.hablar() + " y además ladra";
  }
}

const perro = new Perro("Toby");

console.log("\n=== SUPER EN MÉTODOS ===");
console.log(perro.hablar());



/*
----------------------------------------
5️⃣ DEFAULT + SUPER EN CADENA DE HERENCIA
----------------------------------------
*/

class Vehiculo {

  constructor(marca="Genérica", velocidad=0){
    console.log("Vehiculo creado");
    this.marca = marca;
    this.velocidad = velocidad;
  }

  descripcion(){
    return `Marca ${this.marca}, velocidad ${this.velocidad}`;
  }
}

class Coche extends Vehiculo {

  constructor(marca, velocidad, puertas=4){

    // Si marca o velocidad son undefined,
    // el padre usará sus valores por defecto
    super(marca, velocidad);

    this.puertas = puertas;
  }

  descripcion(){
    // combina método padre + info extra
    return super.descripcion() + `, puertas ${this.puertas}`;
  }
}

const c1 = new Coche("Toyota", 120, 5);
const c2 = new Coche("Ford", 90);
const c3 = new Coche(); // todo default

console.log("\n=== DEFAULT + SUPER ===");
console.log(c1.descripcion());
console.log(c2.descripcion());
console.log(c3.descripcion());



/*
----------------------------------------
6️⃣ DEFAULT EN MÉTODOS
----------------------------------------
*/

class Calculadora {

  multiplicar(a, b=1){
    return a*b;
  }

  potencia(base, exponente=2){
    return base**exponente;
  }
}

const calc = new Calculadora();

console.log("\n=== DEFAULT EN MÉTODOS ===");
console.log(calc.multiplicar(5,3));
console.log(calc.multiplicar(5)); // 5*1
console.log(calc.potencia(4));    // 4^2



/*
----------------------------------------
7️⃣ RESUMEN CLARO
----------------------------------------

✔ super() → ejecuta constructor del padre
✔ obligatorio antes de usar this en la hija
✔ super.metodo() → llama método del padre
✔ parámetros = valor → valor por defecto
✔ funcionan en:
   - funciones
   - constructores
   - métodos

----------------------------------------
FIN DEL SCRIPT
----------------------------------------
*/

console.log("\n=== FIN ===");
