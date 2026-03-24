const fs = require('fs');
const path = require('path');

// 1. Configuración de nuestra "misión"
const folderName = 'Proyecto_Ninja';
const filesToCreate = ['index.html', 'style.css', 'app.js', 'README.md'];

/**
 * Función para crear la estructura de un proyecto
 */
function createProjectStructure(baseDir) {
    const targetPath = path.join(__dirname, baseDir);

    // Equivalente a 'mkdir'
    if (!fs.existsSync(targetPath)) {
        fs.mkdirSync(targetPath);
        console.log(`✅ Carpeta creada: ${baseDir}`);
    } else {
        console.log(`⚠️ La carpeta ${baseDir} ya existe.`);
    }

    // Equivalente a 'touch' (crear archivos vacíos)
    filesToCreate.forEach(file => {
        const filePath = path.join(targetPath, file);
        if (!fs.existsSync(filePath)) {
            fs.writeFileSync(filePath, `// Archivo ${file} creado automáticamente`);
            console.log(`   📄 Archivo creado: ${file}`);
        }
    });
}

/**
 * Función para listar el contenido (Equivalente a 'ls')
 */
function listContent(dirPath) {
    console.log('\n🔍 Listando contenido del proyecto:');
    const files = fs.readdirSync(dirPath);
    files.forEach(file => {
        const stats = fs.statSync(path.join(dirPath, file));
        const type = stats.isDirectory() ? '[DIR]' : '[FILE]';
        console.log(`   ${type} ${file}`);
    });
}

// Ejecutar el entrenamiento
createProjectStructure(folderName);
listContent(path.join(__dirname, folderName));