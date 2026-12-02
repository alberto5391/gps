# 🏗️ Arquitectura del Sistema GPS Tracker

## Diagrama de Flujo Completo

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        SISTEMA GPS TRACKER                              │
└─────────────────────────────────────────────────────────────────────────┘

                            ┌──────────────┐
                            │  Dispositivo │
                            │   (GPS)      │
                            └──────┬───────┘
                                   │
                        ┌──────────┴──────────┐
                        │                     │
                   ┌────▼────┐          ┌────▼────┐
                   │ Android │          │   iOS   │
                   │  5.0+   │          │  12+    │
                   └────┬────┘          └────┬────┘
                        │                     │
                        └──────────┬──────────┘
                                   │
                        ┌──────────▼──────────┐
                        │  Geolocator Plugin  │
                        │  (Acceso a GPS)     │
                        └──────────┬──────────┘
                                   │
                        ╔══════════▼══════════╗
                        ║   FLUTTER APP      ║
                        ║   (gps_app)        ║
                        ║                    ║
                        ║  ┌──────────────┐  ║
                        ║  │  main.dart   │  ║
                        ║  │ Buttons + UI │  ║
                        ║  └──────────────┘  ║
                        ║                    ║
                        ║  ┌──────────────┐  ║
                        ║  │GPSService    │  ║
                        ║  │Get position()│  ║
                        ║  └──────────────┘  ║
                        ║                    ║
                        ║  ┌──────────────┐  ║
                        ║  │APIService    │  ║
                        ║  │POST location │  ║
                        ║  └──────────────┘  ║
                        ║                    ║
                        ║  ┌──────────────┐  ║
                        ║  │LocationData  │  ║
                        ║  │Model (Dart)  │  ║
                        ║  └──────────────┘  ║
                        ╚═════════┬══════════╝
                                  │
                    HTTP POST: /api/location
                    ┌───────────▼───────────┐
                    │   CORS Headers        │
                    │   Content-Type: JSON  │
                    │   Body: {lat, lon}    │
                    └───────────┬───────────┘
                                │
                ┌───────────────┼───────────────┐
                │               │               │
                │   ╔═══════════▼═══════════╗  │
                │   ║   EXPRESS BACKEND    ║  │
                │   ║   (gps_backend)      ║  │
                │   ║                      ║  │
                │   ║  ┌────────────────┐  ║  │
                │   ║  │ server.js      │  ║  │
                │   ║  │ Port: 3000     │  ║  │
                │   ║  └────────────────┘  ║  │
                │   ║                      ║  │
                │   ║  ┌────────────────┐  ║  │
                │   ║  │ express()      │  ║  │
                │   ║  │ cors()         │  ║  │
                │   ║  └────────────────┘  ║  │
                │   ║                      ║  │
                │   ║  ┌────────────────┐  ║  │
                │   ║  │ Rutas API      │  ║  │
                │   ║  │ /api/location  │  ║  │
                │   ║  │ /api/locations │  ║  │
                │   ║  │ /api/health    │  ║  │
                │   ║  └────────────────┘  ║  │
                │   ║                      ║  │
                │   ║  ┌────────────────┐  ║  │
                │   ║  │ Almacenamiento │  ║  │
                │   ║  │ Array en RAM   │  ║  │
                │   ║  │ (25+ items)    │  ║  │
                │   ║  └────────────────┘  ║  │
                │   ╚════════┬════════════╝  │
                │            │               │
                │   HTTP GET: /api/locations│
                │            │               │
                │   ┌────────▼─────────┐    │
                │   │   JSON Array     │    │
                │   │ [{id, lat, lon,  │    │
                │   │  accuracy, etc}] │    │
                │   └────────┬─────────┘    │
                │            │               │
                └────────────┼───────────────┘
                             │
                 ┌───────────▼────────────┐
                 │   CORS Response        │
                 │   Content-Type: JSON   │
                 │   Headers: Permitir    │
                 └───────────┬────────────┘
                             │
        ╔════════════════════▼═════════════════════╗
        ║      REACT FRONTEND (gps_web)          ║
        ║      Port: 3000 (navegador)            ║
        ║                                        ║
        ║  ┌──────────────────────────────────┐  ║
        ║  │ App.js (Componente Principal)    │  ║
        ║  │ - useState (locations, map)      │  ║
        ║  │ - useEffect (fetch cada 3s)      │  ║
        ║  │ - axios.get(/api/locations)      │  ║
        ║  └──────────────────────────────────┘  ║
        ║                                        ║
        ║  ┌──────────────────────────────────┐  ║
        ║  │ ApiKeyWarning.js (Componente)    │  ║
        ║  │ - Avisa si no hay API key        │  ║
        ║  │ - Instrucciones para obtenerla   │  ║
        ║  └──────────────────────────────────┘  ║
        ║                                        ║
        ║  ┌──────────────────────────────────┐  ║
        ║  │ Google Maps @react-google-maps   │  ║
        ║  │ - GoogleMap component            │  ║
        ║  │ - Marker (cada ubicación)        │  ║
        ║  │ - Polyline (trayecto)            │  ║
        ║  │ - InfoWindow (detalles)          │  ║
        ║  │ - Zoom: 12                       │  ║
        ║  └──────────────────────────────────┘  ║
        ║                                        ║
        ║  ┌──────────────────────────────────┐  ║
        ║  │ Sidebar                          │  ║
        ║  │ - Lista de ubicaciones           │  ║
        ║  │ - Click = Centrar en mapa        │  ║
        ║  │ - Número + Coordenadas          │  ║
        ║  │ - Hora de captura               │  ║
        ║  └──────────────────────────────────┘  ║
        ║                                        ║
        ║  ┌──────────────────────────────────┐  ║
        ║  │ App.css (Estilos)                │  ║
        ║  │ - Responsive design              │  ║
        ║  │ - Gradientes y animaciones       │  ║
        ║  │ - Media queries para móvil       │  ║
        ║  └──────────────────────────────────┘  ║
        ╚════════════════┬═══════════════════════╝
                         │
                    Visualización en Navegador
                         │
                    ┌────▼─────────┐
                    │  🗺️ Mapa     │
                    │  📍 Marcador │
                    │  📈 Línea    │
                    │  📋 Lista    │
                    └──────────────┘
