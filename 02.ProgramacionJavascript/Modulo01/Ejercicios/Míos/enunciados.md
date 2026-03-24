/**
 * 🚀 100 EJERCICIOS DE REFUERZO: JAVASCRIPT CORE
 * Instrucciones: Resuelve cada ejercicio debajo de su enunciado.
 */

// --- 1. VARIABLES Y TIPOS PRIMITIVOS (1-15) ---
// 1. Declara una const con tu nombre y una let con tu edad e imprímelas.
// 2. Intercambia los valores de dos variables a y b sin crear una tercera variable.
// 3. Crea una variable null y otra undefined y comprueba su typeof.
// 4. Define un BigInt y súmale 1.
// 5. Crea un Symbol y úsalo como clave de un objeto.
// 6. Convierte el número 123 a String de dos formas distintas.
// 7. Convierte el string "456" a Number de dos formas distintas.
// 8. ¿Qué devuelve typeof NaN? Compruébalo.
// 9. Crea una constante que guarde el valor de PI usando el objeto Number.
// 10. Usa Number.isSafeInteger() para comprobar si 2**53 - 1 es seguro.
// 11. Declara una variable sin valor e imprime su tipo.
// 12. Crea un booleano a partir de la comparación de dos números.
// 13. Suma un número y un string y explica el resultado.
// 14. Crea un string usando backticks que incluya una variable.
// 15. Usa Boolean() para ver si el número 0 es truthy o falsy.

// --- 2. OPERADORES Y LÓGICA (16-30) ---
// 16. Calcula el resto de dividir 17 entre 3.
// 17. Eleva 5 a la potencia de 3 usando el operador **.
// 18. Usa un operador de asignación para sumar 10 a una variable existente.
// 19. Compara "5" y 5 usando == y ===.
// 20. Crea una expresión que devuelva true solo si una edad está entre 18 y 65.
// 21. Usa el operador ! para invertir un valor booleano dos veces.
// 22. Utiliza el operador de cortocircuito || para asignar un nombre por defecto.
// 23. Utiliza && para ejecutar un console.log solo si una variable es true.
// 24. Implementa el operador Nullish Coalescing (??) con el valor 0.
// 25. Haz un ejemplo de Optional Chaining (?.) en un objeto inexistente.
// 26. Usa el operador ternario para decidir si un número es "Par" o "Impar".
// 27. Compara si "manzana" es mayor que "pera" (orden alfabético).
// 28. Usa el operador delete para borrar una propiedad de un objeto.
// 29. Comprueba si la propiedad "length" existe en un array usando el operador 'in'.
// 30. ¿Qué resulta de true + false? Pruébalo y razona por qué.

// --- 3. NÚMEROS Y MATEMÁTICAS (31-45) ---
// 31. Redondea 4.7 al entero más cercano con Math.
// 32. Redondea 4.7 siempre hacia abajo.
// 33. Redondea 4.1 siempre hacia arriba.
// 34. Genera un número aleatorio entre 1 y 100.
// 35. Encuentra el valor máximo entre una lista de 5 números usando Math.max.
// 36. Calcula la raíz cuadrada de 144.
// 37. Convierte el número -50 a su valor absoluto.
// 38. Formatea el número 1500.1234 para que solo tenga 2 decimales (.toFixed).
// 39. Convierte una cadena "10.55" a número flotante.
// 40. Comprueba si un valor es NaN de forma segura con Number.isNaN.
// 41. Calcula el área de un círculo de radio 5 (Area = PI * r^2).
// 42. Obtiene la parte entera de 15.99 usando Math.trunc.
// 43. Simula el lanzamiento de un dado de 6 caras.
// 44. Formatea un número como moneda (EUR) usando Intl.NumberFormat.
// 45. Encuentra la potencia de 2 más cercana a un número dado.

