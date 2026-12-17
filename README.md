# 🏆 Spelling Bee Champion Pro (PWA)

Entrenador profesional de Spelling Bee instalable en **iPhone, Android y PC**, optimizado para funcionar sin autocorrector y 100% offline.

## 🚀 Cómo subirlo a GitHub Pages (en 2 minutos)

1. Crea un repositorio nuevo en GitHub (por ejemplo `spelling-bee`) y déjalo **Público**.
2. Sube **todos los archivos y la carpeta `icons/`** que vienen dentro del ZIP directamente a la raíz del repositorio (`index.html`, `styles.css`, `app.js`, `palabras.json`, `manifest.json`, `sw.js`, `icons/`).
3. Ve a **Settings → Pages**.
4. En **Build and deployment**, selecciona:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)` y presiona **Save**.
5. Espera ~1 minuto y abre el enlace de tu app (`https://tu-usuario.github.io/spelling-bee/`).

## 📲 Cómo instalarla en el celular

- **iPhone (Safari):** Abre el enlace en Safari → toca el botón **Compartir (⬆️)** → **Agregar a pantalla de inicio**.
- **Android (Chrome):** Abre el enlace en Chrome → toca **Instalar aplicación** (o menú `⋮` → *Agregar a pantalla principal*).

## 🔄 Cómo actualizar las palabras para todos los dispositivos

1. Abre el archivo **`palabras.json`** directamente en tu repositorio de GitHub y haz clic en el ícono de lápiz (**Edit**).
2. Cambia `"packVersion"` (por ejemplo, de `"1.0.0"` a `"1.1.0"`) y agrega o edita las listas dentro de `"lists"`.
   - *Tip:* También puedes crear una lista nueva desde la misma app en tu celular y tocar **📋 JSON** para copiar el bloque ya formateado y pegarlo en `palabras.json`.
3. Guarda los cambios (**Commit changes**).
4. En el celular, toca el botón **🔄** arriba a la derecha (o entra a **📊 → Actualizar → Buscar actualización ahora**). La app descargará las nuevas palabras sin borrar el nombre, las medallas ni el historial del alumno.
