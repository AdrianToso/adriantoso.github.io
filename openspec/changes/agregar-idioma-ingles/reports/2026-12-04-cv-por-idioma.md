# Descargas de CV por idioma

- Fecha: 2026-12-04
- Cambio: agregar-idioma-ingles
- Agente y modelo: Codex / GPT-6
- Herramienta de navegador: Playwright / Chromium headless aislado, instalado fuera del proyecto.
- Fuente: los dos PDF de `cv/` aportados por el titular. Confirmó que los enlaces internos al ampliado deben apuntar al PDF existente del sitio.

## Comandos ejecutados
- `node scripts/package-site.mjs`: PASA, diez archivos exactos y dos HTML, 14 referencias locales verificadas.
- Comprobador temporal de empaquetado: 23 casos PASA, válidos y negativos, en una copia aislada.
- Comprobador temporal de CV en Chromium: 32 vistas, ocho descargas nuevas en total y cuatro descargas del ampliado; nombres y bytes coinciden con los archivos publicables.
- Revisión temporal con PyMuPDF: dos páginas por copia, contenido profesional conservado palabra por palabra fuera de los bloques retirados, fecha final septiembre de 2026, metadatos innecesarios vacíos y sin adjuntos. Originales locales intactos.
- Comparación binaria del ampliado contra Git: sin cambios.
- `git check-ignore cv/AdrianToso_Resume_esp.pdf cv/AdrianToso_Resume_eng.pdf`: ambos ignorados.
- `node ai-specs/scripts/sync-agent-files.mjs --check`: PASA, 46 archivos sincronizados.
- `openspec validate agregar-idioma-ingles` y `git diff --check`: PASA.
- `gh api 'repos/{owner}/{repo}/pages' --jq .build_type`: `workflow`.

## Escenarios verificados
| Escenario (spec) | Cómo se comprobó | Resultado |
|---|---|---|
| Descarga correspondiente al idioma | Descarga real desde portada y sección de CV, ambos idiomas, con y sin JS, activación con Enter, nombre y SHA-256 | PASA |
| Documento descargable identificado | CV local de dos páginas y ampliado español de tres páginas diferenciados; tres enlaces existentes al ampliado por HTML | PASA |
| Copias públicas sin datos sensibles | Eliminación real de texto/gráficos privados, guardado completo, extracción, metadatos y revisión visual de las cuatro páginas | PASA |
| Enlace interno al ampliado | Ambas copias apuntan al PDF público existente y no al Google Docs original | PASA |
| Lista pública cerrada | Diez archivos exactos; originales locales excluidos por Git y SITE_FILES | PASA |
| Concrete-Quality | Nuevos PDF indican septiembre de 2026; HTML conserva la corrección publicada | PASA |

## Anchos y modos revisados
- 1920 / 1440 / 1024 / 768 / 390 / 360 / 320 px y 720 px como ancho efectivo de 1440 al 200%: sin desbordamiento horizontal, recorte ni superposición de acciones. Botones de al menos 44 px.
- Con y sin JavaScript en ambas rutas; foco programático y activación con teclado de las cuatro acciones nuevas. Se reutilizan los estilos de foco existentes.
- Revisión visual de portada y sección de CV a 1440 y 320 px. Capturas adjuntas: `cv-ES-1440.png`, `cv-ES-320.png`, `cv-EN-1440.png`, `cv-EN-320.png`.
- Las cuatro páginas PDF se renderizaron y revisaron: foto, contenido profesional y competencias legibles, sin restos visibles de los bloques privados.

## Consola
- Sin errores JavaScript ni respuestas HTTP de error durante las pruebas locales.

## Qué quedó sin comprobar
- No se repite la auditoría completa de impresión o lector de pantalla para este agregado de enlaces nativos. Sigue abierta la comprobación audible del cambio bilingüe original.
- Se comprobó reflujo a 720 px como equivalente geométrico de 200%; no el zoom nativo de un navegador visible.
- El resultado remoto de esta actualización se comprueba después del merge y se registra en el PR y en la respuesta al titular.

## Problemas y resolución
- Los originales contenían datos personales y referencias: se conservaron localmente y se publican copias revisadas, con los bloques eliminados realmente, sin superponerlos u ocultarlos.
- La primera revisión de metadatos detectó campos heredados: se vació el diccionario completo antes de establecer título y autor. La verificación final pasó.
- No se agregaron dependencias al sitio ni se modificaron CSS o JavaScript.

## Resultado
- Estado: PASA en las verificaciones locales del alcance.
- Bloqueos: ninguno para publicar estas descargas.
