# Iglesia de Dios — Leandro N. Alem

Sitio institucional de la Iglesia de Dios en Leandro N. Alem, Misiones.

**Publicado:** [iglesia-de-dios-alem.pages.dev](https://iglesia-de-dios-alem.pages.dev)

## Desarrollo

Requiere Node.js y npm.

```bash
npm install
npm run dev
```

Para generar y previsualizar el sitio:

```bash
npm run build
npm run preview
```

## Publicación

El sitio se publica en Cloudflare Pages. Configurá `npm run build` como comando de compilación y `dist` como directorio de salida. La función `functions/api/latest-live.js` obtiene la transmisión más reciente de YouTube.

## Contenido

La página y sus estilos están en `src/pages/index.astro`; los recursos locales están en `public/`. Los horarios, textos, enlaces e imágenes externas se editan desde esa página.
