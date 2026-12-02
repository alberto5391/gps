# GPS Tracker Backend

## Descripción
Servidor Node.js + Express que recibe y almacena coordenadas GPS desde la app Flutter.

## Instalación

```bash
cd gps_backend
npm install
```

## Inicio del Servidor

```bash
npm start
```

El servidor correrá en `http://localhost:3000`

## Endpoints API

### 1. POST /api/location
Guardar una nueva ubicación

**Body:**
```json
{
  "latitude": 25.123456,
  "longitude": -77.654321,
  "accuracy": 5.5,
  "altitude": 100.5,
  "timestamp": "2024-12-01T23:30:00Z"
}
```

**Response:**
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
    "timestamp": "2024-12-01T23:30:00Z",
    "createdAt": "2024-12-01T23:35:00Z"
  }
}
```

### 2. GET /api/locations
Obtener todas las ubicaciones registradas

**Response:**
```json
{
  "success": true,
  "count": 10,
  "data": [
    { "id": 1, "latitude": 25.1, "longitude": -77.6, ... },
    { "id": 2, "latitude": 25.2, "longitude": -77.7, ... }
  ]
}
```

### 3. GET /api/locations/latest
Obtener la última ubicación registrada

### 4. DELETE /api/locations
Limpiar todas las ubicaciones (para testing)

### 5. GET /api/health
Health check del servidor

## Características Actuales

- ✅ Servidor Express en puerto 3000
- ✅ CORS habilitado (acepta conexiones desde cualquier origen)
- ✅ Almacenamiento en memoria (para desarrollo)
- ✅ Endpoints para guardar y recuperar ubicaciones
- ⏳ Autenticación (en desarrollo)
- ⏳ Base de datos PostgreSQL (próximo paso)
- ⏳ Autenticación JWT (próximo paso)

## Próximos Pasos

1. Conectar a PostgreSQL
2. Agregar autenticación JWT
3. Agregar historial paginado
4. WebSocket para tiempo real
5. Validación de datos más robusta

## Testing

Usar Postman o cURL:

```bash
# Guardar ubicación
curl -X POST http://localhost:3000/api/location \
  -H "Content-Type: application/json" \
  -d '{"latitude":25.1,"longitude":-77.6,"accuracy":5.5,"altitude":100.5}'

# Obtener ubicaciones
curl http://localhost:3000/api/locations

# Health check
curl http://localhost:3000/api/health
```

## Variables de Entorno (.env)

```
PORT=3000
NODE_ENV=development
```
