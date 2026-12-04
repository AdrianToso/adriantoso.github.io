## Why

El portafolio está disponible únicamente en español. Una persona que lo visita en inglés necesita poder consultar el mismo perfil, experiencia, proyectos y certificados, y elegir su idioma sin depender de JavaScript ni de servicios de traducción.

## What Changes

- Conservar la portada española en `/` y agregar la traducción completa en `/en/` mediante `en/index.html`.
- Incorporar enlaces visibles «Español» y «English», con idioma actual identificado, utilizables sin JavaScript y sin redirecciones automáticas.
- Traducir contenido editorial, navegación, fechas visibles, metadatos, nombres accesibles y mensajes de filtros. Conservar hechos, enlaces, identificadores y categorías.
- Mostrar Concrete-Quality como experiencia finalizada en septiembre de 2026 en ambos idiomas y retirar su etiqueta de puesto actual, según la actualización del titular del 04/12/2026.
- Agregar descargas de CV de dos páginas en el idioma de cada versión, a partir de los PDF aportados en `cv/`, conservando el CV ampliado español y sus enlaces. Preparar copias públicas sin datos personales sensibles ni referencias; los originales quedan locales.
- Compartir `styles.css` y `script.js`; adaptar el encabezado a ambos idiomas y localizar el contador de certificados.
- Definir canonical por idioma y alternativas recíprocas `hreflang`; ampliar el sitemap a las dos páginas.
- Agregar `en/index.html` a `SITE_FILES` y validar todos los HTML publicados, resolviendo referencias desde el directorio de cada documento.
- Documentar el mantenimiento de ambas versiones y actualizar las reglas que hoy presuponen un solo idioma y un único HTML.

## Capabilities

### New Capabilities

- `portafolio-bilingue`: contenido equivalente, selección de idioma, accesibilidad, filtros y publicación de las dos versiones.

### Modified Capabilities

- `descubrimiento-profesional`: metadatos por idioma y rastreo de dos URLs canónicas. Su fuente actual está en `openspec/changes/mejorar-seo-certificados/specs/descubrimiento-profesional/spec.md`; todavía no existe una spec consolidada en `openspec/specs/`. El diseño explicita el orden de consolidación para evitar sobrescribir este cambio con la versión anterior.

## Impact

Archivos públicos: `index.html`, nuevo `en/index.html`, `styles.css`, `script.js` y `sitemap.xml`. Herramienta: `scripts/package-site.mjs`. Documentación: `README.md`, `docs/base-standards.md`, `docs/frontend-standards.md`, `docs/content-model.md`, `docs/development_guide.md`, `docs/seo.md` y contexto de `openspec/config.yaml`; las copias de agentes se regeneran desde la fuente canónica. No se requieren dependencias, backend ni compilación.

## Fuentes y alcance editorial

Fuente de la traducción: contenido de `index.html` en el commit `e0f982e`, con procedencia profesional registrada en `docs/content-model.md` §8. Se conservan seis experiencias, dos proyectos, seis grupos tecnológicos y doce certificados. No se infieren equivalencias de títulos académicos, mayores responsabilidades ni un nivel de inglés distinto del declarado.

Actualización aportada directamente por el titular el 04/12/2026: Concrete-Quality terminó en septiembre de 2026. El sitio mostrará `Dic. 2025 — Sep. 2026` y `Dec. 2025 — Sep. 2026`, sin `ACTUAL` ni `CURRENT`. Esta actualización de las páginas no modifica el PDF del CV, cuya revisión queda fuera del alcance actual.

CV ampliado: se conserva `downloads/Adrian-Toso-CV.pdf`, de tres páginas en español. Nuevas descargas: `downloads/Adrian-Toso-CV-ES.pdf` y `downloads/Adrian-Toso-CV-EN.pdf`, de dos páginas, derivados de `cv/AdrianToso_Resume_esp.pdf` y `cv/AdrianToso_Resume_eng.pdf`, aportados por el titular. Los originales incluyen datos que las reglas excluyen de la publicación; las copias públicas eliminan esos campos y conservan contenido profesional e idioma. Ambos archivos nuevos se agregan individualmente a `SITE_FILES`; `cv/` se excluye de Git.

## Fuera de alcance

Traducir o reemplazar el CV ampliado y los diplomas; publicar los CV originales con datos sensibles; agregar idiomas adicionales, CMS, librerías i18n, traducción automática, cookies o almacenamiento de preferencias; cambiar las anclas existentes; rediseñar el sitio completo; publicar, abrir PR o modificar GitHub sin autorización del titular.
