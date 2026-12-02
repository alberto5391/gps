# 🚀 COMANDOS PARA POWERSHELL - GPS Tracker

## ⚠️ IMPORTANTE: Sintaxis de PowerShell

En PowerShell, los comandos se encadenan con **`;`** (punto y coma), **NO** con `&&`.

---

## 🏃 OPCIÓN RÁPIDA: Copiar y Pegar (Recomendado)

Abre **3 Terminales PowerShell** diferentes y ejecuta en cada una:

### Terminal 1: Backend
```powershell
cd "C:\Users\alber\OneDrive\Documentos\visual\gps_backend"; npm install; npm start
```

### Terminal 2: Frontend
```powershell
cd "C:\Users\alber\OneDrive\Documentos\visual\gps_web"; npm install; npm start
```

### Terminal 3: App Móvil (Opcional)
```powershell
cd "C:\Users\alber\OneDrive\Documentos\visual\gps_app"; flutter run -d chrome
```

---

## 🔄 OPCIÓN PASO A PASO

### Terminal 1: Backend
```powershell
# Cambiar a directorio del backend
cd "C:\Users\alber\OneDrive\Documentos\visual\gps_backend"

# Instalar dependencias
npm install

# Iniciar servidor
npm start
```

✅ **Deberías ver:**
```
🚀 Servidor GPS Backend corriendo en http://localhost:3000
📍 Endpoints disponibles:
   POST   /api/location      - Guardar nueva ubicación
   GET    /api/locations     - Obtener todas las ubicaciones
   ...
```

---

### Terminal 2: Frontend
```powershell
# Cambiar a directorio del frontend
cd "C:\Users\alber\OneDrive\Documentos\visual\gps_web"

# Instalar dependencias
npm install

# Iniciar servidor
npm start
```

✅ **Se abrirá automáticamente `http://localhost:3000`**

---

### Terminal 3: App Móvil (Opcional)
```powershell
# Cambiar a directorio de la app
cd "C:\Users\alber\OneDrive\Documentos\visual\gps_app"

# Compilar y ejecutar en Chrome
flutter run -d chrome

# O para Android (si tienes emulador/dispositivo):
# flutter run -d android
```

---

## 🔧 Verificación Rápida

### Verificar que Backend funciona
```powershell
# En una nueva terminal PowerShell
Invoke-WebRequest -Uri http://localhost:3000/api/health
```

**Resultado esperado:**
```
StatusCode        : 200
StatusDescription : OK
Content           : {"status":"ok","message":"Servidor GPS Backend activo"...}
```

### Enviar Ubicación de Prueba
```powershell
$body = @{
    latitude = 25.123456
    longitude = -77.654321
    accuracy = 5.5
    altitude = 100.5
} | ConvertTo-Json

Invoke-WebRequest -Uri http://localhost:3000/api/location `
    -Method POST `
    -ContentType "application/json" `
    -Body $body
```

**Resultado esperado:**
```
{"success":true,"message":"Ubicación guardada","data":{...}}
```

---

## 📌 Configurar Google Maps API Key

### Paso 1: Obtener la clave
1. Ve a https://console.cloud.google.com
2. Crea un proyecto
3. Busca "Maps JavaScript API" → Habilitar
4. Ve a "Credenciales" → "Crear Credencial" → "Clave API"
5. 📋 **Copia tu clave**

### Paso 2: Configurar en tu proyecto
```powershell
# Abre el archivo .env
notepad "C:\Users\alber\OneDrive\Documentos\visual\gps_web\.env"

# O con VS Code:
code "C:\Users\alber\OneDrive\Documentos\visual\gps_web\.env"
```

### Paso 3: Reemplaza la línea
```
Busca:    REACT_APP_GOOGLE_MAPS_API_KEY=AIzaSyDummy123456789
Cambia a: REACT_APP_GOOGLE_MAPS_API_KEY=AIzaSyTuClaveReal1234567890
```

Guarda el archivo (Ctrl+S)

### Paso 4: Reinicia el Frontend
En Terminal 2, presiona **Ctrl+C** para parar y luego ejecuta:
```powershell
npm start
```

✅ Ahora deberías ver el mapa con Google Maps

---

## 🆘 Problemas Comunes

### Error: "Port 3000 is already in use"

```powershell
# Encuentra el proceso usando puerto 3000
Get-Process | Where-Object {$_.ProcessName -eq "node"}

# Mata el proceso (reemplaza PID con el número encontrado)
Stop-Process -Id <PID> -Force

# Ejemplo:
# Stop-Process -Id 1234 -Force
```

Luego intenta nuevamente: `npm start`

---

### Error: "Cannot find module 'express'"

```powershell
# En la terminal del backend
cd "C:\Users\alber\OneDrive\Documentos\visual\gps_backend"
npm install
```

---

### Error: "flutter: command not found"

```powershell
# Verifica que Flutter está instalado
flutter --version

# Si no está instalado, descargalo en:
# https://flutter.dev/docs/get-started/install
```

---

### Error: "No se ve el mapa"

1. Verifica que tienes Google Maps API key válida en `.env`
2. Verifica que reiniciaste el frontend: Ctrl+C y `npm start`
3. Recarga el navegador: F5

---

## 📝 Sintaxis PowerShell vs Bash

| Tarea | PowerShell | Bash/CMD |
|-------|-----------|----------|
| Cambiar directorio | `cd ruta` | `cd ruta` |
| Encadenar comandos | `;` | `&&` o `;` |
| Comentario | `#` | `#` |
| Variable | `$var = valor` | `export var=valor` |
| Ejecutar comando | `comando args` | `comando args` |

---

## 🎯 Checklist de Verificación

- [ ] Terminal 1: Backend corriendo (`npm start`)
- [ ] Terminal 2: Frontend abierto en http://localhost:3000
- [ ] Terminal 3: App Flutter (opcional)
- [ ] Google Maps API key configurado en `.env`
- [ ] Presionaste "Obtener Ubicación" en la app
- [ ] Aparece marcador en el mapa web
- [ ] Sidebar muestra ubicación

---

## 🚀 ¡A Funcionar!

**Ahora tienes todo listo. Copia y pega en tus 3 terminales:**

```powershell
# Terminal 1
cd "C:\Users\alber\OneDrive\Documentos\visual\gps_backend"; npm install; npm start

# Terminal 2
cd "C:\Users\alber\OneDrive\Documentos\visual\gps_web"; npm install; npm start

# Terminal 3 (Opcional)
cd "C:\Users\alber\OneDrive\Documentos\visual\gps_app"; flutter run -d chrome
```

✅ **¡Listo! Tu sistema GPS está funcionando.**

---

**Problemas?** Revisa la sección "Problemas Comunes" arriba.
