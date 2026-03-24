/**
 * 🧠 MASTERCLASS: FLUJO DE CONTROL Y TERNARIOS
 * De la lógica básica a patrones de código limpio (Clean Code)
 */

const logFlujo = (title) => {
    console.log(`\n%c--- ${title} ---`, 'color: #f1c40f; font-weight: bold; background: #2c3e50; padding: 2px 5px;');
};

// 1. EL CLÁSICO IF / ELSE (Toma de decisiones)
logFlujo("1. Estructura If / Else / Else If");

let velocidad = 120;

if (velocidad > 120) {
    console.log("🚩 Multa: Vas demasiado rápido.");
} else if (velocidad === 120) {
    console.log("⚠️ Al límite: Mantén la precaución.");
} else {
    console.log("✅ Seguro: Velocidad adecuada.");
}

// 2. OPERADOR TERNARIO (El sustituto elegante)
// Sintaxis: condicion ? expresion_si_true : expresion_si_false
logFlujo("2. Operador Ternario");

const edad = 20;
const mensaje = (edad >= 18) ? "Acceso concedido 🔓" : "Acceso denegado 🔒";
console.log("Resultado ternario:", mensaje);

// Ternario anidado (¡Cuidado! Solo para casos simples, puede ser ilegible)
const puntuacion = 85;
const grado = puntuacion >= 90 ? "A" 
            : puntuacion >= 80 ? "B" 
            : "C";
console.log("Grado escolar:", grado);


// 3. SWITCH (Para múltiples opciones fijas)
logFlujo("3. Switch Case");

const diaSemanas = "Lunes";

switch (diaSemanas) {
    case "Lunes":
        console.log("Inicio de semana laboral.");
        break; // Importante: sin break, ejecutará los siguientes casos.
    case "Sábado":
    case "Domingo":
        console.log("Es fin de semana 🎉");
        break;
    default:
        console.log("Día normal.");
}


// 4. PATRONES PROFESIONALES (Más allá del If)
logOp = (title) => console.log(`\n-- ${title} --`);
logOp("4. Patrones de Código Limpio");

// A. Cortocircuito AND (&&) -> "Si esto es true, haz aquello"
const usuarioLogueado = true;
usuarioLogueado && console.log("Bienvenido de nuevo!");

// B. Cortocircuito OR (||) -> "Dame esto o, si no existe, aquello"
let inputUsuario = ""; 
let nombreFinal = inputUsuario || "Invitado Anónimo";
console.log("Nombre a mostrar:", nombreFinal);

// C. Nullish Coalescing (??) -> "Solo si es null o undefined"
let score = 0;
let puntosRecibidos = score ?? 10; 
console.log("Score (el 0 es válido):", puntosRecibidos); // Devuelve 0, no 10.


// 5. MAPAS DE OBJETOS (El "Switch" pro)
logFlujo("5. Object Literal Lookup (Adiós al If/Else infinito)");

const coloresHex = {
    'rojo': '#FF0000',
    'azul': '#0000FF',
    'verde': '#00FF00'
};

const colorElegido = 'azul';
// En lugar de un Switch, accedemos directamente al objeto
const hex = coloresHex[colorElegido] || '#000000';
console.log(`El hex de ${colorElegido} es: ${hex}`);