
/**
 * 📜 EL PERGAMINO DE LA MAESTRÍA EN JEST Y CÓDIGO LIMPIO
 * Maestro: Jiraiya (Ero-Sennin)
 * Alumno: Naruto Uzumaki
 * * Instrucciones: Este archivo es una guía técnica. 
 * Para ejecutar tests reales necesitarías instalar jest (npm install jest).
 */

(function cursoIntensivoJest() {
    console.log("🌊 INICIANDO EL RITUAL DE PROGRAMACIÓN PROFESIONAL...");

    // =========================================================
    // 🛡️ REGLA DE ORO 1: PROGRAMAR PARA HUMANOS (Clean Code)
    // =========================================================
    /**
     * Naruto, un ninja no escribe código para la máquina, lo escribe 
     * para que su equipo lo entienda.
     * 1. Nombres claros: 'userStatus' mejor que 'us'.
     * 2. Funciones pequeñas: Una función hace UNA sola cosa (Single Responsibility).
     * 3. DRY (Don't Repeat Yourself): No copies y pegues código.
     */

    // =========================================================
    // 🧪 PARTE 1: LA ESTRUCTURA DE JEST (BDD)
    // =========================================================
    /**
     * Jest usa BDD (Behavior Driven Development). Se trata de 
     * describir el comportamiento esperado.
     */

    console.log("\n--- BLOQUE 1: ORGANIZACIÓN ---");
    console.log("describe(): Es el contenedor. Agrupa tests de una misma técnica.");
    console.log("test() o it(): Es la misión específica.");
    console.log("expect(): Es el veredicto. ¿Salió como queríamos?");

    // Ejemplo visual de cómo se escribe un test:
    /*
    describe('Jutsu de Curación BTI', () => {
        test('debería sanar 20 puntos de vida', () => {
            const saludFinal = curar(10, 20);
            expect(saludFinal).toBe(30);
        });
    });
    */

    // =========================================================
    // 🎯 PARTE 2: LOS MATCHERS (Tus armas de precisión)
    // =========================================================
    /**
     * No todos los enemigos se derrotan con el mismo kunai. 
     * Hay un matcher para cada situación:
     */

    const matchers = {
        toBe: "Para valores primitivos (números, strings, booleanos).",
        toEqual: "PARA OBJETOS Y ARRAYS. (¡Importantísimo para BTI!)",
        toContain: "Para ver si un elemento está en una lista.",
        toThrow: "Para verificar que el código lanza un error cuando debe.",
        toBeTruthy: "Para verificar que algo es 'verdadero' o existe."
    };
    console.table(matchers);

    // =========================================================
    // 🎭 PARTE 3: MOCKS (Técnica de Clon de Sombra)
    // =========================================================
    /**
     * A veces el código depende de algo externo (una base de datos o 
     * una API de BTI). No queremos llamar a la base de datos real.
     * Creamos un "Clon de Sombra" (Mock).
     */

    console.log("\n--- BLOQUE 2: MOCKS (Simulaciones) ---");
    console.log("jest.fn(): Crea una función de mentira que espía si fue llamada.");
    
    // Ejemplo de lógica:
    const enviarEmailAlDoctor = jest.fn(); 
    // Si ejecutas el código y llamas a esta función, Jest recordará 
    // cuántas veces la llamaste y con qué datos.

    // =========================================================
    // 🔄 PARTE 4: EL CICLO DE VIDA (Preparar el campo de batalla)
    // =========================================================
    /**
     * Antes de cada test, a veces hay que limpiar la mesa.
     */

    const cicloDeVida = [
        "beforeAll(): Se ejecuta una vez antes de empezar todos los tests.",
        "beforeEach(): Se ejecuta antes de CADA test (para resetear datos).",
        "afterEach(): Para limpiar después de cada combate.",
        "afterAll(): Para cerrar conexiones al final de todo."
    ];
    cicloDeVida.forEach(paso => console.log(`🔄 ${paso}`));

    // =========================================================
    // 🚀 CONCLUSIÓN: ¿CÓMO DEBES PROGRAMAR?
    // =========================================================
    console.log("\n--- 🏁 FILOSOFÍA DE DESARROLLO (TDD) ---");
    console.log("1. ROJO: Escribe un test que falle (porque la función aún no existe).");
    console.log("2. VERDE: Escribe el código mínimo para que el test pase.");
    console.log("3. REFACTORIZA: Mejora el código sin romper el test.");

    console.log("\n¡Ahora ve y demuestra tu camino ninja en BTI, Naruto!");
})();