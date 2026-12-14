# PORTAFOLIO · Reglas del proyecto

El sitio presenta a Esaú Torres, su trabajo como desarrollador, sus habilidades técnicas y blandas, su formación y sus certificados. Quien lo visita debe poder entender su perfil, explorar proyectos, ver evidencias, contactarlo y descargar su CV en una experiencia coherente en español e inglés.

## 1. Alcance y decisiones

- Lee primero la petición y los archivos que afecta. Respeta los cambios locales. Distingue una consulta o revisión de una orden de implementación.
- Usa hechos confirmados por el propietario y material aprobado del proyecto. Si dos fuentes discrepan, cita las ubicaciones, preserva el dato actual y pregunta por ese punto. Nunca inventes clientes, cargos, fechas, resultados, años, certificaciones, dominio de tecnologías o disponibilidad laboral.
- Conserva los destinos, el contenido aprobado, el idioma y los flujos que la tarea no cambia. Una referencia visual orienta el diseño. No reutilices su identidad, imágenes, código ni logros.
- No publiques datos privados, documentos de identidad, direcciones exactas, tarjetas, secretos ni credenciales, tampoco en informes o capturas. Limita el contacto público a lo aprobado para el sitio. Si un dato es dudoso, informa de su ubicación sin reproducirlo. No hagas commit, push ni despliegue sin encargo.
- Las fotografías personales `foto01.png`, `bloque3.png` y `about4.png` fueron eliminadas intencionalmente. No las recuperes desde Git, no generes reemplazos ficticios ni uses imágenes de personas de bancos de imágenes. El rediseño no utilizará fotografías personales en las secciones principales: compón con tipografía, espacio negativo, elementos gráficos originales, animaciones y recursos visuales relacionados con el desarrollo de software. Conserva las imágenes de certificados, los documentos PDF, la información profesional y los recursos reales de los proyectos.
- Trabaja en cambios pequeños y verificables. No sustituyas el stack ni agregues una biblioteca para una capacidad que ya existe.

## 2. Mapa de la aplicación

| Área | Archivos y responsabilidad |
| --- | --- |
| Next.js App Router y React | `src/app/[locale]/layout.tsx`, `page.tsx` y `pages/` dentro de ese segmento. Mantén TypeScript para componentes nuevos y respeta los módulos JS existentes. |
| Idiomas | `src/proxy.ts` negocia el idioma con `es` como predeterminado. `src/i18n.ts` carga `messages/es.json` o `messages/en.json` con next-intl. |
| Componentes | En `src/app/[locale]/components/` están `layout/`, `home/Certificados.tsx`, `proyectos/googleDrive.js` y `animation/`. El reproductor actual usa YouTube. |
| Interfaz | React Bootstrap, Bootstrap, CSS Modules y Framer Motion. Estilos en `src/app/assets/styles/` y fuentes locales en `src/app/assets/fonts/`. |
| Recursos | `public/images/` se sirve en `/images/` y conserva las imágenes reales de certificados. No contiene fotografías personales: fueron retiradas por decisión del propietario. La cabecera descarga `/docs/CV-Esau-Torres-ES.pdf` en español y `/docs/Resume-Esau-Torres-EN.pdf` en inglés. Ambos archivos se sirven desde `public/docs/` sin prefijo de idioma. |
| Automatización | `opencode.json` registra los roles y comandos de `.agents/`. La guía de uso está en `.agents/LEEME.md`. |

## 3. Experiencia que debe conservarse

| Vista | Español | Inglés | Comprobación mínima |
| --- | --- | --- | --- |
| Inicio | `/es` | `/en` | Presentación, llamadas a la acción, habilidades y apertura de cada certificado. |
| Sobre mí | `/es/pages/about` | `/en/pages/about` | Perfil, educación, experiencia, herramientas, idiomas y enlaces de contacto. |
| Proyectos | `/es/pages/proyectos` | `/en/pages/proyectos` | Cada miniatura abre el proyecto correcto, con descripción completa, video y cierre accesible. |

