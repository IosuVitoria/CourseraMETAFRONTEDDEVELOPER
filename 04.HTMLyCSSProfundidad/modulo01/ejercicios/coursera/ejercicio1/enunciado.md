Introducción:

Las etiquetas HTML semánticas mejoran la accesibilidad, legibilidad y mantenimiento de las páginas web al proporcionar una estructura con sentido. A diferencia de las etiquetas genéricas como <div> o <span>, las etiquetas semánticas como <header>, <nav> y <section> transmiten el propósito del contenido que encierran. Este laboratorio le guiará en la conversión de una página web no semántica en una semántica sin alterar el contenido o el diseño.

Objetivo:

El objetivo de este laboratorio es transformar una página web no semántica en una página web semántica bien estructurada utilizando las etiquetas HTML adecuadas, garantizando la accesibilidad, la claridad y el cumplimiento de las prácticas modernas de desarrollo web, al tiempo que se mantiene el contenido y el diseño originales de la página. 

Objetivos:

Comprender la finalidad y el uso de las etiquetas HTML semánticas. 

Identificar las áreas del HTML no semántico que pueden mejorarse utilizando etiquetas semánticas. 

Alinear al centro elementos como imágenes y texto utilizando las clases de utilidad de Bootstrap.

Actualizar una página web determinada para que utilice HTML semántico conservando su contenido y diseño.

Instrucciones:

Parte 1: Comprender y visualizar la página web inicial:
Paso 1: Abrir el archivo index.html presente en la carpeta PROJECT. Este archivo contiene un diseño básico de página web utilizando etiquetas no semánticas.

Paso 2: Analice las etiquetas no semánticas: Revise el script presente en el archivo index. html para comprender la estructura e identificar dónde se utilizan etiquetas genéricas (como <div>).

Paso 3: Inicie el servidor en vivo y visualice el diseño de la página web:

En la parte inferior derecha del editor, haga clic en el botón Go Live.

Una vez que el servidor esté en funcionamiento, verá un número depuerto expuesto(por ejemplo, 5500). Esto significa que su servidor ya está activo. 

En la parte central izquierda del editor, haga clic en el botón Vista previa del navegador para abrir una nueva pestaña Vista previa del navegador.

En el navegador, introduzca el siguiente formato de URL (sustituyendo <puerto expuesto> por el número de puerto real mostrado en el editor): http://localhost:<puerto expuesto>.  

Una vez introducida la URL correctamente, la página web se cargará y debería ver la página web Bienvenido a mi blog basada en el diseño predeterminado definido en el archivo index.html. 



Parte 2: Modificar la estructura HTML para utilizar etiquetas semánticas: 
Paso 1: Sustituya los elementos <div> por etiquetas semánticas apropiadas como <header>, <nav>, <main>, <section>, <article>, o <footer>. 

Paso 2: Siga los comentarios detallados en el script del archivo index. html proporcionado para identificar dónde deben aplicarse las etiquetas semánticas.

Paso 3: Asegúrese de que la estructura y el diseño de la página permanecen inalterados.

Ejemplo inicial no semántico: 

123
<div class="header">
    <h1>Welcome to My Blog</h1>
</div>
Ejemplo semántico refactorizado (modificado):

123
<header>
    <h1>Welcome to My Blog</h1>
</header>

Parte 3: Guardar y verificar los cambios: 
Paso 1: Tras modificar correctamente el archivo index.html , vaya a Archivo > Guardar para guardar los cambios en el archivo.

Paso 2: En el panel de vista previa del navegador, haga clic en el botón Actualizar y compruebe que el diseño sigue siendo coherente tras aplicar las etiquetas semánticas en el archivo html.index.


Paso 3: Cierre el servidor después de completar el laboratorio: Una vez que haya terminado con el laboratorio, asegúrese de cerrar el servidor para liberar el puerto:  

Haga clic en el número de puerto expuesto(por ejemplo, 5500) en la parte inferior derecha de VSCode.

Deberías ver una notificación confirmando que el servidor está ahora desconectado (parado).  

Puntos clave:
Las etiquetas HTML semánticas como <header>, <nav>, <main>, <section> y <footer> proporcionan significado al contenido web, mejorando la accesibilidad y el SEO.  

Sustituir las etiquetas no semánticas mejora la estructura y usabilidad de una página web sin afectar a su aspecto.

Las herramientas de validación ayudan a garantizar que su HTML cumple los estándares web y las mejores prácticas. 

Paso final: Marcar como completado

Haga clic en el botón Marcar como complet ado que aparece a continuación para marcar el laboratorio como Completado.