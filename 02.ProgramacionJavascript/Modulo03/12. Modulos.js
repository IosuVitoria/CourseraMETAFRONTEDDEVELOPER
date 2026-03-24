/**
 * EXPORTACIONES (Export)
 * Existen dos formas principales: Nombradas y Por Defecto.
 */

// A. EXPORTACIÓN NOMBRADA (Puedes tener muchas)
export const PI = 3.14159;

export function calcularAreaCirculo(radio) {
    return PI * (radio ** 2);
}

export class Punto {
    constructor(x, y) {
        this.x = x;
        this.y = y;
    }
}

// B. EXPORTACIÓN POR DEFECTO (Solo puede haber UNA por archivo)
// Se suele usar para la clase o función principal del archivo.
const configuracionMapa = {
    zoom: 12,
    centro: [40.41, -3.70],
    proyeccion: 'EPSG:3857'
};

export default configuracionMapa;

/**
 * IMPORTACIONES (Import)
 */

// 1. Importar elementos nombrados (Deben ir entre llaves { })
import { PI, calcularAreaCirculo, Punto as Marcador } from './geometria.js';
// Nota: Usamos 'as' para renombrar 'Punto' a 'Marcador' y evitar conflictos.

// 2. Importar el elemento por defecto (Sin llaves y con el nombre que quieras)
import config from './geometria.js';

// 3. Importar TODO como un objeto (Namespace import)
import * as Geo from './geometria.js';

// --- Uso de lo importado ---

console.log(`El valor de PI es: ${PI}`);
console.log(`Área de radio 5: ${calcularAreaCirculo(5)}`);

const miUbicacion = new Marcador(10, 20); // Usando el alias
console.log("Coordenadas:", miUbicacion);

console.log("Configuración por defecto:", config.centro);

// Si usamos el namespace:
console.log("Acceso vía namespace:", Geo.PI);