# Paso 7: paquete y preparación de publicación

- Fecha: 2026-12-04
- Cambio: agregar-idioma-ingles
- Agente y modelo: Codex / GPT-6
- Herramienta de navegador: Playwright / Chromium aislado

## Comandos ejecutados
- `node scripts/package-site.mjs`: ocho archivos, dos HTML y doce referencias locales verificadas.
- Prueba temporal `package-check.cjs`: 23 casos PASA en copia aislada, sin modificar los HTML reales.
- `node ai-specs/scripts/sync-agent-files.mjs --check`: 46 archivos sincronizados, 11 skills y 2 agentes.
- `node --check script.js`, `openspec validate agregar-idioma-ingles` y `git diff --check`: PASA.
- `gh api 'repos/{owner}/{repo}/pages' --jq .build_type`: `workflow`.
- `git fetch origin` y `git merge --ff-only origin/main`: rama actualizada a la base remota `4c24b84`, sin conflictos ni cambios de contenido.

## Escenarios verificados
| Escenario (spec) | Cómo se comprobó | Resultado |
|---|---|---|
| Directorios y referencias relativas | Raíz, en/, ./, ../, query y fragmentos válidos | PASA |
| Referencias inválidas en ambos HTML | Ausente, no publicable, mayúsculas, escape simple/codificado, barra inversa, esquema y codificación inválida | PASA |
| Seguridad de enlaces | `_blank` sin noopener falla e identifica el documento | PASA |
| Lista pública cerrada | Comparación de archivos exactos, sin docs, specs, scripts ni agentes | PASA |
| Navegación del paquete final | Repetición de escenarios en servidor de `_site/`, sin 404 | PASA |
| Privacidad | Diff revisado; fuentes profesionales conservadas y PDF sin cambios | PASA |
| Configuración de publicación | API de Pages devuelve workflow | PASA |

## Anchos y modos revisados
Ambos idiomas del paquete en 1920 / 1440 / 1024 / 768 / 390 / 360 / 320 y 720 px. Sin JS, teclado, print y reduce comprobados en el paso 6, con su limitación de lector real.

## Consola
Sin errores en el paquete. La primera consulta remota falló por la red restringida del entorno; la consulta con permiso de red devolvió workflow.

## Qué quedó sin comprobar
Este reporte registra las comprobaciones previas al commit. El resultado de CI, merge, despliegue y respuestas de las dos URLs públicas se verificará después de subir el commit y se comunicará con sus enlaces en el PR y en la entrega.

## Problemas y resolución
Validación original de un solo HTML → se recorren todos los HTML de SITE_FILES y se resuelven sus referencias desde el documento de origen; 23 casos de regresión aprobados.

## Resultado
- Estado: PASA para paquete, harness y preparación de publicación.
- Bloqueos de publicación: ninguno en configuración ni validaciones locales; lectura audible pendiente documentada en paso 6. El usuario pidió publicar el 04/12/2026.
