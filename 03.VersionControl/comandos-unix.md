# ============================================================
# 🐧 GUÍA DEFINITIVA DE COMANDOS UNIX / LINUX / macOS
# Trabajo completo con archivos, directorios y automatización
# Compatible con bash / sh / zsh
# Copiar y pegar directamente en un .md
# ============================================================

# ============================================================
# 1️⃣ NAVEGACIÓN
# ============================================================

# Mostrar contenido
ls
ls -l              # Formato largo
ls -la             # Incluir ocultos
ls -lh             # Tamaños legibles
ls -R              # Recursivo
ls -lt             # Ordenar por fecha
ls -lS             # Ordenar por tamaño

# Cambiar directorio
cd carpeta
cd ..
cd /
cd ~
cd /ruta/completa

# Mostrar ruta actual
pwd

# ============================================================
# 2️⃣ CREAR DIRECTORIOS
# ============================================================

mkdir carpeta
mkdir carpeta1 carpeta2

# Crear estructura completa
mkdir -p proyecto/src/controllers/models/views

# ============================================================
# 3️⃣ CREAR ARCHIVOS
# ============================================================

touch archivo.txt

# Crear archivo con contenido
echo "Hola mundo" > archivo.txt
echo "Otra línea" >> archivo.txt

# Crear archivo desde entrada estándar
cat > archivo.txt

# ============================================================
# 4️⃣ VER CONTENIDO
# ============================================================

cat archivo.txt
less archivo.txt
more archivo.txt

# Ver primeras líneas
head archivo.txt
head -n 20 archivo.txt

# Ver últimas líneas
tail archivo.txt
tail -n 20 archivo.txt

# Seguir archivo en tiempo real
tail -f archivo.log

# ============================================================
# 5️⃣ EDITAR ARCHIVOS
# ============================================================

nano archivo.txt
vi archivo.txt
vim archivo.txt

# ============================================================
# 6️⃣ COPIAR
# ============================================================

cp archivo.txt copia.txt

# Copiar carpeta
cp -r carpeta destino

# Copiar preservando permisos
cp -a carpeta destino

# ============================================================
# 7️⃣ MOVER
# ============================================================

mv archivo.txt carpeta/
mv viejo.txt nuevo.txt   # Renombrar

# ============================================================
# 8️⃣ ELIMINAR
# ============================================================

rm archivo.txt
rm -f archivo.txt
rm *.txt

# Eliminar carpeta
rm -r carpeta
rm -rf carpeta   # ⚠ Peligroso

# ============================================================
# 9️⃣ BUSCAR ARCHIVOS
# ============================================================

find . -name archivo.txt
find . -name "*.log"
find . -type d
find . -size +10M
find . -mtime -7

# ============================================================
# 🔟 BUSCAR TEXTO DENTRO DE ARCHIVOS
# ============================================================

grep "texto" archivo.txt
grep -i "error" archivo.txt
grep -r "error" .
grep -n "error" archivo.txt
grep -c "error" archivo.txt

# ============================================================
# 1️⃣1️⃣ PERMISOS
# ============================================================

# Ver permisos
ls -l

# Cambiar permisos
chmod 755 archivo.sh
chmod +x script.sh
chmod -r archivo.txt

# Cambiar propietario
chown usuario archivo.txt
chown usuario:grupo archivo.txt

# ============================================================
# 1️⃣2️⃣ ENLACES
# ============================================================

# Enlace simbólico
ln -s archivo.txt enlace.txt

# Enlace duro
ln archivo.txt enlace_duro.txt

# ============================================================
# 1️⃣3️⃣ COMPRESIÓN
# ============================================================

# Tar
tar -cvf archivo.tar carpeta
tar -xvf archivo.tar

# Tar + gzip
tar -czvf archivo.tar.gz carpeta
tar -xzvf archivo.tar.gz

# Zip
zip -r archivo.zip carpeta
unzip archivo.zip

# ============================================================
# 1️⃣4️⃣ PROCESOS
# ============================================================

ps
ps aux
top
htop

kill PID
kill -9 PID
pkill nombre_proceso

# Ejecutar en background
comando &
jobs
fg
bg

# ============================================================
# 1️⃣5️⃣ REDIRECCIÓN Y TUBERÍAS
# ============================================================

comando > salida.txt
comando >> salida.txt
comando 2> error.txt
comando &> todo.txt

# Pipe
ls -l | grep ".txt"
cat archivo.txt | sort | uniq

# ============================================================
# 1️⃣6️⃣ VARIABLES
# ============================================================

# Ver variables
env
printenv

# Crear variable
VAR="Hola"
echo $VAR

# Variable permanente (bash)
export VAR="Hola"

# ============================================================
# 1️⃣7️⃣ INFORMACIÓN DE DISCO
# ============================================================

df -h
du -h
du -sh carpeta
mount
lsblk

# ============================================================
# 1️⃣8️⃣ RED
# ============================================================

ping google.com
curl https://example.com
wget https://example.com/archivo
ifconfig
ip addr

# ============================================================
# 1️⃣9️⃣ USUARIOS
# ============================================================

whoami
who
id
sudo comando

# Cambiar usuario
su usuario

# ============================================================
# 2️⃣0️⃣ AUTOMATIZACIÓN BÁSICA (BASH)
# ============================================================

#!/bin/bash

mkdir backup
cp -r documentos backup
echo "Copia completada"

# ============================================================
# 2️⃣1️⃣ BUCLES
# ============================================================

for f in *.txt; do
  echo "Procesando $f"
done

# ============================================================
# 2️⃣2️⃣ FILTRADO AVANZADO
# ============================================================

ls -lh | sort -k5 -h
cat archivo.txt | awk '{print $1}'
cat archivo.txt | cut -d',' -f1
cat archivo.txt | tr 'a' 'A'

# ============================================================
# 2️⃣3️⃣ COMANDOS ÚTILES AVANZADOS
# ============================================================

history
clear
alias ll='ls -la'
unalias ll

# Fecha
date
cal

# Información sistema
uname -a
hostname
uptime

# ============================================================
# 🏁 FIN DE GUÍA UNIX COMPLETA
# ============================================================

# Recomendación profesional:
# - Usa grep + find combinados
# - Usa tar para backups
# - Usa chmod correctamente
# - Evita rm -rf sin verificar ruta
# ============================================================