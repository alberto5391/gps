# 🚀 Guía de Inicio Rápido - GPS Tracker

Esto te llevará **5 minutos** para que esté todo funcionando.

## ✅ Pre-requisitos (2 minutos)

Verifica que tengas instalado:

```bash
# Verifica Node.js
node --version
npm --version

# Verifica Flutter (si quieres usar la app móvil)
flutter --version
```

Si no los tienes, descarga:
- [Node.js](https://nodejs.org/) (incluye npm)
- [Flutter](https://flutter.dev/docs/get-started/install) (opcional, solo si quieres la app móvil)

## 🏃 Inicio en 3 Pasos

### 1️⃣ Inicia el Backend (Terminal 1)

**PowerShell:**
```powershell
cd "C:\Users\alber\OneDrive\Documentos\visual\gps_backend"; npm install; npm start
```

**CMD (alternativa):**
```cmd
cd C:\Users\alber\OneDrive\Documentos\visual\gps_backend
npm install
npm start
```

✅ Deberías ver:
```
🚀 Servidor GPS Backend corriendo en http://localhost:3000
```

### 2️⃣ Inicia el Frontend Web (Terminal 2)

**PowerShell:**
```powershell
cd "C:\Users\alber\OneDrive\Documentos\visual\gps_web"; npm install; npm start
```

**CMD (alternativa):**
```cmd
cd C:\Users\alber\OneDrive\Documentos\visual\gps_web
npm install
npm start
```

✅ Se abrirá automáticamente `http://localhost:3000` en el navegador

⚠️ **IMPORTANTE**: El mapa no se verá sin Google Maps API key. Ve al paso 3.

### 3️⃣ Configura Google Maps (2 minutos)

**A. En Google Cloud Console:**

1. Ve a https://console.cloud.google.com
2. Crea un proyecto
3. Busca "Maps JavaScript API" → Habilitar
4. Ve a "Credenciales" → Crear Credencial → Clave API
5. 📋 Copia tu clave API

**B. En tu computadora:**

1. Abre: `C:\Users\alber\OneDrive\Documentos\visual\gps_web\.env`
2. Reemplaza:
   ```
   REACT_APP_GOOGLE_MAPS_API_KEY=AIzaSyDummy123456789
   ```
   por tu clave:
   ```
   REACT_APP_GOOGLE_MAPS_API_KEY=AIzaSyTuClaveReal1234567890
   ```
3. Guarda (Ctrl+S)
4. Reinicia en Terminal 2: `npm start`

✅ Ahora deberías ver el mapa en http://localhost:3000

## 🎮 ¡A Jugar!

### Opción A: Desde el Navegador (Chrome)

**PowerShell:**
```powershell
cd "C:\Users\alber\OneDrive\Documentos\visual\gps_app"; flutter run -d chrome
```

**CMD (alternativa):**
```cmd
cd C:\Users\alber\OneDrive\Documentos\visual\gps_app
flutter run -d chrome
```

Verás la app móvil en Chrome. Presiona:
- **"📍 Obtener Ubicación Actual"** → Envía tu ubicación al backend
- **"🔄 Iniciar Rastreo Continuo"** → Rastreo cada 5 segundos

✅ Las ubicaciones aparecerán en el mapa web en tiempo real

### Opción B: En Dispositivo Android

Necesitas:
- Android 5.0+ con ubicación habilitada
- Conexión a la misma red WiFi

**PowerShell:**
```powershell
cd "C:\Users\alber\OneDrive\Documentos\visual\gps_app"; flutter run -d android
```

**CMD (alternativa):**
```cmd
cd C:\Users\alber\OneDrive\Documentos\visual\gps_app
flutter run -d android
```

## 🗺️ Usando el Mapa Web

1. Abre http://localhost:3000
2. Verás:
   - 🗺️ Mapa de Google Maps
   - 📍 Marcadores (números)
   - 📈 Línea que conecta los puntos
   - 📋 Lista de ubicaciones a la izquierda

3. Haz clic en:
   - **Un marcador**: Ver detalles de esa ubicación
   - **Una ubicación del sidebar**: Ir a ese punto en el mapa
   - **"Actualizar Ahora"**: Cargar ubicaciones nuevas

## 🧪 Prueba Rápida sin la App Móvil

Si no quieres usar Flutter, envía una ubicación de prueba desde la terminal:

**PowerShell:**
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

**CMD (alternativa):**
```cmd
curl -X POST http://localhost:3000/api/location ^
  -H "Content-Type: application/json" ^
  -d "{\"latitude\":25.123456,\"longitude\":-77.654321,\"accuracy\":5.5,\"altitude\":100.5}"
```

Recarga el navegador (F5) y verás el marcador en el mapa.

## 📱 Pantallas de la Aplicación

### App Móvil (Flutter)
```
┌─────────────────────────┐
│   GPS TRACKER APP       │
├─────────────────────────┤
│                         │
│   📍 Ubicación Actual   │
│   Lat:  18.050638       │
│   Lon: -92.920770       │
│                         │
│  ┌─────────────────┐   │
│  │ 📍 Obtener      │   │
│  │ Ubicación       │   │
│  └─────────────────┘   │
│                         │
│  ┌─────────────────┐   │
│  │ 🔄 Rastreo      │   │
│  │ Continuo        │   │
│  └─────────────────┘   │
│                         │
│  Estado: Rastreando... │
└─────────────────────────┘
```

### Mapa Web (React)
```
┌──────────────────────────────────┐
│ 🗺️ GPS Tracker - Mapa en Tiempo │
│ Ubicaciones: 25  Última: (25.1) │
├─────────────────┬────────────────┤
│                 │                │
│                 │  Mapa Google   │
│  Ubicaciones    │  Maps          │
│  1. (25.12) ✓   │  📍 ◼ ◼        │
│  2. (25.13)     │  📍 ◼ ◼        │
│  3. (25.14)     │  ═══════       │
│  ...            │  Línea trayecto│
│                 │                │
└─────────────────┴────────────────┘
```

## 🔗 URLs Importantes

- Backend: http://localhost:3000
- Mapa Web: http://localhost:3000 (desde navegador)
- API Health: http://localhost:3000/api/health
- Google Cloud: https://console.cloud.google.com

## ⚠️ Problemas Comunes

### "Port 3000 is already in use"
```bash
# Matar proceso usando puerto 3000
# Windows
netstat -ano | findstr :3000
taskkill /PID <numero> /F

# Linux/Mac
lsof -i :3000
kill -9 <numero>
```

### "No se ve el mapa"
- ✅ ¿Tienes Google Maps API key válida?
- ✅ ¿La guardaste en `.env`?
- ✅ ¿Reiniciaste `npm start`?

### "No se conecta la app Flutter"
- ✅ ¿El backend está corriendo en terminal 1?
- ✅ ¿Puedes acceder a http://localhost:3000/api/health?

### "CORS Error"
- El backend ya tiene CORS activado
- Reinicia el backend: Ctrl+C en Terminal 1, luego `npm start`

## 📊 ¿Qué está pasando?

```
Dispositivo (GPS)
       ↓
App Flutter
       ↓
POST /api/location → Backend Node.js
       ↓
Almacena en memoria
       ↓
GET /api/locations ← Frontend React
       ↓
Visualiza en Google Maps
```

## ✨ Resumen de Teclas

| Acción | Comando |
|--------|---------|
| Iniciar backend | `npm start` en gps_backend |
| Iniciar web | `npm start` en gps_web |
| Iniciar app | `flutter run` en gps_app |
| Detener servidor | Ctrl+C en la terminal |
| Recargar página | F5 en navegador |
| Ver consola | F12 en navegador |

## 🎉 ¡Listo!

Ya tienes:
- ✅ Backend funcionando
- ✅ Mapa web interactivo
- ✅ App móvil (opcional)
- ✅ Almacenamiento de ubicaciones
- ✅ Visualización en tiempo real

## 📚 Siguiente Paso

Para más detalles, lee:
- [README Completo](README_COMPLETO.md)
- [Configuración Google Maps](gps_web/GOOGLE_MAPS_SETUP.md)
- [Backend README](gps_backend/README.md)
- [Frontend README](gps_web/README.md)

---

**¿Preguntas?** Revisa la sección "Troubleshooting" del README completo.
