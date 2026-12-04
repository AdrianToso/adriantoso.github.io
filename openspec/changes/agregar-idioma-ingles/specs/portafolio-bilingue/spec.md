## ADDED Requirements

### Requirement: Contenido completo por idioma
El sitio SHALL ofrecer español en `/` e inglés en `/en/` como documentos estáticos completos, con los mismos hechos profesionales, secciones, experiencias, proyectos y certificados.

#### Scenario: Acceso directo sin JavaScript
- **WHEN** una persona abre `/` o `/en/` con JavaScript deshabilitado
- **THEN** puede leer presentación, seis experiencias, dos proyectos, seis grupos tecnológicos, formación, doce certificados, CV y contacto en el idioma de esa URL; los filtros permanecen ocultos y todos los certificados están visibles.

#### Scenario: Paridad editorial y textos accesibles
- **WHEN** se comparan ambas páginas, incluidos sus nombres accesibles y el contenido de los desplegables
- **THEN** fechas, tecnologías, empresas, contribuciones, destinos de enlaces y nivel de inglés coinciden; encabezados, descripciones, acciones, fechas visibles y ayudas están traducidos; los nombres oficiales conservados en otro idioma tienen marcado `lang` cuando corresponde y no se inventan equivalencias académicas.

#### Scenario: Documento descargable identificado
- **WHEN** una persona consulta las acciones del CV en `/en/`
- **THEN** distingue el CV inglés de dos páginas del CV ampliado español de tres páginas; los enlaces existentes de descarga y apertura del ampliado conservan `downloads/Adrian-Toso-CV.pdf`, sin cambiar su contenido.

#### Scenario: Descarga correspondiente al idioma
- **WHEN** una persona activa la nueva descarga del CV desde la portada o la sección del CV, con JavaScript habilitado o deshabilitado
- **THEN** obtiene `Adrian-Toso-CV-ES.pdf` desde español y `Adrian-Toso-CV-EN.pdf` desde inglés, ambos de dos páginas, con nombre accesible y atributo download; el CV ampliado continúa disponible como opción distinta.

#### Scenario: Copias públicas sin datos sensibles
- **WHEN** una persona abre, selecciona o busca texto en las nuevas descargas
- **THEN** puede consultar el contenido profesional en el idioma elegido sin encontrar teléfono, DNI, domicilio, fecha de nacimiento ni datos de referencias; los originales de `cv/` no forman parte del paquete publicado ni del commit.

#### Scenario: Concrete-Quality finalizado en septiembre de 2026
- **WHEN** una persona consulta Concrete-Quality en la sección de experiencia de cualquiera de las dos versiones, con JavaScript habilitado o deshabilitado
- **THEN** ve `Dic. 2025 — Sep. 2026` en español y `Dec. 2025 — Sep. 2026` en inglés, sin etiqueta de puesto actual y con los mismos aportes y tecnologías ya documentados.

### Requirement: Elección explícita de idioma
El sitio SHALL ofrecer enlaces «Español» y «English» visibles y accesibles en ambas páginas, identificar el idioma actual y permitir cambiarlo sin scripts, almacenamiento ni redirección automática.

#### Scenario: Cambio de idioma y navegación del historial
- **WHEN** una persona activa English desde `/`, recarga, activa Español y usa Atrás
- **THEN** visita `/en/`, conserva inglés al recargar, vuelve a `/` y recupera `/en/` con Atrás; cada enlace abre el inicio de su versión y el idioma actual se identifica visualmente y con `aria-current="page"`.

#### Scenario: Selector con teclado y sin JavaScript
- **WHEN** una persona recorre el encabezado con Tab y activa un enlace de idioma con Enter, con JS habilitado o deshabilitado
- **THEN** el foco es visible, el nombre del idioma se pronuncia según su `lang`, la página de destino abre correctamente y el enlace para saltar al contenido sigue siendo el primer elemento enfocable.

