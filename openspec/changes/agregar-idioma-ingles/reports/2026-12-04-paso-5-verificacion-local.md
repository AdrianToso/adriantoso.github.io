# Paso 5: verificación local bilingüe

- Fecha: 2026-12-04
- Cambio: agregar-idioma-ingles
- Agente y modelo: Codex / GPT-6
- Herramienta de navegador: Playwright con Chromium headless 1228, instalado previamente fuera de este proyecto; perfil temporal aislado

## Comandos ejecutados
- `node scripts/package-site.mjs`: PASA, ocho archivos y dos HTML.
- Prueba temporal `.worktrees/bilingual-qa/verify.cjs` con Playwright existente: PASA, 59 comprobaciones y 32 revisiones de layout. No se instalaron dependencias del sitio.
- Servidores HTTP locales efímeros del script, uno para la fuente y otro para `_site/`; ambos cerrados al terminar.
- `node --check script.js` y `openspec validate agregar-idioma-ingles`: PASA.

## Escenarios verificados
| Escenario (spec) | Cómo se comprobó | Resultado |
|---|---|---|
| Paridad y contenido completo | Comparación de counts, IDs, fechas, categorías, enlaces; revisión editorial separada | PASA |
| CV español identificado | Tres acciones inglesas con Spanish; URL local y respuesta HTTP 200 | PASA |
| Metadatos y alternativas recíprocas | DOM de ambos HTML, canonical, idiomas y alternativas absolutas | PASA |
| Idioma, recarga e historial | Enlaces, teclado Enter, recarga, Atrás y Adelante en ambos sentidos | PASA |
| Anclas y sección activa | Seis enlaces, posición bajo el encabezado y `aria-current` independiente | PASA |
| Contacto al final | Llegada al final del documento y comprobación de estado activo | PASA |
| Filtros | Conteos 12/2/3/2/3/2, estado exclusivo y texto localizado | PASA |
| Singular y respaldo | Fixture solo en memoria con una tarjeta; es/en y `fr` con respaldo español | PASA |
| Paquete final | Mismos escenarios ejecutados sobre `_site/`; recursos, robots, sitemap y PDF 200 | PASA |

## Anchos y modos revisados
- 1920 / 1440 / 1024 / 768 / 390 / 360 / 320 px, más 720 px como viewport equivalente al zoom 200% de 1440 px (opción admitida en la guía de desarrollo).
- Fuente y paquete, ambos idiomas: scrollWidth igual al viewport, sin elementos visibles fuera del ancho.
- Encabezado: 83 px en escritorio, 121 px en 1024/768/720, 169 px en mobile. Scroll padding: 112, 156 y 184 px respectivamente. Selector: 44 px de alto.
- Se mantiene la cascada documentada: segundo bloque de 1100 y 620 prevalece en el encabezado. No se agregaron breakpoints.
- Capturas revisadas: portada inglesa 1440/320 y española 320; adjuntas a este reporte. Sin recorte ni superposición del selector.
- Sin JS, teclado, impresión y movimiento reducido: ver reporte del paso 6.

## Consola
Sin errores, advertencias, respuestas HTTP fallidas ni solicitudes a recursos remotos durante la carga. Los comprobantes externos conservan los destinos previamente verificados; no se abrieron ni se revalidaron todos los servicios de terceros.

## Qué quedó sin comprobar
Zoom nativo del navegador: se usó el viewport equivalente permitido. Lectura audible con lector de pantalla: ver paso 6.

## Problemas y resolución
Contacto no se activaba al final por ser demasiado corto para alcanzar el umbral → spec, diseño y tarea actualizados antes del ajuste de navegación; repetición completa aprobada.
Control de Brave no disponible en el turno anterior → pruebas de código en Chromium aislado, sin usar el perfil ni las pestañas del usuario.

## Resultado
- Estado: PASA para los escenarios de este paso.
- Bloqueos: ninguno para la funcionalidad bilingüe comprobada.
