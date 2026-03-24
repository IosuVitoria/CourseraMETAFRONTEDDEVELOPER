# ============================================================
# 🐧 USO DE BASH EN WINDOWS
# Guía completa: WSL, Git Bash, MSYS2 y más
# ============================================================

# ============================================================
# 📌 1️⃣ FORMAS DE USAR BASH EN WINDOWS
# ============================================================

En Windows puedes usar Bash de varias maneras:

1) WSL (Windows Subsystem for Linux)  ✅ RECOMENDADO
2) Git Bash
3) MSYS2
4) Cygwin
5) Docker (contenedores Linux)

La opción más moderna y potente es WSL.

# ============================================================
# 🐧 2️⃣ WSL (Windows Subsystem for Linux)
# ============================================================

WSL permite ejecutar un Linux real dentro de Windows.

Distribuciones disponibles:
- Ubuntu
- Debian
- Kali Linux
- openSUSE
- Arch Linux

# ------------------------------------------------------------
# 🔹 INSTALAR WSL (Windows 10/11)
# ------------------------------------------------------------

# Abrir PowerShell como administrador:

wsl --install

# Reiniciar el sistema cuando lo pida.

# Ver distribuciones disponibles:
wsl --list --online

# Instalar una específica:
wsl --install -d Ubuntu

# Ver distribuciones instaladas:
wsl --list --verbose

# Establecer versión 2:
wsl --set-version Ubuntu 2

# Establecer WSL 2 como predeterminado:
wsl --set-default-version 2

# ------------------------------------------------------------
# 🔹 INICIAR WSL
# ------------------------------------------------------------

wsl
# o
wsl -d Ubuntu

# También desde el menú Inicio → Ubuntu

# ============================================================
# 📂 3️⃣ ACCESO A ARCHIVOS WINDOWS DESDE BASH
# ============================================================

En WSL, los discos Windows están en:

/mnt/c
/mnt/d

Ejemplo:
cd /mnt/c/Users/TuUsuario/Desktop

# Acceder a carpeta Windows desde Linux:
ls /mnt/c

# ============================================================
# 📂 4️⃣ ACCESO A ARCHIVOS LINUX DESDE WINDOWS
# ============================================================

Ruta interna:
\\wsl$

Ejemplo en explorador:
\\wsl$\Ubuntu\home\usuario

# ============================================================
# ⚙️ 5️⃣ COMANDOS BÁSICOS EN BASH (WSL)
# ============================================================

pwd
ls -la
cd carpeta
mkdir carpeta
touch archivo.txt
cp archivo.txt copia.txt
mv archivo.txt carpeta/
rm archivo.txt
rm -rf carpeta

# Buscar archivos
find . -name "*.txt"

# Buscar texto
grep -r "error" .

# ============================================================
# 📦 6️⃣ INSTALAR PAQUETES EN WSL (UBUNTU)
# ============================================================

sudo apt update
sudo apt upgrade
sudo apt install git
sudo apt install curl
sudo apt install build-essential

# ============================================================
# 🧠 7️⃣ EJECUTAR COMANDOS WINDOWS DESDE BASH
# ============================================================

Puedes ejecutar comandos Windows desde WSL:

notepad.exe
explorer.exe .
cmd.exe /c dir
powershell.exe

# ============================================================
# 🔄 8️⃣ EJECUTAR BASH DESDE WINDOWS
# ============================================================

Desde CMD o PowerShell:

wsl ls -la
wsl pwd

# Ejecutar comando específico:
wsl -e bash -c "ls -la"

# ============================================================
# 🛠️ 9️⃣ GIT BASH
# ============================================================

Git Bash se instala al instalar Git para Windows.

Descargar desde:
https://git-scm.com/

Proporciona:
- Bash
- ssh
- scp
- grep
- awk
- sed

Limitaciones:
- No es un Linux real
- No soporta systemd
- No apt

# ============================================================
# 🏗️ 1️⃣0️⃣ MSYS2
# ============================================================

Más avanzado que Git Bash.

Permite:
- Gestor de paquetes pacman
- Compilar software
- Entorno tipo Arch

Instalar:
https://www.msys2.org/

Actualizar:
pacman -Syu

Instalar paquetes:
pacman -S gcc
pacman -S make

# ============================================================
# 🐳 1️⃣1️⃣ BASH CON DOCKER
# ============================================================

Si tienes Docker Desktop:

docker run -it ubuntu bash

# Montar carpeta Windows:
docker run -it -v C:\proyecto:/app ubuntu bash

# ============================================================
# 🚀 1️⃣2️⃣ DIFERENCIAS WSL1 vs WSL2
# ============================================================

WSL1:
- Más rápido accediendo a archivos Windows
- No kernel real Linux

WSL2:
- Kernel Linux real
- Mejor compatibilidad
- Mejor Docker
- Recomendado

# Ver versión:
wsl -l -v

# ============================================================
# ⚡ 1️⃣3️⃣ CONFIGURACIÓN AVANZADA
# ============================================================

Archivo configuración global:
C:\Users\TuUsuario\.wslconfig

Ejemplo:

[wsl2]
memory=4GB
processors=2

# Reiniciar WSL:
wsl --shutdown

# ============================================================
# 🔐 1️⃣4️⃣ SSH EN WSL
# ============================================================

Generar clave:
ssh-keygen

Ver clave pública:
cat ~/.ssh/id_rsa.pub

Conectarse:
ssh usuario@servidor

# ============================================================
# 🧪 1️⃣5️⃣ DESARROLLO CON BASH EN WINDOWS
# ============================================================

Instalar Node:
sudo apt install nodejs npm

Instalar Python:
sudo apt install python3

Instalar Docker dentro de WSL2:
(Solo con integración Docker Desktop)

# Usar VSCode con WSL:
code .

# ============================================================
# 🏁 1️⃣6️⃣ RECOMENDACIÓN PROFESIONAL
# ============================================================

✔ Para desarrollo serio → WSL2
✔ Para solo Git rápido → Git Bash
✔ Para compilación avanzada → MSYS2
✔ Para contenedores → WSL2 + Docker

# ============================================================
# FIN DE GUÍA
# ============================================================