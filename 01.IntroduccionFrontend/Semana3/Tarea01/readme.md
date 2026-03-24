Introducción:

En este laboratorio, construirás un menú de comida responsivo de dos columnas para Little Lemon utilizando el Sistema de cuadrícula de Bootstrap. Mostrarás el logotipo de Little Lemon y organizarás los elementos del menú en dos columnas.

Objetivo:

El objetivo de este laboratorio es construir una página web responsiva y visualmente atractiva para Little Lemon que muestre un menú de comida a dos columnas. Esto se logrará utilizando el Sistema de cuadrícula de Bootstrap para crear un diseño estructurado con un logotipo centrado, un título de menú y elementos de menú organizados.  

Objetivos:

Configurar una página web responsive utilizando el Sistema de cuadrícula de Bootstrap.

Utilizar las clases de Bootstrap para crear un contenedor estructurado con filas y columnas.

Alinear al centro elementos como imágenes y texto utilizando las clases de utilidad de Bootstrap.

Construir un diseño de dos columnas para los elementos del menú que se adapta a varios tamaños de pantalla.

Aplicar principios de diseño adaptativo con clases de Bootstrap como col-12 y col-lg-6.

Instrucciones:

Parte 1: Creación de un menú de comida a dos columnas con Bootstrap:
Paso 1: Configurar el contenedor de Bootstrap.

Abra el archivo index.html presente en la carpeta PROJECT. 

Localice la etiqueta <body> en el archivo.  Añade un <div> dentro del elemento <body> con la clase contenedor. Este será el contenedor principal de Bootstrap para el contenido de la página.

12345
<body>
    <div class="container">
    </div>
    <script src="bootstrap.bundle.min.js"></script>
</body>
Paso 2: Añadir filas al contenedor.

Dentro del <div> contenedor, añade tres elementos <div>, cada uno con la fila de clase.

La primera fila contendrá el logotipo de Little Lemon.

La segunda fila contendrá el título del menú. 

La tercera fila contendrá el menú de comida de dos columnas. 

1234567891011
<body>
    <div class="container">
        <div class="row">
        </div>
        <div class="row">
        </div>
        <div class="row">
        </div>
    </div>
    <script src="bootstrap.bundle.min.js"></script>

Paso 3: Añadir el logotipo a la primera fila.

Dentro de la primera fila <div>, añadir un hijo <div> con la clase col-12. Esto hará que el logotipo abarque toda la fila.

Añade otro <div> dentro del <div> col-12 con la clase text-center para centrar el logo.

Añade una etiqueta <img> dentro del <div> text-center .

Utiliza src="logo.png" para referirte a la imagen del logotipo.

Añade la clase img-fluid para que el logo sea responsive. 

12345678910111213141516
<body>
    <div class="container">
        <div class="row">
            <div class="col-12">
                <div class="text-center">
                    <img src="logo.png" class="img-fluid" alt="Little Lemon Logo">
                </div>
            </div>
        </div>
        <div class="row">

Paso 4: Añade el título del menú a la segunda fila.

Dentro del <div> de la segunda fila, añade un <div> hijo con la clase col-12.

Añade otro <div> dentro de este <div> col-12 con la clase text-center para centrar el título.

Añade una etiqueta <h1> dentro del <div> text-center con el texto Our Menu.

123456789101112131415161718192021
<body>
    <div class="container">
        <div class="row">
            <div class="col-12">
                <div class="text-center">
                    <img src="logo.png" class="img-fluid" alt="Little Lemon Logo">
                </div>
            </div>
        </div>
        <div class="row">

Paso 5: Añade dos columnas a la última fila. 

Dentro de la tercera fila <div>, añade dos elementos <div> hijos: 

Cada <div> debe tener la clase col-12 col-lg-6.

Estas clases hacen que las columnas se apilen verticalmente en pantallas más pequeñas y se muestren una al lado de la otra en pantallas más grandes.

