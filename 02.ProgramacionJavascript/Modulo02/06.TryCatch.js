/**
 * MANEJO DE ERRORES EN JAVASCRIPT
 * Try, Catch, Finally y el objeto Error
 */

// 1. ESTRUCTURA BÁSICA
// El código se intenta ejecutar en 'try'. Si algo falla, salta a 'catch'.

try {
    // Código que podría fallar
    const resultado = 10 / variableInexistente; 
    console.log("Esto no se ejecutará si hay un error arriba");
} catch (error) {
    // Manejo del error
    console.error("¡Atrapado!: " + error.message); 
} finally {
    // Se ejecuta SIEMPRE, haya error o no. 
    // Ideal para cerrar conexiones o limpiar procesos.
    console.log("Limpieza finalizada.");
}

// ---------------------------------------------------------

// 2. LANZAR TUS PROPIOS ERRORES (throw)
// Tú puedes decidir qué es un error según tu lógica de negocio.

function dividir(a, b) {
    if (b === 0) {
        throw new Error("No se puede dividir por cero, genio.");
    }
    return a / b;
}

try {
    dividir(10, 0);
} catch (e) {
    console.log("Error personalizado:", e.message);
}

// ---------------------------------------------------------

// 3. TIPOS DE ERRORES COMUNES (Built-in Errors)
// Conocer el tipo ayuda a depurar más rápido.

try {
    // a. ReferenceError: Variable no definida
    console.log(x);
    
    // b. TypeError: Operación no válida para el tipo de dato
    let num = 5;
    num.toUpperCase(); 

    // c. SyntaxError: Error de escritura (Este no se atrapa en runtime)
    // eval("alert('hola'"); 

} catch (err) {
    if (err instanceof TypeError) {
        console.log("Tuviste un problema de tipos.");
    } else if (err instanceof ReferenceError) {
        console.log("Referencia inválida.");
    }
}

// ---------------------------------------------------------

// 4. TRY...CATCH ASÍNCRONO
// Importante: try/catch no atrapa errores en callbacks clásicos o promesas
// a menos que uses async/await.

async function cargarDatos() {
    try {
        let respuesta = await fetch("https://api.inexistente.com/data");
        let datos = await respuesta.json();
    } catch (error) {
        console.log("Error en la red o en el JSON:", error.message);
    }
}

// ---------------------------------------------------------

// 5. ANIDACIÓN DE TRY...CATCH
// Puedes tener un bloque dentro de otro para un control más fino.

try {
    try {
        throw new Error("Error interno");
    } catch (e) {
        console.log("Atrapado internamente, pero lo relanzo...");
        throw e; // Volver a lanzar el error al padre
    }
} catch (e) {
    console.log("Atrapado por el padre:", e.message);
}