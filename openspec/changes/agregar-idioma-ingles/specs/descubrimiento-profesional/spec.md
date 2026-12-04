## MODIFIED Requirements

### Requirement: Identidad profesional rastreable
El sitio SHALL presentar en cada idioma título, descripción y datos estructurados coherentes con el perfil visible de Adrián Toso, sin datos privados ni conocimientos añadidos, y SHALL identificar ambas versiones mediante URLs canónicas propias y alternativas recíprocas.

#### Scenario: Metadatos y perfil
- **WHEN** un visitante abre `/` o `/en/` y se inspecciona su HTML
- **THEN** el título identifica a Adrián Toso y su especialidad .NET y Angular en el idioma correspondiente, canonical y Open Graph apuntan a la URL HTTPS de esa versión, y ProfilePage tiene como mainEntity una Person con el mismo identificador estable, nombre, puesto, descripción y GitHub coincidentes con el contenido visible.

#### Scenario: Alternativas recíprocas
- **WHEN** se inspecciona el encabezado HTML de ambas versiones
- **THEN** cada una declara `lang` correcto y el mismo conjunto absoluto de enlaces alternativos: `es` a `https://adriantoso.github.io/`, `en` a `https://adriantoso.github.io/en/` y `x-default` a la raíz; ninguna declara a la otra como su canonical.

#### Scenario: Rastreo de las páginas canónicas
- **WHEN** se abren robots.txt y sitemap.xml del paquete publicable
- **THEN** robots permite rastrear ambas versiones y anuncia el sitemap, y el XML contiene exactamente `https://adriantoso.github.io/` y `https://adriantoso.github.io/en/`, sin fragmentos, rutas locales ni documentación privada.

#### Scenario: Contenido independiente de JavaScript
- **WHEN** se consulta el HTML de cada idioma sin ejecutar scripts
- **THEN** identidad, experiencias, doce certificados, enlaces y metadatos de idioma siguen presentes, y los microdatos no necesitan ejecución de JavaScript.
