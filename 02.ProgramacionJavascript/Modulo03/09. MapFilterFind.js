/**
 * 🚀 MASTERCLASS: MÉTODOS DE ARRAYS (FOREACH, MAP, FILTER, REDUCE)
 * El estándar de oro para manipular datos en JS y Angular.
 */

const logMethod = (title) => {
    console.log(`\n%c📊 MÉTODO: ${title}`, 'color: #e67e22; font-weight: bold; background: #fdf2e9; padding: 3px 8px; border-radius: 4px;');
};

const datos = [
    { id: 1, nombre: "Vitoria-Gasteiz", poblacion: 253000, esCapital: true },
    { id: 2, nombre: "Bilbao", poblacion: 345000, esCapital: false },
    { id: 3, nombre: "Donostia", poblacion: 188000, esCapital: false },
    { id: 4, nombre: "Madrid", poblacion: 3300000, esCapital: true }
];

// 1. FOREACH - El "Ejecutor"
logMethod("forEach()");
/**
 * TEORÍA: Se usa para ejecutar una acción por cada elemento. 
 * NO devuelve nada (retorna undefined).
 * Ideal para: imprimir en consola, guardar en BD, o modificar algo externo.
 */
datos.forEach((ciudad) => {
    console.log(`Ciudad: ${ciudad.nombre} tiene ${ciudad.poblacion} habitantes.`);
});


// 2. FILTER - El "Filtro"
logMethod("filter()");
/**
 * TEORÍA: Crea un NUEVO array con todos los elementos que cumplan una condición.
 * Si la función retorna true, el elemento se queda. Si no, se va.
 */
const capitales = datos.filter(ciudad => ciudad.esCapital);
console.log("Solo capitales:", capitales);

const ciudadesGrandes = datos.filter(ciudad => ciudad.poblacion > 300000);
console.log("Ciudades > 300k:", ciudadesGrandes);


// 3. MAP - El "Transformador"
logMethod("map()");
/**
 * TEORÍA: Crea un NUEVO array transformando cada elemento del original.
 * Es el método más importante en Angular para renderizar listas.
 */
// Ejemplo A: Extraer solo los nombres
const nombres = datos.map(ciudad => ciudad.nombre);
console.log("Lista de nombres:", nombres);

// Ejemplo B: Crear un objeto nuevo basado en el anterior (sin mutar)
const ciudadesConEtiqueta = datos.map(ciudad => ({
    ...ciudad,
    label: `${ciudad.nombre} (${ciudad.poblacion / 1000}k)`
}));
console.table(ciudadesConEtiqueta);


// 4. FIND - El "Buscador"
logMethod("find()");
/**
 * TEORÍA: Devuelve el PRIMER elemento que cumpla la condición.
 * Si no encuentra nada, devuelve undefined.
 */
const bilbao = datos.find(ciudad => ciudad.nombre === "Bilbao");
console.log("Resultado de búsqueda:", bilbao);


// 5. REDUCE - El "Acumulador"
logMethod("reduce()");
/**
 * TEORÍA: Reduce todo el array a un ÚNICO valor (un número, un objeto, un string).
 * Sintaxis: .reduce((acumulador, actual) => { ... }, valorInicial)
 */
const poblacionTotal = datos.reduce((total, ciudad) => {
    return total + ciudad.poblacion;
}, 0);
console.log("Suma total de población:", poblacionTotal);


// 6. ENCADENAMIENTO (Chaining) - Nivel Ninja
logMethod("Chaining (Combinar métodos)");
// Queremos: Los nombres de las ciudades que NO son capitales, ordenados.
const nombresNoCapitales = datos
    .filter(ciudad => !ciudad.esCapital)
    .map(ciudad => ciudad.nombre)
    .sort();

console.log("Nombres filtrados y mapeados:", nombresNoCapitales);