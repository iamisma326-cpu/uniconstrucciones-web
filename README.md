<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Uniconstrucciones | Ingeniería Civil y Construcción

Sitio web de una empresa de ingeniería civil y construcción, construido con **React + Vite**.

## ▶️ Cómo abrir el proyecto

Solo necesitas **Node.js** (versión 18 o superior).

**1. Abre una terminal en la carpeta del proyecto**

**2. Ejecuta:**

```bash
npm run dev
```

> El script `predev` detecta automáticamente si faltan las dependencias y las instala por ti, así que no hace falta ejecutar `npm install` manualmente.

**3. Abre el navegador en:** `http://localhost:3000`

La página se actualiza sola cuando guardas cambios en `src/`. Para detener el servidor: `Ctrl + C`.

## 📦 Si algo falla

Si aparece un error como `Cannot find module @rollup/rollup-linux-x64-gnu`, borra la instalación y vuelve a empezar:

**En Linux / macOS:**

```bash
rm -rf node_modules package-lock.json
npm run dev
```

**En Windows (PowerShell):**

```powershell
Remove-Item -Recurse -Force node_modules, package-lock.json
npm run dev
```

(en ambos casos, el propio `predev` reinstalará todo automáticamente).

## 🔨 Otros comandos

- `npm run build` — genera la versión de producción en `dist/`
- `npm run preview` — sirve la versión de producción localmente
- `npm run lint` — revisa los tipos con TypeScript
