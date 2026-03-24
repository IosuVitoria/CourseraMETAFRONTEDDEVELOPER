// Estás programando un juego RPG, donde cada personaje tiene ciertos niveles de habilidad 
// basados en el valor guardado en su puntuación.

// Crea una variable llamada score y establécela como 8

// Usa console.log() que incluye la cadena "Mid-level skills:" y compara la variable score por encima de 0 y por debajo de 10 usando el operador && 

// La salida esperada en la consola debería ser: "Mid-level skills: true

let score = 8;
console.log(`Mid-level skills: ${score > 0 && score < 10}`);

// Imagina que estás programando un videojuego. En este momento, estás a punto de codificar algunos
//  fragmentos relacionados con la condición game over.

// Necesitas codificar una nueva variable llamada timeRemaining y 
// establecerla en 0. También necesitas codificar una nueva variable llamada energy y establecerla en 10.

// A continuación, debe escribir un fragmento de código que se podría utilizar para determinar
//  si el juego ha terminado, basado en si el valor de la variable timeRemaining es 0 o el valor de la variable energy es 0.

// Completa la tarea siguiendo los siguientes pasos:

// Declara la variable timeRemaining y asígnale el valor 0.

// Declare la variable energy y asígnele el valor de 10.

// Registra en la consola los siguientes parámetros: "Game over: ", y timeRemaining == 0 || energy == 0

let timeRemaining = 0;
let energy = 10;
console.log(`Game over: ${timeRemaining == 0 || energy == 0}`);

// Tarea 3: Uso del operador módulo, %, para comprobar si un número dado es impar
// Necesitas codificar un pequeño programa que tome un número y determine si es un número par (como 2, 4, 6, 8, 10).

// Para ello, debes declarar seis variables, como se indica a continuación:

// A la primera variable, llamada num1,  se le debe asignar un valor numérico de 2.

// A la segunda variable, denominada num2, se le asignará el valor numérico 5.

// A la tercera variable, llamada test1, se le debe asignar el cálculo de num1 % 2. 
// Nota: la ejecución de este código devolverá un número. Nota: El operador módulo % devuelve el resto cuando un número se divide por otro. Si un número es par, al dividirlo por 2 no quedará ningún resto (0).

// A la cuarta variable, llamada test2, se le debe asignar el cálculo de num2 % 2.
//  Nota: la ejecución de este código también devolverá un número.

// A la quinta variable, llamada result1, se le asignará el resultado de comprobar si el número almacenado en la variable test1 es igual a 0, en otras palabras: test1 == 0.

// A la sexta variable, llamada result2, se le debe asignar el resultado de comparar si el número almacenado en la variable test2 es igual a 0, en otras palabras: test2 == 0.

// Ejecuta el registro de la consola dos veces después de haber configurado las variables:

// El primer registro de consola debe tener el siguiente código entre paréntesis: "Is", num1, "an even number?", result1

// El segundo registro de consola debe tener el siguiente código entre paréntesis: "Is", num2, "an even number?", result2

let num1 = 2;
let num2 = 5;
let test1 = num1 % 2;
let test2 = num2 % 2;

let result1 = test1 == 0;
let result2 = test2 == 0;

console.log(`Is 2 an even number? ${result1}`);
console.log(`Is 5 an even number? ${result2}`);

// Tarea 4: Suma de números utilizando el operador +
// Registra en la consola el resultado de sumar dos números, 5 y 10, utilizando el operador +.

// Nota: Esta tarea debe completarse en una sola línea de código. La salida en la consola debe ser 15.

// console.log(5 + 10);

// Tarea 5: Concatenar números y cadenas utilizando el operador +
// Codifique tres variables:

// La primera variable debe ser una cadena con el siguiente valor: "Now in ". Nombre la variable now.

// La segunda variable debe ser un número con el valor: 3. Nombre de la variable three.

// La tercera variable debe ser una cadena con el siguiente valor: "D!". Nombre de la variable d.

// Registre en la consola el siguiente código: now + three + d.

let now = "Now in ";
let three = 3;
let d = "D!";

console.log(now + three + d);


// Tarea 6: Utilizar el operador += para acumular valores en una variable
// Codifique una nueva variable y nómbrela counter, asignándole el valor de 0.

// En la línea siguiente, utilice el operador += para incrementar el valor del contador en 5.

// En la línea siguiente, utilice el operador += para aumentar el valor del contador en 3.

// En la cuarta línea, la consola registra el valor de la variable counter.

let counter = 0;

counter += 5;
counter += 3;

console.log(counter);