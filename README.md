# Portafolio de Adrián Toso

Sitio estático bilingüe: español en `https://adriantoso.github.io/` e inglés en `https://adriantoso.github.io/en/`. Construido con HTML y CSS, y mejoras progresivas con JavaScript. No requiere instalar paquetes, compilar ni configurar un backend.

## Vista previa

Servir la carpeta con `python -m http.server 8000 --bind 127.0.0.1` y visitar `http://127.0.0.1:8000/` y `http://127.0.0.1:8000/en/`. Para revisar exactamente el paquete publicado, ejecutar `node scripts/package-site.mjs` y servir `_site/` con la opción `--directory _site`.

## Publicación en GitHub Pages

El sitio se publica con GitHub Actions (`.github/workflows/pages.yml`). Cada push a `main` ejecuta `node scripts/package-site.mjs`, que copia a `_site/` los diez archivos listados en `SITE_FILES` y valida ambos HTML. Resuelve cada referencia local (`href`, `src`, `srcset`, `poster`) desde el documento que la contiene, comprueba que apunte a un archivo publicado y exige `rel="noopener"` en enlaces que abren otra pestaña. Después despliega esa carpeta. Así no se publican el harness de IA (`docs/`, `ai-specs/`, `openspec/`, `.claude/`, `.cursor/`) ni los archivos raíz de agentes (`CLAUDE.md`, `AGENTS.md`, `GEMINI.md`, `codex.md`).

Configuración única:

1. En GitHub, abrir **Settings → Pages**.
2. En **Build and deployment → Source**, elegir **GitHub Actions**.
3. Hacer push a `main` (o ejecutar el workflow **Publicar sitio** a mano) y comprobar que termine bien.
4. Abrir `https://adriantoso.github.io/` y `https://adriantoso.github.io/en/`.

En los pull requests, el workflow solo arma y valida el sitio, sin publicarlo. Si el sitio necesita un archivo nuevo, agregarlo a `SITE_FILES` en `scripts/package-site.mjs`.

Guía oficial: https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages

## Contenido y mantenimiento

- `index.html` y `en/index.html`: presentación, experiencia, proyectos, tecnologías, formación, certificados, CV y contacto en español e inglés.
- `styles.css`: diseño adaptable, estilos de impresión y preferencia de movimiento reducido.
- `favicon.svg`: identidad del sitio.
- `robots.txt` y `sitemap.xml`: rastreo y dos URLs canónicas para buscadores.
- `script.js`: filtros de certificados con contador localizado e indicador de sección activa, incluido Contacto al final de la página.
- `downloads/Adrian-Toso-CV.pdf`: CV profesional ampliado de tres páginas en español, conservado sin cambios.
- `downloads/Adrian-Toso-CV-ES.pdf` y `downloads/Adrian-Toso-CV-EN.pdf`: CV de dos páginas en español e inglés. Cada página ofrece el archivo de su idioma en la portada y en la sección de CV, además del ampliado.
- `scripts/package-site.mjs` y `.github/workflows/pages.yml`: armado y publicación del sitio.
- `.nojekyll`: solo aplica a la publicación desde rama. Se conserva por si se vuelve a ese modo.

El contenido profesional se amplió el 16 de septiembre de 2026 a partir de `AdrianToso_CV_Resume.pdf` y del CV ampliado enlazado desde ese documento, contrastado con `Adrian_Toso_Cv_Detallado.pdf`. Se revisaron conversaciones disponibles y la implementación de CQAgent en la rama local `feature/chat-ai`, junto con la declaración del titular sobre su participación. Los documentos originales y las conversaciones no se distribuyen. No se añadieron métricas o atribuciones no documentadas. El 04/12/2026 el titular actualizó la fecha final de Concrete-Quality a septiembre de 2026: ambas versiones del sitio muestran diciembre de 2025 a septiembre de 2026, sin etiqueta de puesto actual.

Los proyectos se complementaron con sus repositorios públicos consultados el 16 de septiembre de 2026:

- ProductCatalog: https://github.com/AdrianToso/ProductCatalog
- TicketManager: https://github.com/AdrianToso/ADR_T.TicketManager

Las ilustraciones son esquemas de las tecnologías, no capturas ni demos operativas. Los enlaces de los proyectos llevan a su código fuente.

El único correo publicado es el contacto profesional del titular. Los PDF originales no se distribuyen: contienen datos personales y contactos de referencias. Se ofrecen copias públicas sin DNI, domicilio, fecha de nacimiento, teléfono ni datos de referencias. Los dos CV aportados en `cv/` el 04/12/2026 se conservan localmente y esa carpeta queda excluida de Git y del paquete público. Sus copias revisadas conservan el contenido profesional y enlazan al PDF ampliado del sitio, por elección del titular. No sustituirlas por originales sin revisar su contenido.

## Accesibilidad y privacidad

HTML semántico, navegación por teclado, enlace para saltar al contenido, foco visible, enlaces externos identificados y secciones enlazables. El contenido funciona sin JavaScript. No se usan cookies, analítica, formularios ni fuentes remotas. El correo abre la aplicación de email del visitante; no envía mensajes automáticamente.

El selector Español/English usa enlaces nativos, funciona sin JavaScript y abre el inicio de la versión elegida. La URL determina el idioma, sin redirecciones automáticas ni preferencias guardadas. Los dos HTML comparten estilos, script, favicon y CV ampliado; cada idioma enlaza también a su CV de dos páginas; las anclas y categorías mantienen sus identificadores en español.

