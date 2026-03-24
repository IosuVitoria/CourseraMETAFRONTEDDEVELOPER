/**
 * MASTERCLASS: STRINGS (CADENAS DE TEXTO)
 */

const logStr = (title) => {
    console.log(`\n%cAa ${title}`, 'color: #9b59b6; font-weight: bold; border-left: 4px solid #9b59b6; padding-left: 8px;');
};

// 1. CREACIÓN Y TEMPLATE LITERALS
logStr("1. Creación y Plantillas (ES6+)");

const simple = 'Simple';
const doble = "Doble";
const backticks = `Multi-línea y dinámico`; // Recomendado

const nombre = "Madrid";
const tipo = "Capital";
// Interpolación: mucho más limpio que usar '+'
const frase = `La ciudad de ${nombre} es la ${tipo} de España.`;
console.log(frase);

// 2. PROPIEDADES Y ACCESO
logStr("2. Propiedades y Acceso");

const ciudad = "Bilbao";
console.log("Longitud (.length):", ciudad.length);
console.log("Carácter en posición 0:", ciudad[0]);
console.log("Último carácter:", ciudad[ciudad.length - 1]);

// 3. TRANSFORMACIÓN (No modifican el original, retornan uno nuevo)
logStr("3. Transformación");

const texto = "   OpenLayers es Genial   ";
console.log("Mayúsculas:", texto.toUpperCase());
console.log("Minúsculas:", texto.toLowerCase());
console.log("Limpiar espacios extremos (trim):", texto.trim());
console.log("Reemplazar (primera coincidencia):", texto.replace("Genial", "Potente"));
console.log("Reemplazar todo (ES2021):", "1-2-3".replaceAll("-", "/"));

// 4. BÚSQUEDA Y VERIFICACIÓN
logStr("4. Búsqueda y Verificación");

const direccion = "Calle Mayor, 10, Madrid";

console.log("¿Contiene 'Madrid'?:", direccion.includes("Madrid"));
console.log("¿Empieza con 'Calle'?:", direccion.startsWith("Calle"));
console.log("¿Termina con '28001'?:", direccion.endsWith("28001"));
console.log("Posición de la primera coma:", direccion.indexOf(","));

// 5. FRACCIONAMIENTO (De String a Array y viceversa)
logStr("5. Splitting y Join");

const tags = "gis,mapas,angular,web";
const arrayTags = tags.split(","); // Convierte a Array
console.log("De String a Array:", arrayTags);

const slug = arrayTags.join("-"); // Convierte de nuevo a String
console.log("De Array a String (slug):", slug);

// 6. EXTRACCIÓN
logStr("6. Extracción de sub-cadenas");

const code = "ABC12345";
console.log("Slice (0 a 3):", code.slice(0, 3)); // ABC
console.log("Slice (desde el final):", code.slice(-5)); // 12345