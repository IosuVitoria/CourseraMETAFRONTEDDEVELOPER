// Complete los siguientes pasos para crear: ¿Tienes edad suficiente? 
// Declare una variable edad utilizando la palabra clave var y establézcala en el número 10.

// Añade una sentencia if que compruebe si el valor de la variable age es mayor o igual que el número 65. Dentro del bloque if, console.log la sentencia: "Obtienes tus ingresos de tu pensión". (Utilizaremos console.log en todo el código para mostrar la salida en la consola, lo que nos ayudará a mostrar los resultados de las condiciones y a seguir el comportamiento del programa durante su ejecución)

// Añade un bloque "else if", donde comprobarás si el valor de la edad es menor que 65 y mayor o igual que 18. Dentro de este bloque "else if", escribe "console.log" y a continuación "Cada mes recibes un salario".

// Añade otro "else if", y esta vez comprueba si el valor de la edad es menor de 18 años. Dentro del bloque "else if", escribe "console.log" y luego "Recibes un subsidio".

// Añada una sentencia "else" para capturar cualquier otro valor. Dentro del bloque, escriba "console.log" y a continuación "El valor de la variable edad no es numérico".

// Intente ajustar la edad y ejecute el programa para ver cómo afecta a la salida.

var age = 10;

if (age >= 65){
    console.log("Obtienes tus ingresos de tu pension.");
}else if( age >= 18 && age < 65){
    console.log("Cada mes recibes un salario");
}else if(age < 18){
    console.log("Recibes un subsidio.");
}else {
    console.log("El valor de la variable edad no es númérico.")
}

// Codifica el programa de los días de la semana como una sentencia switch
// En la siguiente línea, define una nueva variable, llámala day, y establece su valor a "Sunday".

// Comienza a codificar una sentencia switch, pasando la variable day como la expresión a evaluar.

// Dentro de switch, añade casos para cada día de la semana, empezando por "lunes" y terminando por "domingo". 
// Asegúrate de usar valores de cadena para los días. Dentro de cada caso, por ahora, sólo añade un console.log('Do something'),
//  y añade un break; en la línea de abajo.

// Al final de la sentencia switch, añade el caso por defecto y añade un console.log('There is no such day').

// Finalmente, actualice las llamadas console.log para cada caso, basándose en cualquier actividad que tenga
//  en cada uno de los días.

// Nota: En el ejemplo de código de los días de la semana el bloque 'else' maneja los casos inesperados. 
// Sin embargo, sólo se aplica si no coinciden las condiciones.  Asume una entrada válida 'age'.
//  La validación adecuada de los tipos de entrada, como asegurarse de que 'age' es un número, se explora en otras lecciones.

// Definición de la variable
let day = "Sunday";

switch (day) {
    case "Monday":
        console.log('Planificar las tareas de la semana y asistir al gimnasio.');
        break;
    case "Tuesday":
        console.log('Reunión de equipo y avanzar con el proyecto de Angular.');
        break;
    case "Wednesday":
        console.log('Día de estudio intenso y revisión de código.');
        break;
    case "Thursday":
        console.log('Sesión de depuración y optimización de mapas GIS.');
        break;
    case "Friday":
        console.log('Finalizar pendientes y noche de cine.');
        break;
    case "Saturday":
        console.log('Hacer senderismo y descansar de las pantallas.');
        break;
    case "Sunday":
        console.log('Preparar el menú de la semana y relajarse.');
        break;
    default:
        console.log('There is no such day');
}