La traducción del 04/12/2026 parte del contenido español de `e0f982e`, con las fuentes profesionales ya registradas. No constituye una nueva verificación de los diplomas. Cada cambio de contenido debe actualizar ambos HTML y comparar hechos, fechas, destinos de enlaces, nombres accesibles y metadatos. Los nombres oficiales de títulos y certificados se conservan, con `lang="es"` y explicación inglesa cuando corresponde; el nivel declarado sigue siendo B1.


## Certificados y enlaces

Se incluyen 12 certificados distintos de la carpeta pública enlazada desde el CV ampliado. Se revisaron el titular, título y fecha en los comprobantes. El diploma de metodología aparecía duplicado y se muestra una sola vez.

Verificados en navegador el 17 de septiembre de 2026: seis enlaces originales de Udemy muestran el certificado sin iniciar sesión y se usan como destino principal. Los cinco certificados NEORIS abren sus PDF públicos en Drive. El 18 de septiembre de 2026 se incorporaron los dos enlaces aportados por el titular para Scrum: registro oficial de SCRUMstudy y diploma PDF original, ambos verificados sin iniciar sesión. El registro confirma la credencial 1039383, emisión 04/07/2024 y ausencia de vencimiento. La carpeta completa conserva las copias de respaldo. El enlace incompleto de GitHub Copilot del CV ampliado se reconstruyó con el código del diploma y se verificó en Udemy. Un 403 de un comprobador automático no demuestra que el enlace falle para un visitante. No confundir la fecha de emisión con el año de la edición del curso (por ejemplo, OWASP Top 10 2021).

Las tarjetas separan información y acciones: Ver en Udemy, Ver diploma PDF y, para Scrum, Verificar credencial. Los filtros miden al menos 44 px de alto y los enlaces de las tarjetas al menos 52 px en los anchos comprobados. El CSS lleva una versión en la URL para evitar que se conserve el diseño anterior en caché.

Los filtros solo se muestran cuando JavaScript se inicializa. Sin JavaScript se ven todos los certificados; los enlaces, la descarga del CV y los detalles de proyectos siguen funcionando. La preferencia de movimiento reducido se respeta.

## Posicionamiento en buscadores

Título y descripción describen en cada idioma el perfil .NET, Angular y la integración de IA ya visible en el sitio. La identidad está marcada con microdatos `ProfilePage` y `Person`, disponibles sin JavaScript y con el mismo identificador de persona. Cada página tiene `canonical` y `og:url` propios; ambas declaran alternativas recíprocas `hreflang` para español, inglés y `x-default` (portada española).

El sitemap contiene las dos versiones, `/` y `/en/`: las anclas de las secciones no son páginas independientes. No se usan palabras clave ocultas, métricas inventadas, analítica ni scripts externos. Para los pasos posteriores a la publicación, ver [guía de posicionamiento](docs/seo.md). Estas mejoras ayudan al rastreo y la comprensión del contenido; no garantizan indexación ni una posición determinada.

## Desarrollo con IA (Specboot + OpenSpec)

El repo incluye una adaptación del harness [Specboot](https://lidr.co/ia-devs) de LIDR.co, con el flujo de desarrollo guiado por specs de [OpenSpec](https://github.com/Fission-AI/OpenSpec). Claude Code, Cursor, Codex y Gemini comparten las mismas reglas, agentes y skills.

- **Reglas**: `docs/base-standards.md` es la fuente única. `CLAUDE.md`, `AGENTS.md`, `GEMINI.md` y `codex.md` son copias generadas.
- **Contexto del proyecto**: `docs/frontend-standards.md`, `docs/content-model.md`, `docs/documentation-standards.md`, `docs/development_guide.md` y `docs/openspec-tasks-mandatory-steps.md`.
- **Agentes y skills**: `ai-specs/` es la fuente canónica. Las copias para `.claude/` y `.cursor/` se generan con `node ai-specs/scripts/sync-agent-files.mjs`, y `--check` las verifica (el workflow **Verificar harness** lo hace en CI).
- **OpenSpec**: `openspec/config.yaml` define el contexto y las reglas por artefacto. Flujo: worktree opcional (`using-git-worktrees`) → `/enrich-us` → `/opsx:propose` → `/opsx:apply` → `/adversarial-review` → `/opsx:archive` → `/commit`. En Cursor, los comandos se escriben `/opsx-propose`, `/opsx-apply`, etc. Tabla completa en `docs/development_guide.md` §5.
- **Automatización de navegador**: los pasos de verificación usan Playwright MCP u otra herramienta equivalente (instalación en `docs/development_guide.md` §1).
- **Antes de hacer push o merge a `main`**: `gh api 'repos/{owner}/{repo}/pages' --jq .build_type` tiene que devolver `workflow`. Las comillas son necesarias en PowerShell. Si devuelve otra cosa o falla, no hacer push.

Detalle, diferencias con Specboot original y créditos: `ai-specs/specboot-instructions.md`.

## Experiencia ampliada

Las seis experiencias incluyen contexto, un aporte destacado y contribuciones concretas. El CV de tres páginas conserva su revisión anterior: la actualización de la fecha final de Concrete-Quality del 04/12/2026 se aplica a ambas páginas, no al PDF ampliado. Los nuevos CV de dos páginas también indican septiembre de 2026 como fecha final. NEORIS distingue el desarrollo de SIGMA de la aplicación de ejemplo para actualización tecnológica. Concrete-Quality incluye implementación y evolución del agente Python e integración de IA, sin afirmar su autoría original ni el despliegue productivo de todas sus capacidades. No se agregan métricas ni antigüedad Senior inferida de respuestas anteriores de IA.
