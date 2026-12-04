# Paso 6: accesibilidad y mejora progresiva

- Fecha: 2026-12-04
- Cambio: agregar-idioma-ingles
- Agente y modelo: Codex / GPT-6
- Herramienta de navegador: Playwright / Chromium aislado y árbol de accesibilidad

## Comandos ejecutados
- Prueba temporal `verify.cjs`: escenarios de teclado, sin JS, media print y movimiento reducido en ambas rutas de fuente y paquete.
- Cálculo de contraste sRGB a partir de los tokens efectivos del selector.

## Escenarios verificados
| Escenario (spec) | Cómo se comprobó | Resultado |
|---|---|---|
| Sin JS | Contexto con JavaScript desactivado: 12 tarjetas visibles, filtros ocultos, selector funcional | PASA |
| URL respetada | Idioma del navegador opuesto al de la URL, sin redirección | PASA |
| Teclado | Tab inicial al skip link, foco visible, Enter al contenido/idioma/details, Espacio y Enter en filtros | PASA |
| Nombres accesibles y estado | Árbol accesible, idioma HTML y de enlaces, región status y contador localizado | PASA |
| Contraste de nuevos controles | Texto: 12,66:1 sobre soft y 13,67:1 sobre paper; foco naranja: 4,76:1 y 5,14:1 | PASA |
| Impresión | Media print y PDF generado tras filtrar: 12 certificados visibles, encabezado y controles ocultos | PASA |
| Movimiento reducido | Preferencia reduce: scroll-behavior auto; no se incorporaron animaciones | PASA |
| Pronunciación y anuncios audibles | No hay sesión de lector de pantalla real disponible en la prueba aislada | FALLA: pendiente de comprobación |

## Anchos y modos revisados
1920 / 1440 / 1024 / 768 / 390 / 360 / 320 px y equivalente de zoom 200% (720 px). Selector de 44 px, sin superposición. Ver medidas y capturas del paso 5.

## Consola
Sin errores ni advertencias durante los escenarios.

## Qué quedó sin comprobar
Pronunciación audible de Español/English y anuncios de filtros con NVDA, Narrator u otro lector real. El árbol de accesibilidad no sustituye esa escucha. No se afirma una auditoría completa de conformidad WCAG del sitio.

## Problemas y resolución
La comprobación funcional de accesibilidad está cubierta mediante navegador aislado. La tarea 6.2 permanece abierta por la revisión audible; no se inventa una excepción ni se marca el paso completo.

## Resultado
- Estado: FALLA por verificación incompleta, sin falla detectada en los escenarios ejecutados.
- Bloqueos: lectura audible pendiente para cerrar formalmente el paso. No se archiva el cambio.