- Cabecera y pie deben llegar a la misma vista y mantener el idioma. El selector cambia el prefijo y conserva la sección. Comprueba la URL final, el contenido y `html[lang]`. Las rutas desconocidas deben mostrar una página 404 en el idioma activo con enlace al inicio, sin redirigir automáticamente.
- El menú móvil debe abrir, cerrar y liberar el foco. Prueba la navegación, el cambio de idioma y la descarga del CV desde el menú abierto.
- Usa un enlace para navegar o descargar y un botón para una acción. No anides controles interactivos. Ofrece teclado, foco visible y nombres accesibles traducidos. Permite cerrar los diálogos con Escape y devolver el foco al elemento que los abrió. Detén el video al cerrar.
- Muestra estados de espera, error y recuperación donde aporten información. No anuncies que una descarga se completó si solo se sabe que comenzó. Una falla de video o imagen debe conservar el título, la descripción y una forma de salir.

## 4. Regla editorial ES/EN

1. Todo texto visible, accesible o de metadatos se mantiene en los dos catálogos. Incluye navegación, botones, títulos, descripciones, mensajes de estado, errores, texto alternativo informativo, etiquetas ARIA y títulos de video. Una imagen decorativa lleva `alt=""`. Los destinos técnicos, identificadores y números calculados permanecen en el código.
2. Usa español latinoamericano natural e inglés estadounidense idiomático. Conserva nombres propios, tildes, marcas y el mismo sentido en ambos. Corrige ortografía, gramática y puntuación de los dos idiomas al tocar un texto. Mantén una voz profesional, clara y en primera persona para el perfil.
3. Respeta los espacios de nombres y su capitalización, por ejemplo `home`, `about`, `proyectos`, `Navbar`, `Footer` y `components.certificados`. Dentro de cada componente usa `ttl1`, `ttl2`… para títulos y `txt1`, `txt2`… para los demás mensajes. Las secuencias son independientes. Usa el siguiente número libre después del mayor de ese tipo en ambos archivos. No renumeres por orden visual.
4. Hay claves históricas como `Navbar.download_cv`, `Footer.description` y `Hero.title`. Consérvalas mientras tengan consumidores. Al migrar, actualiza en el mismo cambio ambos JSON, todas las referencias y las pruebas. No crees alias de transición permanentes.
5. Escribe mensajes completos con variables ICU o `t.rich` si hay énfasis, enlaces o cambios de orden. Mantén las variables, etiquetas y tipos en ambos idiomas. Usa `useTranslations` o `getTranslations` según el componente. No concatentes trozos traducidos con conjunciones fijas en JSX.
6. Entrega JSON válido en UTF-8, sin claves repetidas, cadenas vacías ni valores de relleno. Comprueba las referencias, el diseño con el texto más largo y la ausencia de claves visibles.

## 5. Dirección visual y accesibilidad

