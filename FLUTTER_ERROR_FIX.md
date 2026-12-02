# 🔧 Solución: Error Flutter "failed to delete a directory"

## ❌ Error Recibido
```
Flutter failed to delete a directory at "build\flutter_assets". 
The flutter tool cannot access the file or directory.
```

## ✅ Solución Rápida (1 minuto)

Ejecuta en PowerShell EN la carpeta `gps_app`:

```powershell
cd "C:\Users\alber\OneDrive\Documentos\visual\gps_app"
flutter clean
flutter pub get
flutter run -d chrome
```

**Listo!** Flutter se recompilará correctamente.

---

## 🔍 Causas Comunes

1. **Proceso Flutter corriendo en otro lugar** - Flutter mantiene archivos bloqueados
2. **Permisos insuficientes** - La carpeta 'build' está protegida
3. **Cache desactualizado** - Dependencias o archivos corruptos
4. **Chrome bloqueando archivos** - Proceso previo no terminó correctamente

---

## 🛠️ Soluciones (en orden de efectividad)

### SOLUCIÓN 1: `flutter clean` (Recomendado - 90% de los casos)

```powershell
cd "C:\Users\alber\OneDrive\Documentos\visual\gps_app"
flutter clean
flutter pub get
flutter run -d chrome
```

✅ **¿Por qué funciona?**
- `flutter clean`: Elimina completamente el directorio 'build'
- `flutter pub get`: Descarga dependencias frescas
- `flutter run`: Recompila todo desde cero

---

### SOLUCIÓN 2: Ejecutar como Administrador

```powershell
# 1. Cierra PowerShell completamente
# 2. Click derecho en PowerShell → "Ejecutar como administrador"
# 3. Ejecuta en la nueva ventana:

cd "C:\Users\alber\OneDrive\Documentos\visual\gps_app"
flutter clean
flutter run -d chrome
```

✅ **¿Por qué funciona?**
- Permisos elevados permiten eliminar archivos protegidos

---

### SOLUCIÓN 3: Eliminar Carpeta Manualmente

```powershell
# 1. Abre Explorador de Archivos
# 2. Ve a: C:\Users\alber\OneDrive\Documentos\visual\gps_app
# 3. Click derecho en carpeta 'build' → "Eliminar"
# 4. En PowerShell:

cd "C:\Users\alber\OneDrive\Documentos\visual\gps_app"
flutter pub get
flutter run -d chrome
```

---

### SOLUCIÓN 4: Finalizar Procesos Bloqueantes

Si hay Chrome o Flutter corriendo en segundo plano:

```powershell
# Listar procesos Chrome
Get-Process | Where-Object {$_.ProcessName -like "*chrome*"}

# Eliminar carpeta build
cd "C:\Users\alber\OneDrive\Documentos\visual\gps_app"
Remove-Item -Path "build" -Recurse -Force -ErrorAction SilentlyContinue

# Reintentar
flutter pub get
flutter run -d chrome
```

---

### SOLUCIÓN 5: Cambiar Ubicación del Proyecto

Como último recurso, si persiste el error:

```powershell
# 1. Copia la carpeta gps_app a otra ubicación (sin espacios):
#    Por ejemplo: C:\gps_app

# 2. En PowerShell:
cd "C:\gps_app"
flutter clean
flutter pub get
flutter run -d chrome
```

✅ **¿Por qué funciona?**
- Rutas con espacios (OneDrive) a veces causan problemas de permisos

---

## 🚀 Resumen Rápido

| Si... | Ejecuta |
|-------|---------|
| Nunca ha funcionado | `flutter clean; flutter pub get; flutter run -d chrome` |
| Funcionaba antes | `flutter clean` |
| Persistente | Ejecuta como administrador + `flutter clean` |
| Todavía falla | Elimina carpeta 'build' manualmente |
| Nada funciona | Mueve proyecto a ruta sin espacios: `C:\gps_app` |

---

## 📋 Checklist si Continúa el Error

- [ ] Ejecutaste `flutter clean`?
- [ ] Ejecutaste `flutter pub get`?
- [ ] ¿Es PowerShell como administrador?
- [ ] ¿Hay otra ventana de Flutter corriendo?
- [ ] ¿La ruta tiene espacios? (`OneDrive` → prueba `C:\gps_app`)
- [ ] ¿Verificaste que `flutter --version` funciona?

---

## 💡 Prevenir en el Futuro

1. **Siempre detén Flutter correctamente** (Ctrl+C en terminal)
2. **No tengas múltiples instancias de Flutter**
3. **Usa `flutter clean` regularmente**
4. **Mantén ruta del proyecto sin espacios** (ideal: `C:\projects\gps_app`)

---

## ✅ ¡RESUELTO!

Una vez que ejecutes `flutter clean`, el error debería desaparecer.

**Próximo paso:** Accede a http://localhost:3000 para ver el mapa web.

---

**Creado:** Diciembre 2026
**Versión:** 1.0
