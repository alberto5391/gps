# 🔍 Verificación del Sistema GPS Tracker

Este script verifica que todos los componentes estén correctamente instalados y configurados.

## ✅ Verifica Tu Sistema

### 1. Node.js y npm

Ejecuta en PowerShell:
```powershell
node --version
npm --version
```

Deberías ver versiones similares a:
- node: v16.0.0 o superior
- npm: 8.0.0 o superior

### 2. Flutter (Opcional, solo si quieres la app móvil)

```powershell
flutter --version
```

Deberías ver:
- Flutter 3.0.0 o superior
- Dart 3.0.0 o superior

### 3. Verificar Instalación de Dependencias

#### Backend
```powershell
cd C:\Users\alber\OneDrive\Documentos\visual\gps_backend
npm list
```

Deberías ver:
- express@^4.x.x ✓
- cors@^2.x.x ✓
- dotenv@^16.x.x ✓

#### Frontend Web
```powershell
cd C:\Users\alber\OneDrive\Documentos\visual\gps_web
npm list
```

Deberías ver:
- @react-google-maps/api@^2.x.x ✓
- axios@^1.x.x ✓
- react@^18.x.x ✓
- react-dom@^18.x.x ✓
- react-scripts@^5.x.x ✓

#### App Móvil (Flutter)
```powershell
cd C:\Users\alber\OneDrive\Documentos\visual\gps_app
flutter pub get
```

Verifica pubspec.yaml tiene:
- geolocator ✓
- http ✓
- provider ✓

### 4. Verificar Archivos de Configuración

Deberían existir:
- `gps_backend/server.js` ✓
- `gps_web/src/App.js` ✓
- `gps_web/.env` ✓
- `gps_app/lib/main.dart` ✓
- `gps_app/lib/services/gps_service.dart` ✓
- `gps_app/lib/services/api_service.dart` ✓

### 5. Puertos Disponibles

Verifica que el puerto 3000 está disponible:

**Windows PowerShell:**
```powershell
netstat -ano | findstr :3000
```

Si hay algo, significa que el puerto está en uso. Mata el proceso:
```powershell
Get-Process | Where-Object {$_.ProcessName -eq "node"} | Stop-Process -Force
```

### 6. Google Maps API Key

Verifica que `.env` tiene la clave configurada:

```powershell
cd C:\Users\alber\OneDrive\Documentos\visual\gps_web
Get-Content .env | findstr REACT_APP_GOOGLE_MAPS_API_KEY
```

Debería mostrar algo como:
```
REACT_APP_GOOGLE_MAPS_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXX
```

⚠️ Si dice `AIzaSyDummy123456789`, necesitas obtener una clave real.

## 🚀 Test Rápido (3 minutos)

### Terminal 1: Backend
```powershell
cd C:\Users\alber\OneDrive\Documentos\visual\gps_backend
npm start
```

✅ Deberías ver: `🚀 Servidor GPS Backend corriendo en http://localhost:3000`

### Terminal 2: Verificar Backend

```powershell
# En una nueva PowerShell
Invoke-WebRequest -Uri http://localhost:3000/api/health
```

Respuesta esperada:
```json
{
  "status": "ok",
  "message": "Servidor GPS Backend activo"
}
```

### Terminal 3: Enviar Test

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

Respuesta esperada:
```json
{
  "success": true,
  "message": "Ubicación guardada",
  "data": {
    "id": 1,
    "latitude": 25.123456,
    ...
  }
}
```

### Terminal 4: Obtener Ubicaciones

```powershell
Invoke-WebRequest -Uri http://localhost:3000/api/locations
```

Debería mostrar las ubicaciones guardadas.

### Terminal 5: Frontend Web

```powershell
cd C:\Users\alber\OneDrive\Documentos\visual\gps_web
npm start
```

✅ Debería abrir `http://localhost:3000` automáticamente

Verifica:
- El página carga sin errores
- Se ve el mapa de Google Maps
- Aparece la ubicación de prueba que enviaste

---

## 📋 Checklist Final

Antes de presentar el proyecto:

- [ ] Node.js y npm instalados
- [ ] npm install ejecutado en las 3 carpetas
- [ ] Google Maps API key configurada en `.env`
- [ ] Backend corre sin errores
- [ ] Frontend web carga correctamente
- [ ] Se ven marcadores en el mapa
- [ ] Puedo enviar ubicaciones y aparecen en el mapa
- [ ] La app Flutter compila sin errores
- [ ] La app Flutter envía ubicaciones correctamente
- [ ] Readme del proyecto está completo

---

## 🆘 Si algo no funciona

### "Port 3000 already in use"
```powershell
Get-Process | Where-Object {$_.ProcessName -eq "node"} | Stop-Process -Force
```

### "Cannot find module 'express'"
```powershell
cd C:\Users\alber\OneDrive\Documentos\visual\gps_backend
npm install
```

### "No se ve el mapa"
1. Abre `C:\Users\alber\OneDrive\Documentos\visual\gps_web\.env`
2. Verifica que `REACT_APP_GOOGLE_MAPS_API_KEY` no es el valor dummy
3. Reinicia: `npm start` en la carpeta gps_web

### "Flutter no conecta"
```powershell
# En gps_app/lib/services/api_service.dart
# Cambia localhost por tu IP si estás en dispositivo físico
final String baseUrl = 'http://<TU_IP>:3000';
```

### "CORS Error"
El backend ya tiene CORS habilitado. Si aún hay error:
1. Para el backend: Ctrl+C
2. Reinicia: `npm start`

---

## 📞 Contacto

Si los tests no funcionan:
1. Revisa los logs: `flutter logs`
2. Abre consola del navegador: F12
3. Verifica que el backend está corriendo: http://localhost:3000/api/health
4. Revisa que los puertos están libres

---

**Última actualización**: Diciembre 2024
