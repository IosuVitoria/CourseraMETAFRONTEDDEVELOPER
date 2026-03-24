/**
 * 🌟 MASTERCLASS: SPREAD OPERATOR (...)
 * Cómo manipular datos de forma elegante y sin mutar los originales.
 */

const logSection = (title) => {
    console.log(`\n%c>>> ${title}`, 'color: #27ae60; font-weight: bold; font-size: 12px;');
};

// 1. SPREAD EN ARRAYS (Copiar y Combinar)
logSection("1. Arrays: Combinación y Copia");

const frutas = ["🍎", "🍌"];
const verduras = ["🥦", "🥕"];

// Combinar arrays (Antes se usaba .concat())
const comida = [...frutas, ...verduras, "🍕"];
console.log("Comida combinada:", comida); 

// Copiar un array (Copia real, no por referencia)
const frutasCopia = [...frutas];
frutasCopia.push("🍓");
console.log("Original:", frutas); // Sigue siendo ["🍎", "🍌"]
console.log("Copia modificada:", frutasCopia);


// 2. SPREAD EN OBJETOS (Clave en Angular para actualizar estados)
logSection("2. Objetos: Clonación y Actualización");

const usuario = {
    nombre: "Gorka",
    rol: "Developer",
    activo: true
};

// Crear un nuevo objeto cambiando solo una propiedad
const usuarioActualizado = {
    ...usuario,
    rol: "Senior Developer", // Sobrescribe la propiedad anterior
    pais: "España"           // Añade una nueva
};

console.log("Usuario Original:", usuario);
console.log("Usuario Actualizado:", usuarioActualizado);


// 3. SPREAD EN FUNCIONES (Pasar argumentos)
logSection("3. Funciones: De Array a Argumentos");

const coordenadas = [40.41, -3.70];

function mostrarMapa(lat, lng) {
    console.log(`Mapa centrado en Lat: ${lat}, Lng: ${lng}`);
}

// En lugar de mostrarMapa(coordenadas[0], coordenadas[1])
mostrarMapa(...coordenadas);


// 4. EL HERMANO GEMELO: REST PARAMETERS
logSection("4. Rest Parameters (El Spread en los argumentos)");
// Aquí los tres puntos sirven para "recoger" varios argumentos en un solo array.

function sumarTodo(...numeros) {
    return numeros.reduce((acc, curr) => acc + curr, 0);
}

console.log("Suma de 5 números:", sumarTodo(1, 2, 3, 4, 5));


// 5. CASO PRÁCTICO: GIS (Actualizar Marcadores)
logSection("5. Caso Real: Actualizar coordenadas de un marcador");

const marcador = { id: 101, lat: 43.26, lng: -2.93, color: "blue" };

// Imagina que el marcador se mueve
const nuevoMovimiento = { lat: 43.27, lng: -2.94 };

const marcadorMovido = {
    ...marcador,
    ...nuevoMovimiento // Las nuevas coordenadas pisan a las viejas
};

console.log("Marcador final:", marcadorMovido);