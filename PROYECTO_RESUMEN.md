# 🗺️ Proyecto GPS Tracker - Resumen Completo

## Cambio de Estrategia
❌ **Anterior**: Usar GPS del T-Beam (causaba problemas con el módulo GPS)
✅ **Nuevo**: App Flutter + Backend Node.js + Página Web

---

## 📱 1. App Flutter (gps_app)

**Ubicación**: `C:\Users\alber\OneDrive\Documentos\visual\gps_app`

### Estructura
```
lib/
├── main.dart                 # UI principal con 2 botones
├── models/location_data.dart # Modelo de datos
└── services/
    ├── gps_service.dart     # Lógica GPS (singleton)
    └── api_service.dart     # HTTP al backend
```

### Funcionalidades
- ✅ Obtiene GPS del teléfono
- ✅ Botón: "Obtener Ubicación Actual"
- ✅ Botón: "Iniciar Rastreo Continuo"
- ✅ Muestra: Lat, Long, Precisión, Altitud, Hora
- ✅ Envía datos al servidor en tiempo real

### Dependencias
```yaml
geolocator: ^11.0.0
http: ^1.1.0
web_socket_channel: ^3.0.0
provider: ^6.0.0
```

### Instalación y Ejecución
```bash
cd gps_app
flutter pub get
flutter run -d android  # Para Android
flutter run -w          # Para Web
```

### Permisos Android Configurados
```
ACCESS_FINE_LOCATION
ACCESS_COARSE_LOCATION
INTERNET
```

---

## 🖥️ 2. Backend Node.js (gps_backend)

**Ubicación**: `C:\Users\alber\OneDrive\Documentos\visual\gps_backend`

### Estructura
```
gps_backend/
├── server.js          # Servidor Express
├── package.json       # Dependencias
└── README.md         # Documentación
```

### Endpoints API
```
POST   /api/location           Guardar ubicación
GET    /api/locations          Obtener todas
GET    /api/locations/latest   Última ubicación
DELETE /api/locations          Limpiar datos
GET    /api/health            Health check
```

### Instalación y Ejecución
```bash
cd gps_backend
npm install
npm start
```

El servidor corre en: `http://localhost:3000`

### Dependencias
```json
"express": "^4.x"
"cors": "^2.x"
"dotenv": "^16.x"
```

---

## 🌐 3. Próximo Paso: Página Web

**Tecnología**: React + Google Maps API

Mostrará:
- Mapa en tiempo real
- Ubicación actual
- Historial de puntos
- Distancia recorrida

---

## 🚀 Cómo Iniciar Todo

### Terminal 1 - Backend
```bash
cd C:\Users\alber\OneDrive\Documentos\visual\gps_backend
npm start
```
✅ Esperarás: "Servidor GPS Backend corriendo en http://localhost:3000"

### Terminal 2 - App Flutter
```bash
cd C:\Users\alber\OneDrive\Documentos\visual\gps_app
flutter run -d android
```
✅ La app se instalará en tu teléfono/emulador

### Terminal 3 (Futuro) - Página Web
```bash
cd C:\Users\alber\OneDrive\Documentos\visual\gps_web
npm start
```

---

## 📡 Flujo de Datos

```
📱 App Flutter
    ↓ (geolocator)
  GPS del teléfono
    ↓ (http.post)
🖥️ Backend (localhost:3000)
    ↓ (almacena en memoria)
  Locations Array
    ↓ (futuro: PostgreSQL)
🌐 Página Web
    ↓ (http.get)
  Muestra mapa
```

---

## ✅ Checklist del Proyecto

- [x] App Flutter básica
  - [x] Interfaz UI
  - [x] Servicio GPS
  - [x] Servicio API
  - [x] Modelo de datos
  - [x] Permisos Android

- [x] Backend Node.js
  - [x] Servidor Express
  - [x] Endpoints CRUD
  - [x] CORS habilitado
  - [x] Validación básica

- [ ] Página Web
  - [ ] Proyecto React
  - [ ] Google Maps API
  - [ ] Visualización en tiempo real
  - [ ] Historial de ubicaciones

- [ ] Base de Datos
  - [ ] PostgreSQL
  - [ ] Conexión en backend
  - [ ] Tabla de ubicaciones

- [ ] Autenticación
  - [ ] JWT en backend
  - [ ] Login en app
  - [ ] Proteger endpoints

---

## 🧪 Testing

### Backend - Probar endpoints con curl
```bash
# Health check
curl http://localhost:3000/api/health

# Guardar ubicación
curl -X POST http://localhost:3000/api/location \
  -H "Content-Type: application/json" \
  -d '{"latitude":25.1,"longitude":-77.6,"accuracy":5.5}'

# Ver todas las ubicaciones
curl http://localhost:3000/api/locations
```

### App Flutter
1. Instala en emulador/teléfono
2. Presiona "Obtener Ubicación Actual"
3. En el backend deberías ver: "📍 Ubicación recibida: (lat, lon)"

---

## 📚 Documentación

- `gps_app/README_PROYECTO.md` - Detalles de Flutter
- `gps_backend/README.md` - Detalles del backend

---

## 🎯 Para el Maestro

### Presentación del Proyecto
1. Muestra la app Flutter obteniendo GPS
2. Muestra el backend recibiendo datos
3. Muestra la página web con el mapa (próximo paso)
4. Demuestra rastreo continuo: "El GPS se actualiza cada cambio"

### Componentes Evaluables
- ✅ App móvil funcional (Flutter)
- ✅ Backend API (Node.js)
- ⏳ Página web con visualización (React + Google Maps)
- ⏳ Base de datos (PostgreSQL)
- ⏳ Autenticación (JWT)

---

**Estado**: 50% completado ✅
**Próximo paso**: Crear página web React con Google Maps
