# Configuración de Google Maps API

## ¿Por qué necesita una clave API?

La aplicación usa Google Maps JavaScript API para mostrar el mapa interactivo. Sin una clave válida, el mapa no se cargará.

## Pasos para Obtener tu Clave API

### 1. Crear Proyecto en Google Cloud Console

1. Ve a [Google Cloud Console](https://console.cloud.google.com)
2. Click en el selector de proyecto (arriba a la izquierda)
3. Click en "Nuevo Proyecto"
4. Nombre: `GPS Tracker`
5. Click en "Crear"

### 2. Habilitar las APIs Necesarias

1. En la barra de búsqueda, escribe `Maps JavaScript API`
2. Click en el resultado
3. Click en "Habilitar"
4. Repite para `Places API` (si deseas búsqueda de lugares)

### 3. Crear Credenciales (Clave API)

1. Ve a "Credenciales" en el menú izquierdo
2. Click en "Crear Credenciales"
3. Selecciona "Clave API"
4. Se creará tu clave
5. Click en el ícono de copiar
6. ✅ **Copia tu clave API**

### 4. Configurar Restricciones (Opcional pero Recomendado)

#### Para Desarrollo Local:
1. Click en tu clave API recién creada
2. En "Restricción de aplicaciones", selecciona "HTTP referrers (sitios web)"
3. Agrega:
   ```
   http://localhost:3000/*
   http://localhost:3000
   127.0.0.1:3000
   ```
4. Click "Guardar"

#### Para Producción:
Después de desplegar, agrega tu dominio:
```
https://tudominio.com/*
https://www.tudominio.com/*
```

### 5. Configurar Restricciones de API

1. Click en tu clave API
2. En "Restricción de API", selecciona "Restricciones de clave"
3. Selecciona solo las APIs que usarás:
   - ✅ Maps JavaScript API
   - ✅ Places API (opcional)
4. Click "Guardar"

## Usar tu Clave API

### Opción A: Archivo `.env` (Recomendado)

1. Abre `.env` en la carpeta `gps_web`:
   ```bash
   REACT_APP_GOOGLE_MAPS_API_KEY=YOUR_API_KEY_HERE
   REACT_APP_BACKEND_URL=http://localhost:3000
   REACT_APP_REFRESH_INTERVAL=3000
   ```

2. Reemplaza `YOUR_API_KEY_HERE` con tu clave
3. Guarda el archivo
4. Reinicia el servidor (`npm start`)

### Opción B: Variables de Entorno

```bash
# En Windows (PowerShell)
$env:REACT_APP_GOOGLE_MAPS_API_KEY="YOUR_API_KEY_HERE"
npm start

# En Windows (CMD)
set REACT_APP_GOOGLE_MAPS_API_KEY=YOUR_API_KEY_HERE
npm start

# En Linux/Mac
export REACT_APP_GOOGLE_MAPS_API_KEY="YOUR_API_KEY_HERE"
npm start
```

## Verificar que Funciona

1. Inicia el servidor web:
   ```bash
   cd gps_web
   npm start
   ```

2. Abre `http://localhost:3000` en el navegador

3. Deberías ver:
   - ✅ Mapa de Google Maps cargado
   - ✅ Zoom y pan funcionando
   - ✅ Círculo de copyright de Google

4. Si ves errores:
   - Revisa la consola del navegador (F12 → Console)
   - Verifica que la clave está en `.env`
   - Verifica que `Maps JavaScript API` está habilitada

## Problemas Comunes

### "Oops! Something went wrong"
- La clave API es inválida
- El dominio no está en la lista de restricciones
- La API no está habilitada en Google Cloud

### "RefererNotAllowedMapError"
- Configuraste restricciones de HTTP referrer
- Agrega `localhost:3000` a la lista de referrers permitidos

### "InvalidKeyMapError"
- La clave no existe
- La clave está vencida
- Hay un error de tipografía

### "MissingKeyMapError"
- No hay clave API configurada
- Revisa el archivo `.env`
- Verifica que `REACT_APP_GOOGLE_MAPS_API_KEY` está definido

## Costos

- **Maps JavaScript API**: Primeros $200 de crédito gratuito mensuales
- **Places API**: Primeros $200 de crédito gratuito mensuales
- Para el desarrollo local, deberías estar dentro del crédito gratuito

[Calcula costos aquí](https://cloud.google.com/maps-platform/pricing)

## Seguridad

⚠️ **IMPORTANTE**:
- **NUNCA** compartas tu clave API públicamente
- **NUNCA** la commits a GitHub sin `.gitignore`
- Usa restricciones de HTTP referrer en producción
- Rota tu clave regularmente si es comprometida
- Si la expones accidentalmente, elimínala y crea una nueva

## Próximos Pasos

1. ✅ Obtén tu clave API
2. ✅ Configura `.env`
3. ✅ Reinicia `npm start`
4. ✅ Verifica que el mapa se carga
5. ✅ Envía ubicaciones desde la app Flutter
6. ✅ Ve las ubicaciones en el mapa web

¿Necesitas ayuda? Revisa los [docs oficiales](https://developers.google.com/maps/documentation/javascript/overview)
