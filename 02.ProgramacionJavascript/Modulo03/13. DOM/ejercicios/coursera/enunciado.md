**Descripción**
El objetivo de este ejercicio es acceder al contenido de un elemento, concretamente utilizar la pulsación de un botón para sustituir texto.

Tarea 1: El sitio web example.com
Abra el sitio web example 
.
 com en su navegador. Abra las herramientas de desarrollador y céntrese en la pestaña Consola.

Example.com es un dominio que puede utilizarse como ejemplo en documentos, trabajos y sitios web.

Si navega en su navegador hasta
http://www.example.com
 verá una página web con un mensaje sencillo:

Dominio de ejemplo

Este dominio está establecido para ser utilizado como ejemplo ilustrativo en documentos. Puede utilizar este dominio en ejemplos sin coordinación previa ni pedir permiso.

Tarea 2: Obtener h1 en una variable
Utilice el método document.querySelector() para consultar el elemento h1 de la página y asígnelo a la variable denominada h1.

Tarea 3: Codifique una matriz
Declare una nueva variable, nómbrela arr, y guarde en ella el siguiente array:

123456
[
    'Example Domain',
    'First Click',
    'Second Click',
    'Third Click'
]
Restablecer
Tarea 4: Escriba una función de gestión de clics
Escriba una nueva declaración de función, denominada handleClicks. No debe aceptar ningún parámetro.

Dentro de ella, codifique una sentencia switch, y pásele un único parámetro, h1.innerText.

El cuerpo de la sentencia switch debe tener un total de 4 casos (siendo el cuarto el caso por defecto).

El primer caso debería comenzar con case arr[0]:. Debería establecer el valor de h1.innerText en arr[1]. En otras palabras, debería asignar el valor de arr[1] a la propiedad h1.innerText. La siguiente línea debería tener sólo la palabra clave break.

El segundo caso debería comenzar con el caso arr[1]:. Debería establecer h1.innerText en arr[2]. En otras palabras, debería asignar el valor de arr[2] a la propiedad h1.innerText. La siguiente línea debería tener sólo la palabra clave break.

El tercer caso debería comenzar con el caso arr[2]:. Debería establecer h1.innerText en arr[3]. En otras palabras, debería asignar el valor de arr[3] a la propiedad h1.innerText. La siguiente línea debería tener sólo la palabra clave break.

El caso default debería establecer el valor de la propiedad h1.innerText en arr[0].

Tarea 5: Añadir un oyente de eventos
Ha creado una variable h1 en la Tarea 2. Ahora, utilice esa variable para ejecutar el método addEventListener() sobre ella. Pase dos argumentos al método addEventListener(): 'click' y handleClicks


[NEW] Explain Console errors by using Copilot in Edge: click
         
         to explain an error. 
        Learn more
        Don't show again
let h1 = document.querySelector("h1")
undefined
let arr = ["Example Domain", "First Click", "Second Click", "Third Click"]
undefined
function handleClicks() {
    switch (h1.innerText) {
        case arr[0]:
            h1.innerText = arr[1];
            break;
        case arr[1]:
            h1.innerText = arr[2];
            break;
        case arr[2]:
            h1.innerText = arr[3];
            break;
        default:
            h1.innerText = arr[0];
    }
}
undefined
h1.addEventListener('click', handleClicks);
undefined