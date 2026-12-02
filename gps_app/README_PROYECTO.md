# GPS Tracker - App Flutter

## Descripción
Aplicación móvil en Flutter que obtiene las coordenadas GPS del teléfono en tiempo real y las envía a un servidor backend (Node.js + PostgreSQL).

## Estructura del Proyecto

```
gps_app/
├── lib/
│   ├── main.dart              # UI principal con botones
│   ├── models/
│   │   └── location_data.dart # Modelo de datos de ubicación
│   └── services/
│       ├── gps_service.dart   # Lógica de GPS (Singleton)
│       └── api_service.dart   # Comunicación con backend
├── android/                   # Configuración Android
├── web/                       # Configuración Web
└── pubspec.yaml              # Dependencias
```

## Dependencias Principales

- **geolocator**: Obtiene ubicación GPS del dispositivo
- **http**: Realiza peticiones HTTP al backend
- **web_socket_channel**: Para comunicación WebSocket (opcional)
- **provider**: State management (para expansiones futuras)

## Instalación

```bash
cd gps_app
flutter pub get
```

## Compilación

### Android
```bash
flutter run -d android
```

### Web
```bash
flutter run -w
```

## Funcionalidades Principales

### 1. **Obtener Ubicación Actual**
- Botón: "Obtener Ubicación Actual"
- Obtiene una única lectura GPS
- Envía los datos al servidor

### 2. **Rastreo Continuo**
- Botón: "Iniciar Rastreo Continuo"
- Escucha el stream de ubicación
- Envía cada cambio de posición al servidor
- Se actualiza cada 10 metros

### 3. **Interfaz de Usuario**
- Muestra estado actual
- Latitude y Longitude (6 decimales)
- Precisión en metros
- Altitud
- Timestamp de la lectura

## Configuración del Servidor

La app espera un servidor backend en `http://localhost:3000` con este endpoint:

**POST /api/location**
```json
{
  "latitude": 25.123456,
  "longitude": -77.654321,
  "accuracy": 5.5,
  "altitude": 100.5,
  "timestamp": "2024-12-01T23:30:00Z"
}
```

**Respuesta esperada:**
```json
{
  "success": true,
  "message": "Ubicación guardada"
}
```

## Permisos Android Configurados

```xml
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
<uses-permission android:name="android.permission.INTERNET" />
```

## Próximos Pasos

1. ✅ App Flutter básica con GPS
2. ⏳ Backend Node.js + Express + PostgreSQL
3. ⏳ Página web con Google Maps
4. ⏳ Autenticación de usuarios
5. ⏳ Historial de ubicaciones

## Notas

- La app solicita permisos GPS al iniciar
- Requiere que el GPS del dispositivo esté activado
- En emulador, usa el Panel de Control de emulación para simular ubicación
- La precisión depende de la señal GPS disponible