12345678910111213141516171819202122232425
<body>
    <div class="container">
        <div class="row">
            <div class="col-12">
                <div class="text-center">
                    <img src="logo.png" class="img-fluid" alt="Little Lemon Logo">
                </div>
            </div>
        </div>
        <div class="row">

Paso 6: Añadir elementos de menú a las columnas.

En la primera col-12 col-lg-6 <div>, añadir:

Una etiqueta <h2> con el texto Falafel.

Una etiqueta <p> con el texto Garbanzo, hierbas, especias.

Una etiqueta <h2> con el texto Calamares fritos.

Una etiqueta <p> con el texto Calamares, suero de leche.

En el segundo col-12 col-lg-6 <div>, añade:

Una etiqueta <h2> con el texto Ensalada de pasta.

Una etiqueta <p> con el texto Lechuga, verduras, mozzarella.

Una etiqueta <h2> con el texto Ensalada griega.

Una etiqueta <p> con el texto Pepinos, cebolla, queso feta.

123456789101112131415161718192021222324252627282930313233
<body>
    <div class="container">
        <div class="row">
            <div class="col-12">
                <div class="text-center">
                    <img src="logo.png" class="img-fluid" alt="Little Lemon Logo">
                </div>
            </div>
        </div>
        <div class="row">

Paso 7: Después de modificar correctamente el archivo index.html , vaya a Archivo > Guardar para guardar los cambios en el archivo.

Parte 2: Visualización de su documento HTML en el navegador: 
Paso 1: Inicie el servidor en vivo. 

En la parte inferior derecha del editor, haga clic en el botón Go Live.

Una vez que el servidor esté en funcionamiento, verá un número de puerto expuesto(por ejemplo, 5500). Esto significa que su servidor ya está activo.

Paso 2: Abra la vista previa del navegador: En la parte central izquierda del editor, haga clic en el botón Vista previa del navegador para abrir una nueva pestaña Vista previa del navegador.

Paso 3: Introduzca la URL en el navegador: En el navegador, introduzca el siguiente formato de URL (sustituyendo <puerto expuesto> por el número de puerto real mostrado en el editor): http://localhost:<puerto expuesto>.

Paso 4: Compruebe que se muestra la página web: Una vez introducida la URL correctamente, la página web se cargará, y debería ver la página web del menú Little Lemon basada en el diseño que ha definido en el archivo index.html. 

Paso 5: Cierre el servidor después de completar el laboratorio: Una vez que haya terminado con el laboratorio, asegúrese de cerrar el servidor para liberar el puerto:

Haga clic en el número de puerto expuesto(por ejemplo, 5500) en la parte inferior derecha de VSCode.

Deberías ver una notificación confirmando que el servidor está ahora desconectado (parado). 

Resultado final: 


Nota para los alumnos: 

Cuando se utiliza la funcionalidad de vista previa del navegador en el entorno de la máquina, el diseño de la página web puede aparecer inicialmente con ambas columnas apiladas verticalmente, cada una ocupando todo el ancho (utilizando la clase col-12 ). Esto se debe a que la vista previa del navegador está predeterminada a un tamaño de pantalla más pequeño (vista móvil), que aplica la clase col-12 a cada columna, haciendo que se apilen una encima de la otra.  

Sin embargo, si quieres ver las dos columnas una al lado de la otra (con cada columna ocupando el 50% de la anchura en pantallas grandes), puedes ampliar el tamaño de la pantalla del panel de vista previa del navegador. Esto activará la clase col-lg-6, que ajusta el diseño para mostrar las columnas una al lado de la otra en pantallas grandes.  

Puntos clave:
Utiliza el sistema de cuadrícula de Bootstrap para crear diseños adaptables.

Centra el contenido usando clases útiles como text-center.

Hacer que las imágenes respondan con la clase img-fluid.

Entender cómo clases como col-12 y col-lg-6 ayudan a crear diseños adaptables.

Paso Final: Marcar como Completado

Haga clic en el botón Marcar como complet ado para marcar el laboratorio como completado.