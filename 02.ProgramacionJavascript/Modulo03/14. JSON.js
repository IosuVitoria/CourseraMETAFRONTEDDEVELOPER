/**
 * 📂 MASTERCLASS: EL UNIVERSO JSON (JavaScript Object Notation)
 * Profesor: Gemini AI
 * Temática: Guía de ingeniería de datos
 */

const logLesson = (title) => {
    console.log(`\n%c🎓 LECCIÓN: ${title}`, 'color: #3498db; font-weight: bold; font-size: 14px; border-bottom: 2px solid #3498db;');
};

// --- 1. ¿QUÉ ES JSON REALMENTE? ---
logLesson("1. La Naturaleza de JSON");
/**
 * TEORÍA: JSON es un formato de texto ligero para el intercambio de datos.
 * REGLAS DE ORO:
 * 1. Las claves (keys) SIEMPRE deben llevar comillas dobles "".
 * 2. No admite funciones, comentarios ni undefined.
 * 3. Solo admite: Strings, Numbers, Booleans, Null, Arrays y Objetos.
 */

const usuarioObjeto = {
    id: 101,
    nombre: "Primaris Marine",
    rango: "Capitán",
    leal: true,
    equipo: ["Espada de energía", "Bólter"],
    fisiologia: null
};

// --- 2. SERIALIZACIÓN (JSON.stringify) ---
logLesson("2. De Objeto a Texto (JSON.stringify)");
/**
 * Usamos stringify para enviar datos al servidor.
 */

const jsonTexto = JSON.stringify(usuarioObjeto);
console.log("JSON Puro (en una sola línea):");
console.log(jsonTexto);

// El "truco" de la indentación: JSON.stringify(objeto, replacer, espacios)
const jsonBonito = JSON.stringify(usuarioObjeto, null, 4);
console.log("JSON Formateado (Legible para humanos):");
console.log(jsonBonito);


// --- 3. DESERIALIZACIÓN (JSON.parse) ---
logLesson("3. De Texto a Objeto (JSON.parse)");
/**
 * Usamos parse para recibir datos del servidor y convertirlos en algo usable por JS.
 */

const dataRecibida = '{"id":202,"estado":"Activo","prioridad":1}';
const objetoJS = JSON.parse(dataRecibida);

console.log(`ID recuperado: ${objetoJS.id}`);
console.log(`Estado: ${objetoJS.estado}`);


// --- 4. OPCIONES AVANZADAS: EL REPLACER ---
logLesson("4. Filtrado con el Replacer");
/**
 * El segundo argumento de stringify permite filtrar qué enviamos.
 * Útil para seguridad: no enviar contraseñas o datos sensibles.
 */

const datosSensibles = {
    username: "Magos88",
    token: "ABC-123-SECRET",
    preferencias: { color: "Rojo" }
};

// Solo queremos enviar el username y las preferencias
const jsonFiltrado = JSON.stringify(datosSensibles, ["username", "preferencias"]);
console.log("JSON con Replacer (Filtro de seguridad):", jsonFiltrado);


// --- 5. OPCIONES AVANZADAS: EL REVIVER ---
logLesson("5. Transformación con el Reviver");
/**
 * El segundo argumento de parse permite transformar datos mientras se cargan.
 * Escenario: Las fechas en JSON son strings. Queremos que vuelvan a ser objetos Date.
 */

const jsonConFecha = '{"evento": "Asalto a Terra", "fecha": "2026-02-23T12:00:00Z"}';

const objetoConFechaReal = JSON.parse(jsonConFecha, (key, value) => {
    if (key === "fecha") return new Date(value); // Convertimos el string a objeto Date
    return value;
});

console.log("Tipo de dato de 'fecha':", typeof objetoConFechaReal.fecha);
console.log("Año recuperado:", objetoConFechaReal.fecha.getFullYear());


// --- 6. CLONACIÓN PROFUNDA (Deep Clone) ---
logLesson("6. El truco del clonador");
/**
 * Un uso muy común de JSON es clonar objetos sin mantener la referencia de memoria.
 */

const original = { a: 1, b: { c: 2 } };
const copia = JSON.parse(JSON.stringify(original));

copia.b.c = 99;
console.log("Original intacto:", original.b.c); // Sigue siendo 2
console.log("Copia modificada:", copia.b.c);    // Es 99