```

## Capas de la Arquitectura

```
┌────────────────────────────────────────────────────────────┐
│                   CAPA DE PRESENTACIÓN                     │
│                                                            │
│  ┌─────────────────────┐  ┌──────────────────────────┐   │
│  │  Flutter Mobile     │  │   React Web Browser      │   │
│  │  - 2 botones        │  │  - Mapa Google Maps      │   │
│  │  - GPS en tiempo    │  │  - Marcadores dinámicos  │   │
│  │  - Estado actual    │  │  - Sidebar con lista     │   │
│  │  - Ubicación card   │  │  - Polyline trayecto     │   │
│  └─────────────────────┘  └──────────────────────────┘   │
└────────────────────────────────────────────────────────────┘
                           △
                           │
                 HTTP POST / GET / DELETE
                 JSON Serialization
                           │
┌────────────────────────────────────────────────────────────┐
│                   CAPA DE LÓGICA EMPRESARIAL               │
│                                                            │
│              ┌──────────────────────────────┐             │
│              │  Express.js REST Server      │             │
│              │                              │             │
│              │  POST   /api/location        │             │
│              │  GET    /api/locations       │             │
│              │  GET    /api/locations/latest│             │
│              │  DELETE /api/locations       │             │
│              │  GET    /api/health          │             │
│              │                              │             │
│              │  - CORS middleware           │             │
│              │  - Validación de datos       │             │
│              │  - Manejo de errores         │             │
│              └──────────────────────────────┘             │
└────────────────────────────────────────────────────────────┘
                           △
                           │
                      Lectura/Escritura
                           │
┌────────────────────────────────────────────────────────────┐
│                   CAPA DE DATOS                            │
│                                                            │
│  ┌─────────────────────────────────────────────────────┐  │
│  │  Almacenamiento en Memoria RAM (Array de JS)        │  │
│  │  [                                                   │  │
│  │    {id: 1, lat: 25.1, lon: -77.6, timestamp: ...},  │  │
│  │    {id: 2, lat: 25.2, lon: -77.7, timestamp: ...},  │  │
│  │    ...                                              │  │
│  │  ]                                                   │  │
│  │                                                      │  │
│  │  🔄 Para Producción: Integrar PostgreSQL/MongoDB    │  │
│  └─────────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────────┘
```

## Flujo de Datos - Caso de Uso Completo

```
USUARIO Presiona "Obtener Ubicación Actual"
        │
        ▼
   App Flutter
   GPSService.getPosition()
        │
        ▼
   Plugin Geolocator
   Lee GPS del dispositivo
        │
        ▼
   Obtiene: (lat, lon, accuracy, altitude, timestamp)
        │
        ▼
   LocationData.toJson()
   Serializa a JSON
        │
        ▼
   APIService.saveLocation()
   HTTP POST /api/location
        │
        ├─ Headers: Content-Type: application/json
        ├─ Body: {"latitude": 25.123, "longitude": -77.654, ...}
        │
        ▼
   BACKEND RECIBE
   Express Router POST /api/location
        │
        ▼
   Validación
   - ¿latitude existe?
   - ¿longitude existe?
   - ¿accuracy es número?
   │
   ├─ ✓ Válido → Continuar
   └─ ✗ Inválido → Respuesta de error
        │
        ▼
   Genera ID único (auto-increment)
   Agrega timestamp de servidor
   Almacena en Array en RAM
   │
   locations.push({
     id: 25,
     latitude: 25.123,
     longitude: -77.654,
     accuracy: 5.5,
     altitude: 100.5,
     timestamp: "2024-12-02T...",
     createdAt: "2024-12-02T..."
   })
        │
        ▼
   RESPUESTA al App:
   {
     "success": true,
     "message": "Ubicación guardada",
     "data": { ... }
   }
        │
        ▼
   FRONTEND Web (cada 3 segundos)
   axios.get(/api/locations)
        │
        ▼
   BACKEND RESPONDE
   {
     "success": true,
     "count": 25,
     "data": [
       { id: 1, lat: 25.1, lon: -77.6, ... },
       { id: 2, lat: 25.2, lon: -77.7, ... },
       ...
       { id: 25, lat: 25.123, lon: -77.654, ... }
     ]
   }
        │
        ▼
   React App procesa respuesta
   setState(locations = data)
        │
        ▼
   Renderiza Google Maps
   - Calcula polyline con todas las coordenadas
   - Dibuja marcadores numerados
   - Info windows para cada punto
   - Centra mapa en última ubicación
        │
        ▼
   USUARIO ve mapa con:
   📍 Marcador #25 en (25.123, -77.654)
   📈 Línea conectando todos los puntos
   📋 Ubicación #25 en sidebar
