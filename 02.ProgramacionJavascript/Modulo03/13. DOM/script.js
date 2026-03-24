/**
 * 🛰️ SISTEMA DE CONTROL BIOLOGIS: MANIPULACIÓN DEL DOM
 */

// --- 1. SELECCIÓN DE ELEMENTOS (Querying) ---
// El equivalente a escanear al Marine con un Auspex.

// Por ID (Único)
const titulo = document.getElementById('main-title');
// Por Selector de CSS (Muy potente)
const statusMonitor = document.querySelector('.status-monitor');
const listaOrganos = document.querySelectorAll('.organo'); // Trae todos los de esa clase

// --- 2. MODIFICAR CONTENIDO Y TEXTO ---
titulo.innerText = "SISTEMA DE ANÁLISIS ASTARTES v1.0";
statusMonitor.innerHTML = "Estado del Sistema: <strong style='color:red'>EN COMBATE</strong>";

// --- 3. EVENTOS (Interacción) ---
// Escuchar cuando el usuario "ataca" o interactúa.
const btnAlert = document.getElementById('btn-alert');
btnAlert.addEventListener('click', () => {
    alert("¡POR EL EMPERADOR! Anomalía genética detectada.");
    document.body.style.backgroundColor = "#1a0000"; // Cambia el fondo
});

// --- 4. CREAR Y ELIMINAR ELEMENTOS (CRUD del DOM) ---
const btnCreate = document.getElementById('btn-create');
const inputGene = document.getElementById('input-gene');
const lab = document.getElementById('gene-lab');

btnCreate.addEventListener('click', () => {
    const nombreGen = inputGene.value;

    if (nombreGen === "") return;

    // A. Crear el elemento
    const nuevoGen = document.createElement('div');
    
    // B. Darle estilo o clases
    nuevoGen.className = 'data-block';
    nuevoGen.style.color = 'var(--gold)';
    
    // C. Añadir contenido
    nuevoGen.textContent = `🧬 Implante: ${nombreGen} - ASIMILADO`;

    // D. Inyectar en el DOM (Padre.appendChild(Hijo))
    lab.appendChild(nuevoGen);

    // Limpiar input
    inputGene.value = "";

    // E. Borrar al hacer doble click
    nuevoGen.addEventListener('dblclick', () => {
        nuevoGen.remove(); // El elemento se auto-elimina de la existencia
    });
});

// --- 5. MANIPULACIÓN DE CLASES (CSS en JS) ---
const btnFrenzy = document.getElementById('btn-frenzy');
const monitor = document.getElementById('visual-monitor');

btnFrenzy.addEventListener('click', () => {
    // toggle añade la clase si no está, y la quita si está.
    monitor.classList.toggle('furia-negra');
    
    if (monitor.classList.contains('furia-negra')) {
        monitor.textContent = "⚠️ ADVERTENCIA: ¡FURIA NEGRA DETECTADA!";
    } else {
        monitor.textContent = "ESTADO FISIOLÓGICO: ESTABLE";
    }
});

// --- 6. RECORRER EL DOM (Traversing) ---
// Seleccionar cada órgano y añadirle lógica
listaOrganos.forEach(organo => {
    organo.addEventListener('click', (event) => {
        // event.target es el elemento exacto pulsado
        const id = event.target.getAttribute('data-id');
        console.log(`Analizando implante con ID: ${id}`);
        event.target.style.textDecoration = "line-through";
    });
});