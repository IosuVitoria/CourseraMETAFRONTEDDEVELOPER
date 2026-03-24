/**
 * 🧪 GUÍA DE EXPERTO: TESTING EN JAVASCRIPT
 * Profesor: Gemini AI
 * Objetivo: Aprender a verificar que tu código es indestructible.
 */

const logLesson = (title) => {
    console.log(`\n%c🧪 PRUEBAS: ${title}`, 'color: #9b59b6; font-weight: bold; border-bottom: 2px solid #9b59b6;');
};

// --- 1. ¿QUÉ ES UNA PRUEBA UNITARIA? ---
logLesson("1. La anatomía de una prueba");
/**
 * Una prueba unitaria verifica una pequeña parte de código (una función) de forma aislada.
 * Se basa en tres pasos (AAA):
 * 1. Arrange (Preparar): Configurar los datos.
 * 2. Act (Actuar): Ejecutar la función.
 * 3. Assert (Afirmar): Comprobar si el resultado es el esperado.
 */

function sumar(a, b) {
    return a + b;
}

// Ejemplo manual de una prueba
const resultado = sumar(2, 3);
if (resultado === 5) {
    console.log("✅ Prueba superada: 2 + 3 es 5");
} else {
    console.error("❌ Prueba fallida: Se esperaba 5 pero se obtuvo " + resultado);
}


// --- 2. CREANDO UN "TEST RUNNER" SIMPLE ---
logLesson("2. Creando nuestra propia herramienta de test");

/**
 * En el mundo real usarás herramientas como Jest, Jasmine o Mocha.
 * Pero para aprender, vamos a crear nuestra propia función 'expect'.
 */

function expect(actual) {
    return {
        toBe(expected) {
            if (actual === expected) {
                console.log(`  ✅ PASÓ: Se esperaba ${expected} y se obtuvo ${actual}`);
            } else {
                console.error(`  ❌ FALLÓ: Se esperaba ${expected} pero se obtuvo ${actual}`);
            }
        },
        toInclude(element) {
            if (actual.includes(element)) {
                console.log(`  ✅ PASÓ: El array incluye ${element}`);
            } else {
                console.error(`  ❌ FALLÓ: El array no incluye ${element}`);
            }
        }
    };
}

function test(mensaje, callback) {
    console.log(`\nCorriendo test: ${mensaje}`);
    callback();
}

// --- 3. PROBANDO LÓGICA DE NEGOCIO ---
logLesson("3. Pruebas de funciones reales");

const calcularIva = (precio) => precio * 0.21;

test("Debe calcular el 21% de IVA correctamente", () => {
    const resultado = calcularIva(100);
    expect(resultado).toBe(21);
});

test("Debe devolver 0 si el precio es 0", () => {
    expect(calcularIva(0)).toBe(0);
});


// --- 4. PROBANDO ARRAYS Y OBJETOS ---
logLesson("4. Pruebas de estructuras de datos");

const inventario = ["Poción", "Espada", "Escudo"];

test("El inventario debe contener una Espada", () => {
    expect(inventario).toInclude("Espada");
});


// --- 5. TÉCNICA AVANZADA: TDD (Test Driven Development) ---
logLesson("5. Desarrollo Guiado por Pruebas (TDD)");
/**
 * TDD significa escribir la prueba ANTES que el código.
 * 1. Escribes un test que falla.
 * 2. Escribes el código mínimo para que pase.
 * 3. Refactorizas (mejoras el código).
 */

// Paso 1: Definimos el test para una función que aún no existe
// Queremos una función que nos diga si un guerrero está vivo (HP > 0)

test("Debe retornar true si el guerrero tiene vida", () => {
    // Esta línea daría error porque 'estaVivo' no existe aún
    // expect(estaVivo(10)).toBe(true); 
});

// Paso 2: Escribimos la función para que pase el test
function estaVivo(hp) {
    return hp > 0;
}

test("Confirmamos que la función ahora funciona", () => {
    expect(estaVivo(50)).toBe(true);
    expect(estaVivo(0)).toBe(false);
});


// --- 6. MOCKING (SIMULACIÓN) ---
logLesson("6. Simulando el mundo exterior");
/**
 * A veces no quieres probar una API real o una base de datos porque es lento.
 * "Mockear" es crear una versión falsa de esos servicios.
 */

const servicioFake = {
    obtenerDatosUsuario: () => {
        return { id: 1, nombre: "Inquisidor" }; // Simulamos una respuesta de internet
    }
};

test("El servicio debe devolver el nombre correcto", () => {
    const user = servicioFake.obtenerDatosUsuario();
    expect(user.nombre).toBe("Inquisidor");
});