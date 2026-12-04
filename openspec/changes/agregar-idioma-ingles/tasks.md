## 0. Preparación: crear la rama (OBLIGATORIO, PRIMER PASO)

- [x] 0.1 Confirmar `feature/agregar-idioma-ingles`, creada desde `main` durante la planificación e integrada por avance rápido hasta `e0f982e`; verificar que incluye `main` y que conserva las mejoras previas antes de editar. Si se retoma en otro checkout, crear esa rama desde `main` e integrar la base revisada antes de tocar archivos.
- [x] 0.2 Ejecutar la verificación base (`node scripts/package-site.mjs` y `node ai-specs/scripts/sync-agent-files.mjs --check`) y registrar el estado inicial en `reports/AAAA-MM-DD-paso-0-base.md`.

## 1. Preparar las specs y las reglas bilingües

- [x] 1.1 Leer el flujo `openspec-sync-specs` disponible y consolidar primero la spec base `descubrimiento-profesional` de `mejorar-seo-certificados`; comprobar que el requisito modificado de este cambio tiene su base. No archivar ni reescribir reportes históricos. Al consolidar posteriormente este cambio, aplicar su delta después del anterior.
- [x] 1.2 Actualizar `docs/base-standards.md` §0 y §2, `docs/frontend-standards.md` §1–3 y §5 y `openspec/config.yaml` según las modificaciones concretas del diseño: dos HTML, español rioplatense e inglés, documentación española e identificadores existentes conservados. Ejecutar el sincronizador después de modificar la fuente canónica y comprobar `--check`.
- [x] 1.3 Preparar inventario paralelo por sección y textos accesibles, tomando como fuente `index.html` de `e0f982e` y `docs/content-model.md` §8; registrar excepciones de nombres oficiales, nivel de inglés y CV español en `reports/AAAA-MM-DD-paridad-editorial.md`.

## 2. Crear la versión inglesa y la navegación por idioma

- [x] 2.1 Crear `en/index.html` con `lang="en"`, estructura semántica y traducción completa del inventario de 1.3, sin añadir hechos profesionales; conservar IDs, categorías, fechas ISO, destinos externos y orden editorial.
- [x] 2.2 Adaptar las rutas inglesas a recursos compartidos; conservar el PDF original y señalar visiblemente su idioma español en todas las acciones de CV.
- [x] 2.3 Agregar el selector Español/English a los dos HTML, separado del `nav` de secciones, con enlaces nativos, `lang`, `hreflang`, nombre accesible e indicador `aria-current="page"`; cada cambio abre el inicio de la versión elegida.
- [x] 2.4 Adaptar encabezado y selector en `styles.css`, reutilizando tokens y media queries ganadoras; medir altura del encabezado, reflujo y espacio de anclas. Mantener foco visible, controles de 44 px en mobile, impresión y movimiento reducido.
- [x] 2.5 Actualizar Concrete-Quality a `Dic. 2025 — Sep. 2026` / `Dec. 2025 — Sep. 2026` y retirar `ACTUAL` / `CURRENT`, según la declaración directa del titular del 04/12/2026; conservar aportes y tecnologías.
- [x] 2.6 Revisar los dos PDF aportados en `cv/` y generar copias públicas de dos páginas en `downloads/`, eliminando datos sensibles y metadatos no necesarios; mantener los originales locales sin cambios y excluirlos de Git. Registrar fuente y revisión en el reporte de CV.
- [x] 2.7 Agregar descarga por idioma en portada y sección de CV, con download y nombres accesibles; conservar e identificar los enlaces al CV ampliado español. Confirmar el destino del enlace interno al ampliado en las nuevas copias.

## 3. Localizar filtros y metadatos

- [x] 3.1 Localizar singular/plural del contador desde `document.documentElement.lang`, con mapa interno es/en y respaldo español; traducir el texto inicial en cada HTML y mantener `hidden`, `role="status"`, `aria-pressed` y `textContent`.
- [x] 3.2 Mantener navegación activa limitada a los enlaces de sección, sin modificar el estado del selector de idioma; reconocer Contacto al final del documento aunque su encabezado no alcance el umbral superior.
- [x] 3.3 Incorporar canonical y Open Graph propios, textos traducidos, alternativas `es`/`en`/`x-default` recíprocas y microdatos coherentes con la misma persona, según la spec de descubrimiento.
- [x] 3.4 Actualizar el sitemap con las dos URLs canónicas y comprobar que robots.txt permite ambas y sigue anunciándolo.

## 4. Ampliar el empaquetado

- [x] 4.1 Incorporar `en/index.html` a `SITE_FILES`, conservando la lista de archivos explícitos y los recursos compartidos.
- [x] 4.2 Generalizar la validación a todos los HTML publicados y resolver cada referencia desde su documento; preservar comprobaciones de límites, esquemas, mayúsculas y `noopener`, con errores que identifiquen el origen.
- [x] 4.3 Ejecutar casos válidos y negativos del diseño en una copia temporal aislada: enlaces de directorio, rutas relativas de inglés, archivo ausente/no publicable, mayúsculas erróneas, escape de raíz y `_blank` inseguro en ambos HTML. Registrar resultados en el reporte del paso 7, sin agregar dependencias.
- [x] 4.4 Incorporar individualmente las dos copias públicas a SITE_FILES y comprobar diez archivos exactos, sin originales de cv/.

## 5. Verificación local en el navegador (OBLIGATORIO, LO EJECUTA EL AGENTE)