Adapta la composición oscura, la navegación compacta, la jerarquía tipográfica y el protagonismo de los proyectos de [Perry Wang](https://perryw-2023.webflow.io/) a la identidad existente. Evita precargas decorativas, efectos que retengan el contenido y animaciones que interfieran con la lectura.

- No uses fotografías personales en las secciones principales ni recuperes las imágenes retiradas. Compón con tipografía, espacio negativo, elementos gráficos originales, animaciones y recursos visuales alusivos al desarrollo de software. Conserva los certificados, los PDF y las evidencias reales de los proyectos.

- Mantén la base `#0B0F19`, paneles `#1A1F2E`, texto claro, Inter y Special Gothic Expanded One. Reserva el acento para acciones y foco. La guía de diseño detalla colores, escala, movimiento y alertas en `.agents/agents/agente-diseno.md`.
- Objetivo WCAG 2.2 AA. Exige contraste de al menos 4.5:1 para texto normal y 3:1 para texto grande y controles relevantes. No comuniques estados solo con color. Respeta `prefers-reduced-motion` en CSS y en Framer Motion.
- Comprueba los dos idiomas a 320, 390, 768, 1024, 1440 y 1920 px, y a ambos lados del cambio del menú en 991/992 px. Verifica zoom al 200 %, teclado, toque, ausencia de desplazamiento horizontal y que cada control tenga una sola representación activa.
- Reserva las dimensiones de imágenes y videos. Prioriza el contenido inicial y carga los reproductores cuando se soliciten. El objetivo de carga del contenido principal es 2 s. Acepta LCP de hasta 2.5 s y trata un valor mayor de 3 s como bloqueo de rendimiento. Entre 2.5 y 3 s registra el incumplimiento y repite la medición.

## 6. Responsabilidades de los agentes

| Especialista | Puede hacer | Entrega |
| --- | --- | --- |
| `agente-escriba` | Redactar y corregir los dos JSON. | Claves, equivalencias y literales que falta conectar. |
| `agente-diseno` | Implementar interfaz, consumo de claves, accesibilidad, movimiento, alertas y estilos. | Cambios por vista, estados y pruebas visuales pendientes. |
| `agente-qa` | Inspeccionar y comparar en modo de solo lectura. | Dictamen con evidencias, prioridad, reproducción y responsable. |

El agente principal coordina las dependencias. Acuerda las claves antes de conectar la interfaz, espera cada entrega y pasa el resultado final a QA. El principal asume la integración, rutas, dependencias, verificaciones que generan archivos y documentación. Un especialista no se concede permisos adicionales. Separa lo que verificaste de lo que solo dedujiste.

## 7. Verificación, dependencias y entrega

- Usa npm y conserva `package-lock.json`. Para preparar un entorno limpio usa `npm ci`. Revisa los scripts antes de ejecutarlos. Para trabajar en local usa `npm run dev`.
- Ejecuta `node .agents/scripts/verificar.mjs` para catálogos, recursos y referencias estáticas. Después de cambios de código ejecuta `npm run lint`, `npx --no-install tsc --noEmit --incremental false` y `npm run build`. Prueba el resultado con `npm run start`. El proyecto actual no define `npm test`.
- Para medir usa la compilación de producción, tres cargas en frío por ruta y perfil de dispositivo, la mediana y las condiciones de prueba. Diferencia el LCP de la carga completa y los datos de laboratorio de los datos reales de usuarios. Una lectura de código no mide velocidad.
- Al introducir o actualizar paquetes, revisa compatibilidad, mantenimiento, licencias y avisos de seguridad. Prefiere versiones estables compatibles y mantén manifiesto y bloqueo sincronizados. Con acceso autorizado al registro, el responsable de mantenimiento ejecuta `npm outdated`, `npm audit` y `npm audit --omit=dev`. Distingue desarrollo de producción, documenta el alcance y repite pruebas tras corregir. No uses `--force` ni actualices versiones mayores a ciegas.
- QA no instala, no usa red ni genera archivos. El principal le entrega resultados de compilación, navegador, rendimiento y auditoría de la misma revisión. Si faltan pruebas, marca **pendiente**. No declares «sin vulnerabilidades» a partir del archivo de bloqueo.
- Bloquea la publicación ante un flujo esencial roto, exposición de datos privados, errores de compilación, traducciones obligatorias ausentes, fallos de accesibilidad que impidan una tarea o vulnerabilidades altas o críticas sin resolver. Documenta los demás hallazgos y su responsable. No apruebes una revisión incompleta.

## 8. Políticas de LEEME

- `README.md` explica el propósito, requisitos comprobados, instalación con npm, scripts disponibles, rutas por idioma, estructura de recursos y pasos para agregar una sección traducida. Mantenlo al día cuando cambie la forma de instalar, ejecutar, probar o usar el sitio. Sustituye ejemplos de la plantilla por datos verificados al actualizarlo.
- `.agents/LEEME.md` documenta instalación de los agentes, comandos, permisos y limitaciones. Al cambiar un agente o comando, actualiza la guía y verifica su registro en OpenCode.
- Usa ejemplos ejecutables desde la raíz. No documentes funciones futuras como existentes. No incluyas credenciales, datos privados ni capturas con información sensible.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
