/**
 * 🏆 EL RETO DE LOS 50: MÉTODOS DE ARRAYS (ES6+)
 * Incluye: forEach, map, filter, find, reduce, some, every, sort y combinaciones.
 */

// --- NIVEL 1: CALENTAMIENTO (forEach y map) ---

// 1. Usa forEach para imprimir cada nombre de un array de ciudades.
// 2. Dado un array de números, usa map para obtener un nuevo array con el cuadrado de cada número.
// 3. Convierte un array de strings en minúsculas a un array de strings en mayúsculas usando map.
// 4. Usa forEach para sumar todos los números de un array a una variable global 'total'.
// 5. Dado un array de objetos {nombre, edad}, usa map para obtener solo un array de nombres.
// 6. Usa map para añadir una propiedad 'isLogged: false' a cada objeto de un array de usuarios.
// 7. Usa forEach para generar una lista HTML (strings) a partir de un array de tareas.
// 8. Dado un array de precios, usa map para devolverlos con el símbolo '$' concatenado.
// 9. Usa map para transformar un array de números en un array de booleanos (true si es par, false si es impar).
// 10. Usa forEach para contar cuántas veces aparece la letra 'a' en un array de palabras.

// --- NIVEL 2: FILTRADO Y BÚSQUEDA (filter y find) ---

// 11. Filtra un array de números para obtener solo los mayores de 10.
// 12. Dado un array de objetos 'productos', encuentra (find) el primero que tenga el id: 543.
// 13. Filtra un array de usuarios para obtener solo los que están "activos".
// 14. Encuentra la primera palabra de un array que tenga más de 10 letras.
// 15. Filtra un array de objetos 'estudiantes' para obtener solo los que aprobaron (nota > 5).
// 16. Dado un array de strings, filtra aquellos que empiecen por la letra 'L'.
// 17. Usa find para obtener el objeto "ciudad" que tenga exactamente el nombre "Vitoria-Gasteiz".
// 18. Filtra un array de números para quedarte solo con los que son múltiplos de 3.
// 19. Encuentra el primer número negativo en un array de temperaturas.
// 20. De un array de objetos 'coches', filtra los que sean de la marca "Toyota" y de color "Rojo".

// --- NIVEL 3: EL ACUMULADOR (reduce) ---

// 21. Suma todos los elementos de un array numérico usando reduce.
// 22. Multiplica todos los elementos de un array numérico usando reduce.
// 23. Dado un array de objetos 'ventas', suma la propiedad 'monto' de todos ellos.
// 24. Calcula la media de edad de un array de personas usando reduce.
// 25. Usa reduce para transformar un array de strings en una sola frase larga.
// 26. Cuenta cuántos elementos hay en un array usando reduce (sin usar .length).
// 27. Dado un array de frutas, usa reduce para crear un objeto que cuente cuántas hay de cada una {manzana: 3, pera: 2...}.
// 28. Aplana un array de arrays (2D) en un solo array plano (1D) usando reduce.
// 29. Obtén el número más alto de un array usando reduce.
// 30. Usa reduce para agrupar usuarios por su rol (un objeto donde las claves sean 'admin', 'editor', etc).

// --- NIVEL 4: COMPROBACIONES Y ORDEN (some, every, sort) ---

// 31. Comprueba si AL MENOS un número del array es mayor que 100 (some).
// 32. Comprueba si TODOS los usuarios son mayores de edad (every).
// 33. Ordena un array de números de menor a mayor (sort).
// 34. Ordena un array de strings alfabéticamente de la Z a la A.
// 35. Ordena un array de objetos 'usuarios' por su edad de forma descendente.
// 36. Comprueba si algún producto del carrito de la compra tiene precio 0.
// 37. Verifica si todos los campos de un formulario (array de objetos) tienen la propiedad 'completado: true'.
// 38. Ordena un array de ciudades por la longitud de su nombre.
// 39. Usa reverse() junto con sort() para invertir un orden numérico.
// 40. Comprueba si en un array de emails alguno termina en "@gmail.com".

// --- NIVEL 5: EL COMBO FINAL (Combinando todo) ---

// 41. Filtra los números impares y luego elévalos al cuadrado con map.
// 42. De una lista de facturas, filtra las que superen los 100€ y calcula el total de IVA (21%) acumulado.
// 43. Busca el usuario con id: 10 y cámbiale el nombre a "Admin" (usando map para devolver el array actualizado).
// 44. Obtén los nombres de los usuarios activos mayores de 25 años (Filter + Map).
// 45. Calcula el precio total de un inventario pero solo de los productos que tienen stock.
// 46. Dado un array de coordenadas [[40, -3], [42, -2]], conviértelo en un array de objetos [{lat: 40, lng: -3}...].
// 47. Toma un array de frases, fíltralas por las que tengan más de 3 palabras y únelas todas en un párrafo único.
// 48. De un array de notas, elimina la más baja y la más alta, y calcula la media del resto.
// 49. Busca si existe algún usuario llamado "Pepe" y, si existe, devuelve su índice en el array.
// 50. Recibe un array de objetos 'marcador', fíltralos por una zona geográfica y devuélvelos ordenados por su nombre.

console.log("¡Carga terminada! Tienes trabajo para toda la semana 🚀");