- [x] 5.1 Confirmar herramienta de navegador y levantar `python -m http.server 8000 --bind 127.0.0.1`; ejecutar todos los escenarios de ambas specs en `/` y `/en/`, incluidos acceso directo, historial, recarga y anclas.
- [x] 5.2 Verificar todos los filtros con conteos 12/2/3/2/3/2, categoría traducida, anuncios, `aria-pressed` y `aria-current`; comprobar singular en una copia temporal y restablecer contenido real.
- [x] 5.3 Revisar 1920, 1440, 1024, 768, 390, 360 y 320 px y zoom del 200% en ambos idiomas; medir controles, altura del encabezado y cascada final, sin solapamientos, cortes ni desplazamiento horizontal.
- [x] 5.4 Contrastar traducción con el inventario de 1.3, sin cambiar el nivel de inglés ni equivalencias de títulos; comprobar metadatos, CV, enlaces y consola. Detener el servidor y guardar `reports/AAAA-MM-DD-paso-5-verificacion-local.md` con la plantilla obligatoria y resultados por escenario.
- [x] 5.5 Verificar nuevamente la fecha final de Concrete-Quality en ambos idiomas, con y sin JS, sin etiquetas actuales y sin alterar las otras cinco experiencias; registrar el resultado en `reports/2026-12-04-fecha-concrete-quality.md`.
- [x] 5.6 Comprobar descargas, nombres y contenido PDF por idioma, enlaces ampliados conservados, sin JS, teclado y reflujo de acciones a 1920/1440/1024/768/390/360/320/720 px; guardar `reports/2026-12-04-cv-por-idioma.md`.

## 6. Accesibilidad y mejora progresiva (OBLIGATORIO, LO EJECUTA EL AGENTE)

- [x] 6.1 Abrir las dos rutas sin JS: contenido completo y selector funcional, filtros ocultos y doce tarjetas visibles. Revisar selección de idioma sin scripts y ausencia de redirección automática.
- [ ] 6.2 Recorrer con teclado: salto inicial, foco, enlaces con Enter, filtros con Enter/Espacio y desplegables. Revisar lector de pantalla, pronunciación por `lang`, nombres accesibles, ayudas de enlaces externos y región de estado en ambos idiomas.
- [x] 6.3 Comprobar contraste AA de nuevos controles, movimiento reducido e impresión de ambos idiomas después de filtrar; verificar que se impriman todos los certificados y se oculten los controles.
- [ ] 6.4 Guardar `reports/AAAA-MM-DD-paso-6-accesibilidad.md` con la plantilla obligatoria; dejar explícito cualquier escenario que la herramienta disponible no permita comprobar y no marcarlo como aprobado.

## 7. Verificación de publicación y del harness (OBLIGATORIO, LO EJECUTA EL AGENTE)

- [x] 7.1 Ejecutar `node scripts/package-site.mjs`, confirmar los ocho archivos exactos de `SITE_FILES` y ausencia de documentación, specs, configuración y archivos de agentes; registrar también los casos de regresión de 4.3.
- [x] 7.2 Servir `_site/` con `python -m http.server 8000 --bind 127.0.0.1 --directory _site`; revisar en navegador `/`, `/en/`, recursos, selector, CV, sitemap y robots, sin 404 ni errores; detener el servidor.
- [x] 7.3 Ejecutar `node ai-specs/scripts/sync-agent-files.mjs --check`, `openspec validate agregar-idioma-ingles` y `git diff --check`; revisar diff por datos sensibles, fuentes externas y alteraciones del PDF.
- [ ] 7.4 Registrar en `reports/AAAA-MM-DD-paso-7-publicacion.md` con la plantilla obligatoria. Si existe pedido explícito de publicación, exigir que `gh api 'repos/{owner}/{repo}/pages' --jq .build_type` devuelva `workflow` antes de push/merge y verificar ambas rutas tras el despliegue. Sin ese pedido, consignar «publicación remota fuera de alcance», sin realizarla.
- [x] 7.5 Repetir empaquetado, validación de OpenSpec, diff y control del harness tras actualizar la fecha; publicar la corrección cuando el entorno permita completar las comprobaciones y la operación autorizada de GitHub.
- [x] 7.6 Verificar el paquete de diez archivos, texto/metadatos/representación visual de los PDF públicos y ausencia de originales sensibles en el índice; ejecutar los controles locales antes de publicar.

## 8. Actualización de la documentación (OBLIGATORIO)

- [x] 8.1 Aplicar la skill `update-docs` y actualizar `README.md`, `docs/content-model.md`, `docs/development_guide.md` y `docs/seo.md`: URLs, política de traducción, CV español, lista pública, verificación de dos HTML y mantenimiento de paridad por sección.
- [x] 8.2 Comprobar coherencia con las reglas adaptadas en 1.2, sin cambiar fuentes profesionales ni fechas de verificación de diplomas por haberlos traducido; repetir sincronización si se modifica la fuente canónica y cerrar con `--check`, `openspec validate agregar-idioma-ingles` y `git diff --check`.
- [x] 8.3 Registrar la fecha final aportada por el titular en `docs/content-model.md` y `README.md`, aclarando que el PDF conserva su revisión anterior.
- [x] 8.4 Documentar las descargas por idioma, el CV ampliado conservado y la exclusión de originales; actualizar los conteos de archivos públicos y las rutas en README y docs.

Todos los reportes de pasos usan `docs/openspec-tasks-mandatory-steps.md` §3. Las tareas de verificación se marcan solo con evidencia de ejecución y resultado PASA. Esta planificación no implica que los escenarios del sitio bilingüe ya estén ejecutados.

Estado del 04/12/2026: verificación funcional completada. Las tareas 6.2 y 6.4 permanecen abiertas por la lectura audible con un lector real. La 7.4 completa su control remoto después del despliegue; el reporte ya documenta el paquete y la configuración workflow. No se archiva el cambio.
