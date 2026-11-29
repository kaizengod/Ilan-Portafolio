# Ilan Irausquin — Portafolio profesional

Sitio personal: estrategia de negocios, marketing digital, tecnología y creatividad.
En línea: **https://ilan-portafolio.vercel.app**

## Estructura

| Ruta | Qué es |
|---|---|
| `index.html` | Todo el sitio: secciones, datos de proyectos y JavaScript de interacción. |
| `styles/tailwind.css` | Entrada de Tailwind; se compila en el build (`tailwind.config.js`). |
| `public/img/hero/` | 121 cuadros de la animación del inicio (se cargan después de la página). |
| `public/img/` | Imágenes de proyectos y secciones en WebP. |
| `public/cv.pdf`, `public/tesis/` | CV y tesis descargables. |
| `public/og.jpg`, `public/favicon.svg` | Vista previa al compartir e ícono de pestaña. |

Íconos: Lucide 1.83.0 por CDN (versión fija). Fuentes: Inter, Outfit y JetBrains Mono (Google Fonts).

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # genera dist/
```

Vercel ejecuta `npm run build` y publica `dist/` (ver `vercel.json`).

## Agregar imágenes

Convertir a WebP antes de subirlas (calidad ~80, máx. 1600 px de ancho). Una imagen PNG de 3 MB suele quedar en menos de 250 KB sin diferencia visible.

## Versión en inglés

`/en/` se genera automáticamente desde `index.html` con `scripts/i18n.mjs` (corre en `npm run dev` y `npm run build`).
Al cambiar un texto en español, agrega o actualiza su traducción en `i18n/en.json` (clave = texto exacto en español).
Al compilar, el script avisa qué traducciones quedaron sin usar.
