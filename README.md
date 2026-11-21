# Iglesia de Dios — Leandro N. Alem

Sitio institucional estático hecho con Astro, HTML y CSS. No requiere backend.

## Desarrollo

```sh
npm install
npm run dev
```

## Build y Cloudflare Pages

```sh
npm run build
```

Conectá el repositorio privado `iglesia-de-dios-alem` a Cloudflare Pages. Usá `npm run build` como comando de build y `dist` como directorio de salida. El sitio es estático y no requiere adaptador ni variables de entorno.

## Actualizar contenido

Los horarios, enlaces, pastores y textos están al inicio de `src/pages/index.astro` para que sean fáciles de encontrar y actualizar. El video de la prédica se cambia desde la constante `sermonVideoId`.

## Fotos provisionales

Las fotos externas actuales se tomaron del proyecto modelo `model-casadefe`; sus enlaces se pueden encontrar en `src/pages/index.astro`. Verificar permisos y disponibilidad, o reemplazarlas por fotografías propias antes del lanzamiento oficial. El logo de la iglesia está en `public/logo.jpg`.
