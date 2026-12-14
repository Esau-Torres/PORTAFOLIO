# Portafolio de Esaú Torres

Portafolio bilingüe con Next.js App Router, TypeScript, Bootstrap, CSS Modules, Framer Motion y next-intl. La portada combina tipografía, gráficos propios y fuentes locales, sin fotografías personales.

## Desarrollo

Next.js 16.5.1 requiere Node.js 20.9 o superior. Entorno comprobado: Node.js 26.7.0 y npm 11.19.0. Desde la raíz:

```bash
npm ci
npm run dev
```

Abre [Inicio en español](http://localhost:3000/es) o [Home in English](http://localhost:3000/en). El selector conserva la sección. Las direcciones inexistentes bajo cada idioma muestran una página 404 con enlace al inicio.

| Vista | ES | EN |
| --- | --- | --- |
| Inicio y certificados | `/es` | `/en` |
| Sobre mí | `/es/pages/about` | `/en/pages/about` |
| Proyectos | `/es/pages/proyectos` | `/en/pages/proyectos` |

Las tarjetas abren diálogos con Enter, Espacio o toque. Para cerrar, usa Escape o el botón de cierre. Los certificados están en `public/images/`. Las miniaturas y la reproducción de proyectos requieren conexión a YouTube. El reproductor solo se carga al abrir el detalle.

El botón de la cabecera descarga el documento de `public/docs/` que corresponde al idioma activo: `CV-Esau-Torres-ES.pdf` en español y `Resume-Esau-Torres-EN.pdf` en inglés. Al cambiar de idioma, comprueba que el nombre y el contenido de la descarga coincidan con el PDF correspondiente.

## Agregar una sección

1. Crea `src/app/[locale]/pages/<seccion>/page.tsx` con un `main` de id `main-content`, `tabIndex={-1}` y un único `h1`.
2. Define un espacio de nombres idéntico en `messages/es.json` y `messages/en.json`. Usa `ttlN` para títulos y `txtN` para mensajes, conservando variables ICU y etiquetas.
3. Usa `getTranslations` de `next-intl/server` en el servidor o `useTranslations` de `next-intl` en el cliente. Agrega los enlaces correspondientes a cabecera y pie con el prefijo del idioma activo.

## Verificación

```bash
node .agents/scripts/verificar.mjs
npm run lint
npx --no-install tsc --noEmit --incremental false
npm run build
npm run start
```

`npm run start` sirve la compilación de producción en local. Prueba las rutas anteriores en ambos idiomas, incluidos el menú en 991 y 992 px, el teclado, el movimiento reducido, el zoom al 200 %, los diálogos y la descarga del PDF. El verificador estático no reemplaza estas pruebas.
