/**
 * 🚀 EJERCICIOS DE OBJETOS, CLASES E ITERACIÓN
 * Practica la estructura de datos más importante de JavaScript.
 */

// --- 1. FUNDAMENTOS DE OBJETOS ---

// 1. Crea un objeto llamado 'coche' con propiedades: marca, modelo y encendido (booleano).
// 2. Añade un método al objeto 'coche' llamado 'arrancar' que cambie 'encendido' a true y muestre un mensaje en consola.
// 3. Accede a la propiedad 'modelo' usando la notación de corchetes [].
// 4. Crea un objeto 'usuario' y usa 'Object.freeze()' para evitar que se puedan cambiar sus propiedades.
// 5. Usa 'Object.keys()' para obtener un array con todas las propiedades de cualquier objeto que crees.

// --- 2. ITERACIÓN DE OBJETOS ---

// 6. Dado el objeto { a: 10, b: 20, c: 30 }, usa un bucle 'for...in' para sumar todos sus valores.
// 7. Usa 'Object.entries()' para iterar sobre un objeto y mostrar cada clave y valor en el formato: "Clave: [key], Valor: [value]".
// 8. Crea un objeto que represente los precios de frutas: { manzana: 2, pera: 3, banana: 1.5 }. Multiplica todos los precios por 1.1 (10% de aumento) y guarda los resultados en un nuevo objeto.

// --- 3. ARRAYS DE OBJETOS (DATOS TIPO API) ---

const inventario = [
    { id: 1, nombre: "Laptop", precio: 1000, stock: 5 },
    { id: 2, nombre: "Ratón", precio: 25, stock: 0 },
    { id: 3, nombre: "Teclado", precio: 50, stock: 12 },
    { id: 4, nombre: "Monitor", precio: 200, stock: 3 }
];

// 9. Usa '.forEach()' para imprimir el nombre de todos los productos del 'inventario'.
// 10. Usa '.filter()' para crear un nuevo array que solo contenga los productos que tienen stock (stock > 0).
// 11. Usa '.map()' para obtener un array que solo contenga los nombres de los productos en mayúsculas.
// 12. Usa '.reduce()' para calcular el valor total de todo el inventario (precio * stock de cada producto).
// 13. Usa '.find()' para buscar el producto con el id igual a 3.

// --- 4. CLASES Y ORIENTACIÓN A OBJETOS (POO) ---

// 14. Crea una clase llamada 'Persona' con un constructor que reciba 'nombre' y 'edad'.
// 15. Añade un método 'saludar' a la clase 'Persona' que diga: "Hola, soy [nombre] y tengo [edad] años".
// 16. Crea una clase 'Estudiante' que HEREDE de 'Persona' (extends) y añade la propiedad 'grado'.
// 17. Sobrescribe el método 'saludar' en 'Estudiante' para que incluya su grado.
// 18. Usa el método 'static' para crear una función en la clase 'Calculadora' que sume dos números sin necesidad de instanciar la clase (new).

// --- 5. CASO PRÁCTICO: GIS / MAPAS ---

// 19. Crea una clase 'Marcador' que tenga 'id', 'lat' y 'lng'. Crea un array con 3 instancias de 'Marcador'.
// 20. Itera sobre el array de marcadores y crea un nuevo array de strings con el formato "Punto: id (lat, lng)".

console.log("¡Ejercicios listos! El éxito en Angular depende de lo bien que manejes estos arrays de objetos.");