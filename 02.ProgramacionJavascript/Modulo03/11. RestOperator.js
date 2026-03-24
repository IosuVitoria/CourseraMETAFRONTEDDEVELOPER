/**
 * 📥 MASTERCLASS: REST OPERATOR (...)
 * El arte de agrupar lo que sobra.
 */

const logRest = (title) => {
    console.log(`\n%c📥 REST: ${title}`, 'color: #8e44ad; font-weight: bold; border-left: 4px solid #8e44ad; padding-left: 10px;');
};

// 1. REST EN PARÁMETROS DE FUNCIONES
logRest("1. Funciones con argumentos variables");
/**
 * Permite que una función reciba un número indefinido de argumentos.
 * El parámetro Rest DEBE SER siempre el último de la lista.
 */
function listaDeLaCompra(categoria, ...productos) {
    console.log(`Categoría: ${categoria}`);
    console.log(`Productos a comprar: ${productos.join(", ")}`);
    console.log(`Total de artículos nuevos: ${productos.length}`);
}

listaDeLaCompra("Lácteos", "Leche", "Queso", "Yogur", "Mantequilla");


// 2. REST EN DESESTRUCTURACIÓN DE ARRAYS
logRest("2. Desestructuración de Arrays");

const podio = ["Oro (Gorka)", "Plata (Elena)", "Bronce (Juan)", "Ana", "Luis", "Pedro"];

// Extraemos los dos primeros y "el resto" se guarda en un array
const [primero, segundo, ...losDemas] = podio;

console.log(`Ganador: ${primero}`);
console.log(`Segundo: ${segundo}`);
console.log(`Otros participantes:`, losDemas); // ["Bronce (Juan)", "Ana", "Luis", "Pedro"]


// 3. REST EN DESESTRUCTURACIÓN DE OBJETOS
logRest("3. Desestructuración de Objetos");

const configuracionMapa = {
    id: "map-001",
    lat: 42.85,
    lng: -2.67,
    zoom: 14,
    tema: "oscuro",
    capas: ["satelite", "trafico"]
};

// Queremos separar el ID y las coordenadas del resto de la configuración
const { id, lat, lng, ...ajustesVisuales } = configuracionMapa;

console.log(`Localización del mapa ${id}: ${lat}, ${lng}`);
console.log(`Ajustes técnicos adicionales:`, ajustesVisuales); // { zoom: 14, tema: "oscuro", capas: [...] }


// 4. USO PRÁCTICO: FILTRAR PROPIEDADES (Clean Code)
logRest("4. Eliminar propiedades de forma inmutable");

const producto = {
    nombre: "Teclado RGB",
    precio: 50,
    codigoSecretoInterno: "XY-999-ABC"
};

// Si queremos enviar el objeto a un cliente pero SIN el código secreto:
const { codigoSecretoInterno, ...productoPublico } = producto;

console.log("Objeto seguro para enviar:", productoPublico);