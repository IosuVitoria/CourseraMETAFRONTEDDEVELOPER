# ============================================================
# 🖥️ GUÍA DEFINITIVA DE COMANDOS WINDOWS (CMD + POWERSHELL)
# Trabajo completo con archivos y carpetas
# Copiar y pegar directamente en un .md
# ============================================================

# ============================================================
# 1️⃣ NAVEGACIÓN
# ============================================================

# Mostrar contenido de carpeta (CMD)
dir
dir /a        :: Mostrar ocultos
dir /s        :: Incluir subdirectorios
dir /b        :: Formato simple
dir /o:n      :: Ordenar por nombre
dir /o:-d     :: Ordenar por fecha descendente

# Mostrar contenido (PowerShell)
Get-ChildItem
ls
dir
gci
Get-ChildItem -Force        # Incluye ocultos
Get-ChildItem -Recurse      # Recursivo
Get-ChildItem -File         # Solo archivos
Get-ChildItem -Directory    # Solo carpetas

# Cambiar directorio
cd carpeta
cd ..
cd \
cd C:\Ruta\Completa

# Mostrar ruta actual
cd
pwd   # PowerShell

# ============================================================
# 2️⃣ CREAR CARPETAS
# ============================================================

mkdir carpeta
md carpeta

# Crear estructura completa
mkdir proyecto\src\controllers\models\views

# PowerShell
New-Item -ItemType Directory carpeta

# ============================================================
# 3️⃣ CREAR ARCHIVOS
# ============================================================

# Equivalente a touch en CMD
type nul > archivo.txt
echo. > archivo.txt

# Crear archivo con contenido
echo Hola > archivo.txt

# PowerShell
New-Item archivo.txt
ni archivo.txt
Set-Content archivo.txt "Hola mundo"

# ============================================================
# 4️⃣ VER CONTENIDO DE ARCHIVOS
# ============================================================

# CMD
type archivo.txt
more archivo.txt

# PowerShell
Get-Content archivo.txt
gc archivo.txt
cat archivo.txt
Get-Content archivo.txt -Tail 20     # Últimas 20 líneas
Get-Content archivo.txt -Wait       # Modo seguimiento

# ============================================================
# 5️⃣ EDITAR ARCHIVOS
# ============================================================

notepad archivo.txt
notepad++
code .

# ============================================================
# 6️⃣ COPIAR
# ============================================================

# Copiar archivo
copy origen.txt destino.txt

# Copiar carpeta
xcopy carpeta destino /E /I

# Copia profesional robusta
robocopy origen destino /E

# PowerShell
Copy-Item origen.txt destino.txt
Copy-Item carpeta destino -Recurse

# ============================================================
# 7️⃣ MOVER
# ============================================================

move archivo.txt carpeta\
Move-Item archivo.txt carpeta\

# ============================================================
# 8️⃣ ELIMINAR
# ============================================================

# Eliminar archivo
del archivo.txt
del /f archivo.txt
del *.txt

# Eliminar carpeta
rmdir carpeta
rmdir /s carpeta
rmdir /s /q carpeta

# PowerShell
Remove-Item archivo.txt
Remove-Item carpeta -Recurse -Force

# ============================================================
# 9️⃣ RENOMBRAR
# ============================================================

ren viejo.txt nuevo.txt
Rename-Item viejo.txt nuevo.txt

# ============================================================
# 🔟 BUSCAR ARCHIVOS
# ============================================================

dir archivo.txt /s
dir *.log /s

# PowerShell
Get-ChildItem -Recurse -Filter *.log

# ============================================================
# 1️⃣1️⃣ BUSCAR TEXTO DENTRO DE ARCHIVOS
# ============================================================

find "texto" archivo.txt
findstr "error" archivo.txt
findstr "error" *.log

# PowerShell
Select-String "error" *.log

# ============================================================
# 1️⃣2️⃣ PERMISOS
# ============================================================

# Ver permisos
icacls archivo.txt

# Dar permiso total a usuario
icacls archivo.txt /grant Usuario:F

# Quitar permisos
icacls archivo.txt /remove Usuario

# ============================================================
# 1️⃣3️⃣ ATRIBUTOS
# ============================================================

attrib archivo.txt
attrib +h archivo.txt     # Oculto
attrib -h archivo.txt     # Quitar oculto
attrib +r archivo.txt     # Solo lectura
attrib -r archivo.txt

# ============================================================
# 1️⃣4️⃣ COMPRESIÓN
# ============================================================

# PowerShell
Compress-Archive carpeta archivo.zip
Expand-Archive archivo.zip

# ============================================================
# 1️⃣5️⃣ ENLACES SIMBÓLICOS
# ============================================================

mklink enlace.txt archivo.txt
mklink /D enlaceCarpeta carpeta

# ============================================================
# 1️⃣6️⃣ REDIRECCIÓN Y TUBERÍAS
# ============================================================

dir > lista.txt
dir >> lista.txt
type archivo.txt > copia.txt

# Pipe
dir | more
Get-ChildItem | Where-Object {$_.Length -gt 1MB}

# ============================================================
# 1️⃣7️⃣ VARIABLES DE ENTORNO
# ============================================================

set
echo %PATH%

# PowerShell
$env:PATH
$env:JAVA_HOME="C:\Java"

# ============================================================
# 1️⃣8️⃣ INFORMACIÓN DE DISCO
# ============================================================

chkdsk
wmic logicaldisk get size,freespace,caption
Get-PSDrive

# ============================================================
# 1️⃣9️⃣ ÁRBOL DE DIRECTORIOS
# ============================================================

tree
tree /f

# ============================================================
# 2️⃣0️⃣ COMPARAR ARCHIVOS
# ============================================================

fc archivo1.txt archivo2.txt

# ============================================================
# 2️⃣1️⃣ SINCRONIZACIÓN PROFESIONAL
# ============================================================

robocopy origen destino /MIR /R:3 /W:5 /LOG:log.txt

# ============================================================
# 2️⃣2️⃣ PROCESAMIENTO MASIVO
# ============================================================

# CMD loop
for %f in (*.txt) do type "%f"

# PowerShell loop
Get-ChildItem *.txt | ForEach-Object { Get-Content $_ }

# ============================================================
# 2️⃣3️⃣ FILTRADO AVANZADO POWERSHELL
# ============================================================

Get-ChildItem -Recurse | Where-Object {$_.Length -gt 10MB}
Get-ChildItem | Sort-Object Length -Descending
Get-ChildItem | Measure-Object

# ============================================================
# 2️⃣4️⃣ TRABAJAR CON RUTAS ESPECIALES
# ============================================================

%USERPROFILE%
%APPDATA%
%TEMP%
%PROGRAMFILES%

cd %USERPROFILE%
cd $env:USERPROFILE

# ============================================================
# 2️⃣5️⃣ AUTOMATIZACIÓN BÁSICA (BATCH)
# ============================================================

@echo off
mkdir backup
robocopy documentos backup /E
echo Copia completada
pause

# ============================================================
# 🏁 FIN DE GUÍA COMPLETA
# ============================================================

# Recomendación:
# - Usa PowerShell para scripting moderno
# - Usa robocopy para copias grandes
# - Usa icacls para administración profesional
# - Usa Select-String para búsquedas avanzadas
# ============================================================