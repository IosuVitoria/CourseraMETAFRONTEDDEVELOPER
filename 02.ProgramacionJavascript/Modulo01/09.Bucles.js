/**
 * 🔄 MASTERCLASS: BUCLES E ITERACIÓN EN JAVASCRIPT
 * De los ciclos clásicos al manejo de datos moderno.
 */

const logBucle = (title) => {
    console.log(`\n%c🔄 ${title}`, 'color: #3498db; font-weight: bold; font-size: 13px; border-bottom: 2px solid #3498db;');
};

// 1. EL BUCLE FOR (El clásico todoterreno)
logBucle("1. Bucle FOR Clásico");
// Útil cuando sabes exactamente cuántas veces quieres repetir algo.
// Estructura: (inicialización; condición; incremento)
for (let i = 1; i <= 3; i++) {
    console.log(`Iteración número: ${i}`);
}


// 2. WHILE (Mientras se cumpla la condición)
logBucle("2. Bucle WHILE");
// Útil cuando no sabes cuántas vueltas dará (ej: esperar una respuesta).
let energia = 3;
while (energia > 0) {
    console.log(`Trabajando... Energía restante: ${energia}`);
    energia--; // ¡Importante! Si no restas, creas un bucle infinito.
}


// 3. FOR...OF (Para recorrer elementos de un Array)
logBucle("3. Bucle FOR...OF");
// Es la forma más limpia de leer los valores de una lista.
const lenguajes = ["JavaScript", "TypeScript", "Angular"];

for (const lenguaje of lenguajes) {
    console.log(`Lenguaje disponible: ${lenguaje}`);
}


// 4. FOR...IN (Para recorrer propiedades de un OBJETO)
logBucle("4. Bucle FOR...IN");
// ¡Cuidado! No lo uses para Arrays, úsalo para objetos.
const mapaConfig = {
    zoom: 12,
    centro: [40.41, -3.70],
    tipo: "Satélite"
};

for (const propiedad in mapaConfig) {
    console.log(`Clave: ${propiedad} | Valor: ${mapaConfig[propiedad]}`);
}


// 5. MÉTODOS DE ARRAY (La forma profesional / Funcional)
logBucle("5. Métodos .forEach() y .map()");

const numeros = [1, 2, 3, 4];

// forEach: Solo ejecuta una acción por cada elemento (no devuelve nada)
numeros.forEach((num, index) => {
    console.log(`En la posición ${index} está el valor ${num}`);
});

// map: Crea un NUEVO array transformando cada elemento (Básico en Angular)
const dobles = numeros.map(n => n * 2);
console.log("Array original:", numeros);
console.log("Array transformado (dobles):", dobles);


// 6. CONTROL DE BUCLES: BREAK Y CONTINUE
logBucle("6. Break y Continue");

for (let i = 0; i < 10; i++) {
    if (i === 3) continue; // Salta esta vuelta (no imprime el 3)
    if (i === 6) break;    // Detiene el bucle por completo al llegar a 6
    console.log(`Contando: ${i}`);
}