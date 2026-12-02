# Iglesia de Dios — Leandro N. Alem

Sitio web institucional de la Iglesia de Dios en Leandro N. Alem, Misiones. Presenta la comunidad, sus actividades semanales, información para visitantes y el acceso a las transmisiones del canal de YouTube.

**Sitio publicado:** [iglesia-de-dios-alem.pages.dev](https://iglesia-de-dios-alem.pages.dev)

## Contenido

- Presentación de la iglesia, su misión y visión.
- Horarios de reuniones y actividades para distintas edades.
- Dirección, mapa y enlaces a redes sociales.
- Formulario de pedidos de oración.
- Integración con YouTube para mostrar la transmisión pública más reciente.

## Tecnologías

- [Astro](https://astro.build/) con salida estática.
- JavaScript y CSS.
- [Cloudflare Pages](https://pages.cloudflare.com/) para el alojamiento y la función que consulta YouTube.

## Requisitos

- Node.js y npm.
- Una cuenta de Cloudflare si querés publicar el sitio.

## Desarrollo local

Cloná el repositorio e instalá las dependencias:

```bash
git clone https://github.com/thiagoburg/iglesia-de-dios-alem.git
cd iglesia-de-dios-alem
npm install
npm run dev
```

Astro mostrará en la terminal la dirección local para abrir el sitio. Para generar y previsualizar la versión de producción:

```bash
npm run build
npm run preview
```

La compilación genera el sitio estático en `dist/`.

## Publicación en Cloudflare Pages

Conectá el repositorio de GitHub a Cloudflare Pages y configurá:

| Opción | Valor |
| --- | --- |
| Comando de compilación | `npm run build` |
| Directorio de salida | `dist` |
| Variables de entorno | No se requieren |

El sitio principal se genera de forma estática. La ruta `/api/latest-live` usa una Cloudflare Pages Function en `functions/api/latest-live.js` para consultar el feed público de transmisiones de YouTube; por eso, la función está disponible en Cloudflare Pages y no forma parte de la salida estática local.

## Actualizar el contenido

La página está en `src/pages/index.astro`. Allí se pueden editar:

- Horarios y nombres de las actividades.
- Dirección y enlace del mapa.
- Redes sociales, pastores y textos institucionales.
- Imágenes utilizadas en las secciones.

El formulario de pedidos de oración está integrado desde Google Forms. La transmisión más reciente se obtiene desde el feed del canal de YouTube en `functions/api/latest-live.js`.

## Imágenes

El logo y la imagen de perfil utilizada para los pastores están en `public/`. Las fotografías de las actividades y la portada se cargan desde servicios externos y sus URL están definidas al comienzo de `src/pages/index.astro`. Antes de un lanzamiento oficial, verificá que las imágenes sigan disponibles y que su uso esté autorizado; podés reemplazarlas por fotografías propias.

## Estructura

```text
.
├── functions/
│   └── api/
│       └── latest-live.js
├── public/
│   ├── logo.jpg
│   └── pastor-avatar.png
├── src/
│   └── pages/
│       └── index.astro
├── astro.config.mjs
└── package.json
```

## Licencia

No se especifica una licencia de uso en este repositorio.