#### Scenario: URL elegida respetada
- **WHEN** una persona abre `/` con el navegador configurado en inglés o `/en/` con el navegador configurado en español
- **THEN** se mantiene la versión indicada por la URL, sin cookies, almacenamiento de preferencias ni solicitudes a servicios de traducción.

### Requirement: Navegación y filtros localizados
El sitio SHALL conservar las anclas y categorías españolas como identificadores internos y presentar navegación y mensajes de filtro en el idioma del documento.

#### Scenario: Anclas y sección activa
- **WHEN** una persona abre `/#experiencia` o `/en/#experiencia`, navega por las seis secciones y se desplaza con JS habilitado
- **THEN** llega a las secciones correspondientes sin encabezados tapados y la navegación de secciones actualiza `aria-current="location"` sin alterar el indicador del selector de idioma.

#### Scenario: Conteos en los dos idiomas
- **WHEN** una persona activa cada filtro en cualquiera de las versiones
- **THEN** ve 12, 2, 3, 2, 3 y 2 tarjetas para todos, desarrollo, arquitectura, IA, calidad y agilidad, respectivamente; `aria-pressed` identifica el botón elegido y `role="status"` anuncia cantidad y categoría en el idioma de la página.

#### Scenario: Contacto al final de la página
- **WHEN** una persona llega al final del documento en cualquiera de los idiomas y la sección de contacto es visible
- **THEN** Contacto se identifica como sección activa aunque su encabezado no pueda alcanzar el umbral superior de navegación por falta de espacio restante para desplazarse.

#### Scenario: Singular y plural
- **WHEN** en una copia temporal de verificación un filtro contiene una tarjeta y luego se restablece el contenido real
- **THEN** el contador usa «1 certificado» o «1 certificate» y vuelve a «12 certificados» o «12 certificates» al seleccionar todos en el contenido real, sin alterar las tarjetas publicadas.

### Requirement: Lectura adaptable y accesible
El sitio SHALL conservar accesibilidad AA y lectura completa en los dos idiomas entre 320 y 1920 px, con zoom del 200%, movimiento reducido e impresión.

#### Scenario: Encabezado y contenido adaptables
- **WHEN** se revisan ambos idiomas a 1920, 1440, 1024, 768, 390, 360 y 320 px y con zoom del 200%
- **THEN** selector, navegación, encabezados y tarjetas no se superponen, no recortan textos ni generan desplazamiento horizontal; los controles de idioma alcanzan 44 px de alto en mobile y tienen foco visible.

#### Scenario: Impresión y movimiento reducido
- **WHEN** se filtran certificados, se abre la vista previa de impresión en cualquiera de los idiomas y se prueba la página con movimiento reducido
- **THEN** la impresión contiene el idioma abierto y los doce certificados, oculta selector y controles, y la página respeta la preferencia de movimiento reducido.

### Requirement: Publicación íntegra de las dos rutas
El paquete SHALL contener ambos documentos y los recursos compartidos mediante lista explícita, y SHALL validar referencias y seguridad de enlaces en cada HTML según su ubicación.

#### Scenario: Navegación del paquete final
- **WHEN** se sirve `_site/` y se abren `/`, `/en/`, sus enlaces de idioma y el PDF
- **THEN** ambas páginas cargan CSS, JS y favicon compartidos, las descargas responden sin 404 y no aparecen errores de consola ni solicitudes de recursos externos al cargar.

#### Scenario: Referencias inválidas en el HTML inglés
- **WHEN** se ejecuta el empaquetador sobre una copia temporal que contiene un recurso inexistente, mayúsculas incorrectas, una ruta que sale de la raíz o un enlace `_blank` sin `noopener` en `en/index.html`
- **THEN** el empaquetado falla e identifica el documento problemático; las referencias legítimas `../styles.css`, `../` y `./` sí se aceptan.

#### Scenario: Lista pública cerrada
- **WHEN** se inspecciona el paquete generado con el contenido real
- **THEN** contiene exactamente los diez archivos enumerados en `SITE_FILES`, incluidos `en/index.html` y las dos copias públicas del CV, y ninguna documentación, spec, configuración, archivo de agentes ni original de `cv/`.
