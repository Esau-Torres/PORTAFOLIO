# Agentes del portafolio para OpenCode

Para empezar, abre OpenCode en la raíz de `PORTAFOLIO` y escribe **`/qa`**. Obtendrás una revisión de solo lectura. Para pedir a los tres especialistas que corrijan y revisen un mismo cambio, usa **`/portafolio`** con una instrucción concreta.

## Instalación

1. Descomprime el paquete en una carpeta temporal. Copia `AGENTS.md`, `opencode.json` y la carpeta completa `.agents/` junto al `package.json` del portafolio. No los coloques en `src/` ni en `public/`.
2. Si ya tienes un borrador de `AGENTS.md`, conserva las reglas propias que quieras mantener. Si ya usas `opencode.json` u `opencode.jsonc`, integra los registros de agentes y comandos en tu configuración activa para conservar tus proveedores, modelos y permisos. No dupliques los registros en `.opencode/`.
3. Abre una terminal en la raíz del repositorio. Con OpenCode instalado, comprueba el registro y abre una sesión nueva.

```sh
opencode --version
opencode agent list
opencode
```

Usa el modelo que ya tengas seleccionado en OpenCode. No necesitas fijar Sonnet, crear una cuenta adicional ni poner claves de proveedor en el repositorio. La configuración se probó con OpenCode 1.19.6. En una instalación distinta, verifica que los tres nombres aparezcan como subagentes y que el menú de comandos muestre las cuatro entradas.

## Cómo trabajar

Escribe estos comandos **dentro de OpenCode**. Los tres primeros invocan especialistas. El último se ejecuta en el agente principal `build` para coordinar la tarea y esperar el resultado de cada especialista.

| Comando | Ejemplo | Qué hace |
| --- | --- | --- |
| `/qa` | `/qa Prueba el cambio de idioma en Proyectos y la descarga del CV` | Inspecciona el código y las pruebas disponibles. Identifica qué falta comprobar en navegador. |
| `/escriba` | `/escriba Corrige la ortografía de Navbar, home y about en ambos idiomas sin cambiar hechos` | Edita solo `messages/es.json` y `messages/en.json`. |
| `/diseno` | `/diseno Ajusta las tarjetas de certificados para abrirlas con teclado y respetar el movimiento reducido` | Edita los componentes y estilos que correspondan. |
| `/portafolio` | `/portafolio Corrige los textos fijos del menú y pie, conéctalos a ambos idiomas y verifica las seis rutas` | Coordina al escriba, al diseñador y a QA. El principal integra y reúne las pruebas. |

Sin argumentos, los comandos piden una revisión sin cambios. Para comparar alternativas usa «propón» o «revisa sin editar». Para aplicar una solución indica la acción y la vista. El comando coordinado es el adecuado cuando una tarea afecta tanto los JSON como la interfaz.

### Primer recorrido recomendado

Ejecuta cada línea por separado y revisa la respuesta antes de continuar.

```text
/qa Revisa la navegación, el idioma del menú móvil y los textos fijos en el pie.
/escriba Corrige Navbar.txt1 y about.ttl4. Comprueba también las versiones equivalentes.
/portafolio Traduce la etiqueta de cierre del menú y los encabezados del pie. Verifica el cambio de idioma sin salir de Proyectos.
/diseno Propón sin editar una portada con la paleta actual, tipografía de gran escala y una acción principal.
/qa Revisa los cambios y separa fallos confirmados de pruebas pendientes.
```

La existencia de `/qa` no inicia revisiones automáticas al guardar ni en GitHub. Si quieres una revisión tras una implementación en la misma sesión, usa `/portafolio`.

## Verificación local

Desde la terminal, con las dependencias del proyecto instaladas, puedes ejecutar el mismo control de QA sin usar un modelo.

```sh
node .agents/scripts/verificar.mjs
```

El script usa TypeScript y el analizador ICU que incluye el árbol de dependencias actual de next-intl. No agrega dependencias al proyecto. En un clon limpio, prepara primero el proyecto con `npm ci`. El agente de QA no realiza esa instalación.

| Resultado | Interpretación |
| --- | --- |
| Código 0 | Pasaron las comprobaciones automáticas. Las líneas `REVISAR` requieren criterio editorial. Una marca o un nombre técnico puede ser válido. |
| Código 1 | Se encontró un error, por ejemplo una clave que falta, un tipo no válido, una variable ICU diferente o un recurso local ausente. |
| Código 2 | No se pudo cargar el analizador o TypeScript. Hay que verificar la instalación de dependencias. |

El control compara los JSON, revisa duplicados, valida las convenciones de claves y busca llamadas directas a `useTranslations` y `getTranslations`, atributos literales, texto JSX y rutas literales a imágenes y documentos. Informa las ubicaciones sin copiar los textos de contacto. Los alias, componentes indirectos, claves calculadas, textos construidos y enlaces externos requieren revisión adicional. El encabezado de un PDF no demuestra que el documento se pueda abrir o descargar desde el navegador.

Para una revisión previa a publicar, facilita al principal un navegador o evidencias de las pruebas, la compilación de producción y los resultados vigentes de la auditoría. El agente de QA no navega ni se conecta al registro de npm. Si faltan evidencias, su dictamen debe reflejarlo.

## Archivos y mantenimiento

| Ubicación | Qué modificar |
| --- | --- |
| `AGENTS.md` | Reglas comunes del sitio, criterios de aceptación, idiomas y políticas de documentación. |
| `opencode.json` | Registro, permisos y asociación de cada comando con su agente. |
| `.agents/agents/agente-qa.md` | Matriz de pruebas, prioridades y formato del dictamen. |
| `.agents/agents/agente-diseno.md` | Composición sin retratos, gráficos propios, paleta, tipografías, accesibilidad, animaciones y alertas. Conserva los certificados y recursos reales. |
| `.agents/agents/agente-escriba.md` | Voz, criterios de traducción y tratamiento de las claves. |
| `.agents/commands/` | Encargos de los comandos. Conserva `$ARGUMENTS` para recibir el texto del usuario. |
| `.agents/scripts/verificar.mjs` | Control estático de solo lectura. Si migras una clave histórica, retírala de `legacy` al terminar la migración. |

La raíz usa referencias `{file:...}` para cargar cada archivo de `.agents/`. El cuerpo de estos Markdown contiene la instrucción. Los permisos y el modo se definen una sola vez en la configuración. Si desaparece un comando, verifica que la terminal esté en la raíz y que todos los archivos referenciados existan. En OpenCode 1.19.6 puedes inspeccionar un perfil con `opencode debug agent agente-qa`.

## Referencias

- [Agentes y permisos de OpenCode](https://opencode.ai/v1/docs/agents/)
- [Comandos de OpenCode](https://opencode.ai/v1/docs/commands/)
- [Configuración y referencias a archivos](https://opencode.ai/v1/docs/config/)
- [Guía de migración de OpenCode](https://opencode.ai/docs/migrate-v1/)
- [Referencia visual de Perry Wang](https://perryw-2023.webflow.io/)
- [Métricas web esenciales](https://web.dev/articles/vitals) y [contraste de texto según WCAG](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
