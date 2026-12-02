# 🗺️ GPS Tracker - Sistema Completo

Sistema GPS de rastreo en tiempo real usando **Flutter** (móvil), **Node.js** (backend) y **React** (web).

## 🎯 Descripción del Proyecto

Proyecto escolar que demuestra:
- ✅ Captura de GPS desde dispositivo móvil (Flutter)
- ✅ Envío de datos en tiempo real a backend
- ✅ Almacenamiento y recuperación de ubicaciones
- ✅ Visualización interactiva en mapa web (Google Maps)
- ✅ Arquitectura full-stack moderna

## 📁 Estructura del Proyecto

```
visual/
├── gps_app/              # App móvil Flutter
│   ├── lib/
│   │   ├── main.dart     # UI principal con botones de rastreo
│   │   ├── models/       # Modelos de datos
│   │   └── services/     # Servicios GPS y API
│   ├── android/          # Configuración Android
│   └── pubspec.yaml      # Dependencias Flutter
│
├── gps_backend/          # Backend Node.js Express
│   ├── server.js         # Servidor principal
│   ├── package.json      # Dependencias npm
│   └── .env              # Configuración
│
├── gps_web/              # Frontend React
│   ├── src/
│   │   ├── App.js        # Componente principal
│   │   ├── App.css       # Estilos
│   │   └── components/   # Componentes reutilizables
│   ├── package.json      # Dependencias npm
│   ├── .env              # Configuración (incluye Google Maps API key)
│   └── public/           # Assets estáticos
│
└── README_COMPLETO.md    # Este archivo
```

## 🚀 Inicio Rápido (5 minutos)

