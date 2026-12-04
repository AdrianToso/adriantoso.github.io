## Why

El portafolio está disponible únicamente en español. Una persona que lo visita en inglés necesita poder consultar el mismo perfil, experiencia, proyectos y certificados, y elegir su idioma sin depender de JavaScript ni de servicios de traducción.

## What Changes

- Conservar la portada española en `/` y agregar la traducción completa en `/en/` mediante `en/index.html`.
- Incorporar enlaces visibles «Español» y «English», con idioma actual identificado, utilizables sin JavaScript y sin redirecciones automáticas.
- Traducir contenido editorial, navegación, fechas visibles, metadatos, nombres accesibles y mensajes de filtros. Conservar hechos, enlaces, identificadores y categorías.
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

Supuesto para esta primera etapa: el CV y los comprobantes enlazados mantienen sus archivos originales; la página inglesa identifica expresamente el CV como documento en español. Un PDF inglés puede incorporarse en una ampliación posterior con revisión de contenido y privacidad.

## Fuera de alcance

Traducir o reemplazar el PDF del CV y los diplomas; agregar idiomas adicionales, CMS, librerías i18n, traducción automática, cookies o almacenamiento de preferencias; cambiar las anclas existentes; rediseñar el sitio completo; publicar, abrir PR o modificar GitHub sin pedido explícito.