// --- 4. CADENAS DE TEXTO (46-65) ---
// 46. Obtén la longitud del string "Javascript es asombroso".
// 47. Convierte un string todo a minúsculas.
// 48. Quita los espacios sobrantes a los lados de "   hola   ".
// 49. Comprueba si un email contiene el carácter "@".
// 50. Extrae los primeros 5 caracteres de un string usando slice.
// 51. Reemplaza todas las apariciones de "a" por "o" en una frase.
// 52. Divide un string de palabras separadas por comas en un array.
// 53. Verifica si un string empieza por "http".
// 54. Repite el string "Wow! " cinco veces.
// 55. Obtén el carácter que está en la posición 3 de un string.
// 56. Convierte un array de letras en un solo string usando join.
// 57. Encuentra la posición de la palabra "error" en un log de texto.
// 58. Rellena un string al principio con ceros hasta que tenga 5 caracteres (padStart).
// 59. Invierte un string (pista: usa split, reverse y join).
// 60. Comprueba si un string termina en ".jpg".
// 61. Crea un "slug" a partir de un título (ej: "Hola Mundo" -> "hola-mundo").
// 62. Cuenta cuántas veces aparece la letra "e" en una frase.
// 63. Extrae el dominio de un string que sea una URL.
// 64. Capitaliza la primera letra de una palabra.
// 65. Verifica si un string está vacío o solo contiene espacios.

// --- 5. BOOLEANOS Y VERDAD (66-80) ---
// 66. Escribe una expresión que evalúe si un array tiene elementos (truthy).
// 67. Comprueba si el string "0" es truthy.
// 68. Crea una función que devuelva el opuesto de un booleano.
// 69. ¿Es [] == false? Compruébalo y entiende la coerción.
// 70. Usa Boolean() para limpiar un array de valores falsy.
// 71. Evalúa si null es estrictamente igual a undefined.
// 72. Crea una condición que use ! para verificar si un campo NO está vacío.
// 73. Usa el operador !! para convertir una cadena "hola" en booleano.
// 74. Determina si un objeto tiene propiedades usando Object.keys().
// 75. Comprueba si NaN === NaN (spoiler: es false).
// 76. Crea un interruptor (toggle) que cambie de true a false cada vez que se ejecute.
// 77. Verifica si un número es positivo y mayor que 100 en una sola línea.
// 78. Evalúa el resultado de (true && false) || (true && true).
// 79. ¿Qué devuelve true || console.log("hola")? (Evaluación perezosa).
// 80. ¿Qué devuelve false && console.log("hola")?

// --- 6. APLICADOS A MAPAS / GIS (81-100) ---
// 81. Crea un objeto 'punto' con propiedades lat y lng.
// 82. Comprueba si una latitud es válida (entre -90 y 90).
// 83. Comprueba si una longitud es válida (entre -180 y 180).
// 84. Formatea un par de coordenadas como string: "Lat: 40.4, Lng: -3.7".
// 85. Si recibes "40.41,-3.70", sepáralo en dos números distintos usando split.
// 86. Crea una constante ZOOM_MAXIMO = 18 y comprueba si un valor dado lo supera.
// 87. Si el nombre de una ciudad es vacío, asigna "Ciudad desconocida" usando ||.
// 88. Calcula la distancia aproximada entre dos puntos (x1,y1) y (x2,y2) con Pitágoras.
// 89. Crea un objeto estilo y usa Object.freeze() para hacerlo inmutable.
// 90. Determina si un punto está dentro de un "cuadrado" de coordenadas (BBox).
// 91. Convierte una rotación de grados a radianes (rad = deg * PI / 180).
// 92. Crea un string dinámico para un popup que incluya nombre y categoría.
// 93. Verifica si un objeto feature tiene la propiedad "geometry".
// 94. Si la escala del mapa es null, usa ?? para ponerla en 1000.
// 95. Limpia el nombre de una calle eliminando "Calle " del principio.
// 96. Redondea coordenadas a 6 decimales para precisión GPS estándar.
// 97. Crea un ID único para un marcador usando Date.now().toString().
// 98. Comprueba si el protocolo de una URL de mapa es https.
// 99. Crea un objeto con opciones de mapa y usa destructuring para extraer 'center'.
// 100. Valida si un objeto devuelto por el mapa es una instancia de la clase Feature.