### Requisitos Previos
- **Flutter**: [Descargar](https://flutter.dev/docs/get-started/install)
- **Node.js**: [Descargar](https://nodejs.org/) (v16+)
- **Git**: [Descargar](https://git-scm.com/)
- Navegador web (Chrome, Firefox, etc.)

### Paso 1: Backend (Terminal 1)

```bash
cd gps_backend
npm install
npm start
```

✅ Deberías ver: `🚀 Servidor GPS Backend corriendo en http://localhost:3000`

### Paso 2: Frontend Web (Terminal 2)

```bash
cd gps_web
npm install
npm start
```

✅ Se abrirá automáticamente `http://localhost:3000`

### Paso 3: App Móvil (Terminal 3)

#### Opción A: Chrome (Más fácil para desarrollo)
```bash
cd gps_app
flutter run -d chrome
```

#### Opción B: Android (Requiere emulador/dispositivo)
```bash
cd gps_app
flutter run -d android
```

## ⚙️ Configuración

### Google Maps API Key (Requerida para el mapa web)

**⚠️ El mapa web NO funcionará sin una clave válida de Google Maps**

#### Pasos:
1. Ve a [Google Cloud Console](https://console.cloud.google.com)
2. Crea un proyecto nuevo
3. Habilita: "Maps JavaScript API"
4. Crea una "Clave API"
5. Abre `gps_web/.env` y reemplaza:
   ```
   REACT_APP_GOOGLE_MAPS_API_KEY=AIzaSyDummy123456789
   ```
   por tu clave real

6. Reinicia: `npm start` en la carpeta `gps_web`

📖 [Guía completa de configuración de Google Maps](gps_web/GOOGLE_MAPS_SETUP.md)

### Variables de Entorno

#### Backend (`gps_backend/.env`)
```
PORT=3000
NODE_ENV=development
```

#### Frontend (`gps_web/.env`)
```
REACT_APP_GOOGLE_MAPS_API_KEY=AIzaSyDummy123456789
REACT_APP_BACKEND_URL=http://localhost:3000
REACT_APP_REFRESH_INTERVAL=3000
```

## 📱 Usar la Aplicación

### App Móvil (Flutter)

1. **Obtener Ubicación Actual**
   - Presiona el botón "📍 Obtener Ubicación Actual"
   - La app obtiene tu ubicación GPS actual
   - Se envía automáticamente al backend

2. **Rastreo Continuo**
   - Presiona "🔄 Iniciar Rastreo Continuo"
   - Envía actualizaciones cada 5 segundos
   - Presiona "Detener" para parar

### Página Web (React)

1. Abre `http://localhost:3000`
2. Verás:
   - 🗺️ Mapa de Google Maps interactivo
   - 📍 Marcadores para cada ubicación (números)
   - 📈 Línea de trayecto que conecta los puntos
   - 📋 Sidebar con lista de ubicaciones
   - ℹ️ Info windows con detalles al hacer clic en marcadores

3. Funciones:
   - **Clic en Marcador**: Abre detalles de la ubicación
   - **Clic en Ubicación del Sidebar**: Centra el mapa en esa ubicación
   - **"Actualizar Ahora"**: Recarga las ubicaciones del backend

## 🔌 Endpoints API del Backend

### Crear/Guardar Ubicación
```bash
POST http://localhost:3000/api/location

Body:
{
  "latitude": 25.123456,
  "longitude": -77.654321,
  "accuracy": 5.5,
  "altitude": 100.5
}

Response:
{
  "success": true,
  "message": "Ubicación guardada",
  "data": { ... }
}
```

### Obtener Todas las Ubicaciones
```bash
GET http://localhost:3000/api/locations

Response:
{
  "success": true,
  "count": 25,
  "data": [ { id, latitude, longitude, ... } ]
}
```

### Obtener Última Ubicación
```bash
GET http://localhost:3000/api/locations/latest

Response:
{
  "success": true,
  "data": { id, latitude, longitude, ... }
}
```

### Limpiar Todas las Ubicaciones
```bash
DELETE http://localhost:3000/api/locations

Response:
{
  "success": true,
  "message": "Todas las ubicaciones fueron eliminadas"
}
```

### Health Check
```bash
GET http://localhost:3000/api/health

Response:
{
  "status": "ok",
  "message": "Servidor GPS Backend activo",
  "timestamp": "2026-12-02T00:03:00Z"
}
```

## 🧪 Pruebas Manuales

### Verificar que Backend Funciona

```bash
# Windows (PowerShell)
Invoke-WebRequest -Uri http://localhost:3000/api/health

# Windows (CMD)
curl http://localhost:3000/api/health

# Linux/Mac
curl http://localhost:3000/api/health
```

### Enviar Ubicación de Prueba

```bash
# Windows (CMD)
curl -X POST http://localhost:3000/api/location ^
  -H "Content-Type: application/json" ^
  -d "{\"latitude\":25.123456,\"longitude\":-77.654321,\"accuracy\":5.5,\"altitude\":100.5}"

# Linux/Mac
curl -X POST http://localhost:3000/api/location \
  -H "Content-Type: application/json" \
  -d '{"latitude":25.123456,"longitude":-77.654321,"accuracy":5.5,"altitude":100.5}'
```

Respuesta esperada:
```json
{
  "success": true,
  "message": "Ubicación guardada",
  "data": {
    "id": 1,
    "latitude": 25.123456,
    "longitude": -77.654321,
    "accuracy": 5.5,
    "altitude": 100.5,
    "timestamp": "2026-12-02T00:03:00Z",
    "createdAt": "2026-12-02T00:03:00Z"
  }
}
```

## 🛠️ Troubleshooting

### "Port 3000 is already in use"
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Linux/Mac
lsof -i :3000
kill -9 <PID>
```

### "No se ve el mapa web"
- Verifica que tengas una **Google Maps API key válida** en `.env`
- Abre la consola (F12) y busca errores
- Lee la [guía de configuración de Google Maps](gps_web/GOOGLE_MAPS_SETUP.md)

### "La app Flutter no se conecta al backend"
- Verifica que `http://localhost:3000` esté accesible
- En Android físico, usa `http://<tu-ip>:3000` en lugar de `localhost`
- Revisa los logs: `flutter logs`

### "CORS Error"
- El backend ya tiene CORS habilitado
- Si aún hay problemas, verifica que `cors` está en `package.json`

### "No se obtiene ubicación en la app"
- Verifica que permitiste permisos de ubicación
- En dispositivo físico: Ajustes → Ubicación → Habilitar
- En emulador: Emulator settings → Extended Controls → Location

## 📊 Arquitectura

```
┌─────────────────┐
│   Dispositivo   │
│  Móvil (GPS)    │
└────────┬────────┘
         │
         │ Flutter App
         │ (geolocator)
         │
         ├─────► HTTP POST /api/location
         │
         ▼
┌─────────────────────────────────┐
│   Backend Node.js Express       │
│   http://localhost:3000         │
│                                 │
│  - Recibe ubicaciones            │
│  - Almacena en memoria (B.D.)    │
│  - REST API                      │
└─────────────────────────────────┘
         │
         ├─────► HTTP GET /api/locations
         │
         ▼
┌──────────────────────────────────┐
│   Frontend React                 │
│   http://localhost:3000:3000     │
│                                  │
│  - Mapa Google Maps              │
│  - Visualización de ubicaciones  │
│  - Polyline (trayecto)           │
│  - Info windows                  │
└──────────────────────────────────┘
```

## 🗄️ Almacenamiento de Datos

**Actual**: Memoria RAM (se pierden al reiniciar servidor)

**Para Producción**: Integra una base de datos

### Opción 1: PostgreSQL (Recomendado)
```bash
npm install pg
```

### Opción 2: MongoDB
```bash
npm install mongoose
```

### Opción 3: SQLite
```bash
npm install sqlite3
```

Contacta si necesitas ayuda con la integración de BD.

## 📦 Dependencias Instaladas

### Flutter (gps_app/pubspec.yaml)
- `geolocator`: Acceso a GPS del dispositivo
- `http`: Comunicación HTTP
- `provider`: Gestión de estado
- `flutter_lints`: Linting

### Node.js (gps_backend/package.json)
- `express`: Framework web
- `cors`: Habilitar requests cross-origin
- `dotenv`: Gestión de variables de entorno

### React (gps_web/package.json)
- `@react-google-maps/api`: Integración con Google Maps
- `axios`: Comunicación HTTP
- `react-scripts`: Build tools

## 🚢 Despliegue a Producción

### Backend (Node.js)
1. Subeir a Heroku, Vercel, o tu servidor
2. Cambiar `localhost` por URL del servidor
3. Configurar variables de entorno en el servidor

### Frontend (React)
1. `npm run build`
2. Subeir carpeta `build/` a:
   - Vercel
   - Netlify
   - GitHub Pages
   - Tu servidor web

### Actualizar URLs
```
gps_app/lib/services/api_service.dart:
  - Cambiar "http://localhost:3000" por URL de producción

gps_web/.env:
  - REACT_APP_BACKEND_URL=https://tubackend.com
```

## 📚 Documentación Adicional

- [Flutter Documentation](https://flutter.dev/docs)
- [Node.js Documentation](https://nodejs.org/en/docs/)
- [React Documentation](https://react.dev)
- [Google Maps JavaScript API](https://developers.google.com/maps/documentation/javascript)
- [Express.js Guide](https://expressjs.com/)

## ✨ Características Implementadas

- ✅ Captura de GPS en tiempo real
- ✅ Envío de datos al backend
- ✅ Almacenamiento de ubicaciones
- ✅ Visualización en mapa web
- ✅ Polyline con trayecto completo
- ✅ Marcadores numerados
- ✅ Info windows interactivas
- ✅ Lista de ubicaciones
- ✅ Actualización automática
- ✅ Interfaz responsive
- ✅ Manejo de errores
- ✅ Logging

## 🎓 Para tu Maestro

Este proyecto demuestra:
- **Programación móvil**: Flutter con Dart
- **Backend**: Node.js y Express REST API
- **Frontend web**: React con Google Maps
- **Integración**: Comunicación cliente-servidor
- **Full-stack**: Tres capas arquitectónicas
- **Real-time**: Actualización de datos en tiempo real

## 📝 Notas

- Todos los datos se almacenan en **memoria RAM**
- Al reiniciar el servidor, se pierden los datos anteriores
- Para persistencia permanente, integra una base de datos
- Google Maps requiere API key (primeros $200/mes gratis)

## ❓ Preguntas Frecuentes

**P: ¿Funciona sin Google Maps API key?**
R: El mapa no se carga, pero el backend sigue funcionando.

**P: ¿Puedo usar otro mapa?**
R: Sí, puedes reemplazar Google Maps con Leaflet, Mapbox, etc.

**P: ¿Qué pasa si reinicio el backend?**
R: Se pierden todas las ubicaciones (están en RAM).

**P: ¿Cómo obtengo ubicación en dispositivo real?**
R: Instala la app en Android/iOS y permite permisos de ubicación.

**P: ¿Puedo cambiar el puerto 3000?**
R: Sí, edita `gps_backend/server.js` y actualiza las URLs.

## 👨‍💻 Autor

Proyecto escolar - Sistema GPS de Rastreo en Tiempo Real

## 📄 Licencia

Uso libre para propósitos educativos

---

**¿Necesitas ayuda?** Revisa los archivos README en cada carpeta:
- [Backend README](gps_backend/README.md)
- [Frontend README](gps_web/README.md)
- [App Móvil README](gps_app/README.md)
- [Configuración Google Maps](gps_web/GOOGLE_MAPS_SETUP.md)