```

## Comunicación de Redes

```
┌──────────────────┐              ┌──────────────────┐
│  Flutter App     │              │  React Frontend  │
│  :59000+         │              │  :3000           │
└────────┬─────────┘              └────────┬─────────┘
         │                                 │
         │ HTTP POST                       │
         │ /api/location                   │ HTTP GET
         │ JSON Body                       │ /api/locations
         │                                 │
         └────────────┬────────────────────┘
                      │
                      ▼
           ┌──────────────────────┐
           │   Express Server     │
           │   localhost:3000     │
           │                      │
           │ CORS Header:         │
           │ Access-Control-Allow │
           │ Origin: *            │
           └──────────────────────┘
```

## Almacenamiento de Datos

```
Ubicación JSON:
┌────────────────────────────────────────────┐
│ {                                          │
│   "id": 1,                    // Número    │
│   "latitude": 25.123456,      // Latitud  │
│   "longitude": -77.654321,    // Longitud │
│   "accuracy": 5.5,            // Metros   │
│   "altitude": 100.5,          // Metros   │
│   "timestamp": "2024-12-...", // ISO 8601 │
│   "createdAt": "2024-12-..."  // Creado   │
│ }                                          │
└────────────────────────────────────────────┘

Array en RAM (Actual):
locations = [
  { id: 1, lat: 25.1, ... },
  { id: 2, lat: 25.2, ... },
  ...
  { id: 25, lat: 25.123, ... }
]

Base de Datos (Futuro):
PostgreSQL Table "locations"
┌─────┬──────────┬───────────┬──────────┬───────────┬────────────┐
│ id  │ latitude │ longitude │ accuracy │ altitude  │ timestamp  │
├─────┼──────────┼───────────┼──────────┼───────────┼────────────┤
│ 1   │ 25.1     │ -77.6     │ 5.5      │ 100.5     │ 2024-12... │
│ 2   │ 25.2     │ -77.7     │ 5.3      │ 102.0     │ 2024-12... │
│ ... │ ...      │ ...       │ ...      │ ...       │ ...        │
└─────┴──────────┴───────────┴──────────┴───────────┴────────────┘
```

## Seguridad Actual vs. Producción

```
DESARROLLO (Actual)         │  PRODUCCIÓN (Futuro)
─────────────────────────── │  ──────────────────────────
Sin autenticación           │  JWT Token Authorization
CORS: * (Todos)             │  CORS: Dominio específico
Sin encriptación            │  HTTPS/TLS
Datos en RAM                │  PostgreSQL/MongoDB
Sin rate limiting           │  Rate limiting
Sin logging                 │  Logging robusto
localhost solo              │  Dominio + DNS
Sin validación rigurosa     │  Validación exhaustiva
Sin backups                 │  Backups automáticos
```

---

**Notas:**
- 📱 Móvil contacta a backend vía HTTP POST
- 🌐 Web contacta a backend vía HTTP GET (cada 3s)
- 🗺️ Visualización ocurre en cliente (navegador)
- 💾 Datos se almacenan en servidor (backend)
- 🔄 Comunicación asincrónica (no bloquea UI)

**Escala de Tiempo:**
1. Usuario presiona botón: 0ms
2. GPS captura ubicación: 100-500ms
3. HTTP request al backend: 50-200ms
4. Backend procesa: 10-50ms
5. Frontend actualiza: Dentro de 3s
