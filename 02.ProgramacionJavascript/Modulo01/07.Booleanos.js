/**
 * MASTERCLASS: BOOLEANOS Y LÓGICA DE CONTROL
 */

const logBool = (title) => {
    console.log(`\n%c? ${title}`, 'color: #e74c3c; font-weight: bold; border-bottom: 2px dashed #e74c3c;');
};

// 1. VALORES BÁSICOS
logBool("1. Valores Primitivos");

const activo = true;
const completado = false;

console.log("Tipo de dato:", typeof activo);
console.log("Inversión (!true):", !activo);

// 2. EL CONCEPTO DE TRUTHY Y FALSY
logBool("2. Truthy vs Falsy (Fundamento de JS)");

// En JS, estos 6 valores son SIEMPRE evaluados como false:
const falsyValues = [false, 0, "", null, undefined, NaN];

console.log("--- Valores que evalúan a FALSE ---");
falsyValues.forEach(val => {
    console.log(`¿Es '${val}' truthy?:`, !!val); // El doble !! convierte a booleano real
});

// Todo lo demás es TRUE, incluyendo objetos y arrays vacíos:
console.log("\n--- Valores curiosamente TRUE ---");
console.log("¿Array vacío []:", !![]);
console.log("¿Objeto vacío {}:", !!{});
console.log("¿Espacio en blanco ' ':", !!" ");

// 3. OPERADORES DE COMPARACIÓN LÓGICA
logOp = (title) => console.log(`\n-- ${title} --`);
logOp("3. Comparaciones Comunes");

console.log("Igualdad estricta (1 === 1):", 1 === 1);
console.log("Desigualdad (1 !== 2):", 1 !== 2);
console.log("Inclusión en Array ([1,2].includes(1)):", [1,2].includes(1));

// 4. CORTOCIRCUITO (Short-circuit evaluation)
logBool("4. Operadores de Cortocircuito");

// El operador && devuelve el primer valor falsy o el último truthy
const nombre = "Mapa";
const mostrar = true && nombre; 
console.log("Uso de && (Guardia):", mostrar); // "Mapa"

// El operador || devuelve el primer valor truthy
const configuracionManual = null;
const configuracionDefecto = "Satelital";
const final = configuracionManual || configuracionDefecto;
console.log("Uso de || (Valor por defecto):", final); // "Satelital"

// 5. EL OBJETO BOOLEAN
logBool("5. Objeto Boolean");

console.log("Conversión explícita de un número:", Boolean(100)); // true
console.log("Conversión explícita de un string vacío:", Boolean("")); // false