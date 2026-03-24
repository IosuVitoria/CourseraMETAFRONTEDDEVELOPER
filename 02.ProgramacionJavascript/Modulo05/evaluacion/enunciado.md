Introducción:

En este laboratorio, creará dos funciones: getPrices() y getDiscount() para simular el comportamiento de un creador de recibos para el restaurante Little Lemon. Trabajará con un conjunto de datos que representa platos, sus precios y cálculos de impuestos. Este laboratorio refuerza los conceptos de matrices, objetos, bucles, condicionales y codificación defensiva en JavaScript.

Objetivo:

El objetivo de este laboratorio es construir un creador de recibos dinámico implementando la lógica para calcular los precios de los platos con o sin impuestos y proporcionar descuentos basados en el número de comensales.

Objetivos: 

Comprender y aplicar bucles y condicionales para manipular y mostrar datos de matrices.

Aprender a manejar parámetros y argumentos de forma eficaz en las definiciones de funciones.

Practicar la codificación defensiva mediante la validación de entradas.

Utilizar operaciones lógicas para implementar precios y descuentos dinámicos.

Instrucciones para el alumno: 

Pasos:
Paso 1: Abra el archivoProject.js presente en la carpeta LEARN. Aquí es donde escribirá su código JavaScript.

Paso 2: Defina la función getPrices():

Añade un parámetro llamado taxBoolean a la función getPrices().

Paso 3: Recorrer el array dishData:

Dentro de la función getPrices(), cree un bucle for para recorrer todos los objetos de la matriz dishData.

Paso 4: Declarar la variable finalPrice:

Dentro del bucle, declare una variable finalPrice sin asignarle un valor.

Paso 5: Maneje los precios condicionales: 

Añada una sentencia if para comprobar si taxBoolean es verdadero.

Asigne el precio actual del plato a finalPrice. 

Paso 6 : Manejar precios sin impuestos:

Añada una sentencia else if para comprobar si taxBoolean es false.

Asigne el precio actual del plato al precio final.

Paso 7: Añadir caso por defecto: 

En el bloque else, gestione las entradas no válidas para taxBoolean: 

Registrar:"¡Necesita pasar un booleano a la llamada getPrices!"

Retorno para salir de la función.

Paso 8: Registrar los detalles del plato:

Todavía, dentro del bucle, registre lo siguiente:

"Plato: ", el nombre del plato,"Price: $", y finalPrice.

Paso 9: Definir la función getDiscount():

Añada dos parámetros a la función getDiscount(): taxBoolean y guests. 

Paso 10: Invocar getPrices():

En la primera línea, llame a getPrices() dentro de getDiscount() usando taxBoolean como argumento.

Paso 11: Validar la entrada:

Utilice codificación defensiva para comprobar

guests es un número.

huéspedes es mayor que 0 y menor que 30.

Si las condiciones son válidas, ejecute el bloque if.

En caso contrario, trate las entradas no válidas en el bloque else.

Paso 12: Calcular el descuento:

En el bloque if:

Declare una variable descuento y ajústela a 0.

Utilice if...else if para asignar un descuento:

Si invitados < 5, ponga el descuento a 5.

Silos invitados son >= 5, el descuento será de10.

Registre: "El descuento es: $" + descuento. 

Paso 13: Manejar la entrada inválida para los invitados:

En el bloque else:

Registre:"El segundo argumento debe ser un número entre 0 y 30". 

Paso 14: Pruebe su código:

Llame a getDiscount() con varias combinaciones de taxBoolean y guests para verificar la funcionalidad.

Ejemplo: 

12
getDiscount(true, 2);
getDiscount(false, 10);
Paso 15: Después de modificar con éxito el archivo finalProject.js , vaya a Archivo > Guardar para guardar los cambios en el archivo.  

Para ejecutar su código JavaScript modificado y verificar que la función funciona:

Haga clic en el botón Ejecutar Código en la esquina superior derecha (con forma de botón triangular "Play").

Puntos clave:

Las matrices de objetos son potentes estructuras para representar datos.

Los bucles combinados con condicionales pueden procesar datos dinámicamente. 

La codificación defensiva garantiza que las funciones manejen las entradas no válidas con elegancia.

El pseudocódigo y un desglose claro de las tareas simplifican las implementaciones complejas.

Paso final: Envíe su código:

Vaya a Archivo > Guardar para asegurarse de que su trabajo está guardado.

Envíe su tarea: Haga clic en el botón"Enviar tarea" de la barra de herramientas del laboratorio.  

Su código se autocalificará y en breve podrá ver los comentarios en la pestaña Calificaciones.