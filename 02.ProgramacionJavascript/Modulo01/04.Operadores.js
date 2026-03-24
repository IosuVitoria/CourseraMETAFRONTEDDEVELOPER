/**
 * MASTERCLASS: OPERADORES EN JAVASCRIPT
 */

const logOp = (title) => {
    console.log(`\n%c>>> ${title}`, 'color: #e67e22; font-weight: bold; border-bottom: 1px solid #e67e22;');
};

// 1. ARITMÉTICOS (Cálculos matemáticos)
logOp("1. ARITMÉTICOS");
let a = 10;
let b = 3;

console.log("Suma (10 + 3):", a + b);
console.log("Resta (10 - 3):", a - b);
console.log("Multiplicación (10 * 3):", a * b);
console.log("División (10 / 3):", a / b);
console.log("Módulo (Resto de 10/3):", a % b); // Útil para saber si un número es par/impar
console.log("Exponente (10³):", a ** b);

// 2. ASIGNACIÓN
logOp("2. ASIGNACIÓN");
let x = 10;
x += 5; // x = x + 5
console.log("Suma y asigna (x += 5):", x);
x *= 2; // x = x * 2
console.log("Multiplica y asigna (x *= 2):", x);

// 3. COMPARACIÓN (Devuelven Booleanos)
logOp("3. COMPARACIÓN");
console.log("Igualdad débil (5 == '5'):", 5 == '5');   // true (Compara valor)
console.log("Igualdad estricta (5 === '5'):", 5 === '5'); // false (Valor + Tipo) -> USA SIEMPRE ESTE
console.log("Desigualdad (!= y !==):", 10 !== '10');
console.log("Mayor que (>):", 10 > 5);

// 4. LÓGICOS (And, Or, Not)
logOp("4. LÓGICOS");
const tienePermiso = true;
const tieneEdad = false;

console.log("AND (&&) - Ambos deben ser true:", tienePermiso && tieneEdad);
console.log("OR (||) - Al menos uno debe ser true:", tienePermiso || tieneEdad);
console.log("NOT (!) - Invierte el valor:", !tienePermiso);

// 5. OPERADORES MODERNOS (ES6+)
logOp("5. MODERNOS Y CORTOCIRCUITO");

// Operador Ternario (Sustituto de if/else corto)
const edad = 20;
const estado = edad >= 18 ? "Adulto" : "Menor";
console.log("Ternario (edad >= 18 ?):", estado);

// Nullish Coalescing (??) - Asigna valor si el de la izquierda es null o undefined
const configUsuario = null;
const configPorDefecto = "Modo Oscuro";
console.log("Nullish Coalescing (??):", configUsuario ?? configPorDefecto);

// Optional Chaining (?.) - Acceso seguro a objetos
const user = { profile: { name: 'Alex' } };
console.log("Optional Chaining (user?.job?.title):", user?.job?.title); // Devuelve undefined, no rompe el código

// 6. TIPO Y PERTENENCIA
logOp("6. TIPO");
console.log("Tipo de dato (typeof):", typeof "Hola");
console.log("¿Es instancia de (instanceof)?", [] instanceof Array);