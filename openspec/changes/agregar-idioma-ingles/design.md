## Contexto

Revisión del código y documentación local realizada el 04/12/2026 sobre `e0f982e`. No se verificó en esta etapa el despliegue remoto ni se ejecutaron escenarios de navegador: son tareas de implementación.

- `index.html` contiene toda la página, `lang="es"`, metadatos en español y microdatos ProfilePage/Person.
- `script.js` comparte el comportamiento de navegación y filtros, pero construye «certificado/certificados» directamente en español.
- `scripts/package-site.mjs` publica siete archivos y analiza únicamente el HTML raíz. Su resolución de URLs supone que todo documento está en la raíz; no admite correctamente `../styles.css` desde un HTML anidado.
- `sitemap.xml` tiene una sola URL. `robots.txt` ya anuncia ese sitemap.
- `styles.css` repite reglas de navegación en dos grupos de media queries. En mobile ganan las del segundo grupo; agregar otro `nav` para idiomas heredaría reglas de grilla y podría afectar el cálculo de sección activa.
- Las tarjetas de experiencia, proyectos y certificados repiten estructuras. Dos HTML aumentan esa duplicación: se acepta para este tamaño, con revisión de paridad en cada cambio de contenido.
- Las reglas presuponen idioma español y un documento único. El pedido autoriza planificar su ampliación; los cambios propuestos a esas reglas se incluyen explícitamente antes de implementar el sitio.

## Objetivos y límites

Ofrecer el portafolio completo en dos idiomas, con URL compartible por idioma, elección accesible y contenido disponible sin scripts. Preservar datos profesionales, identidad visual, privacidad y publicación por lista explícita. El alcance editorial y las exclusiones están en `proposal.md`.

## Decisiones

### 1. Dos documentos estáticos y recursos compartidos

| Versión | Archivo | URL pública | Idioma HTML |
|---|---|---|---|
| Español rioplatense | `index.html` | `https://adriantoso.github.io/` | `es` |
| Inglés | `en/index.html` | `https://adriantoso.github.io/en/` | `en` |

Mantener CSS, JS y favicon únicos. Conservar el PDF ampliado español y agregar un CV de dos páginas por idioma, compartidos como recursos de `downloads/`. Desde `/en/`, usar rutas relativas con `../` a los recursos y documentos; desde la raíz, mantener las existentes. No crear `<base>` ni una copia `/es/`.

Se descarta traducir el DOM al cargar porque haría depender la versión inglesa de JS. Un generador de páginas evitaría repetir marcado, pero añadiría compilación; no se justifica para dos versiones de una página. La contrapartida de los HTML manuales es actualizar ambos en el mismo cambio y comparar inventarios de contenido.

### 2. Selector de idioma como enlaces

Agregar un grupo `.language-switcher` con etiqueta accesible traducida en el encabezado, separado del `nav` de secciones. Mostrar «Español» (`lang="es"`) y «English» (`lang="en"`), con `hreflang` en sus enlaces y `aria-current="page"` en el idioma actual. Distinguir el actual con texto o forma además de color. No usar banderas.

Enlaces base: desde español, `./` y `en/`; desde inglés, `../` y `./`. Cambiar de idioma abre el inicio de la versión elegida. Conservar la sección al cambiar de idioma queda fuera de esta etapa: los enlaces directos con fragmento funcionan en ambas rutas, sin añadir sincronización de hash ni listeners. La URL determina el idioma al recargar o usar Atrás/Adelante; no detectar idioma del navegador ni guardar preferencias.

Mantener `#inicio`, `#contenido`, las seis anclas de navegación y los valores `data-filter`/`data-category` en español en ambos documentos. Solo traducir las etiquetas. Esto permite compartir el JS actual y preservar los enlaces existentes.

### 3. Traducción editorial completa y verificable

Traducir encabezados, párrafos, contribuciones, etiquetas, diagramas, proyectos desplegables, tecnología descriptiva, formación, contacto, pie, atributos accesibles, texto `sr-only`, fechas visibles y metadatos. Español conserva el voseo; inglés usa una redacción profesional consistente. Mantener `datetime` ISO.

Los datos parten del HTML revisado y las fuentes de `docs/content-model.md` §8. No convertir el título académico en un grado extranjero supuesto ni aumentar nivel de inglés o responsabilidad. Los nombres oficiales de empresas, productos, proyectos, títulos académicos y certificados se conservan; cuando estén en español dentro de la página inglesa, indicar `lang="es"` y acompañar de explicación inglesa fiel cuando sea necesaria. La explicación no se presenta como nombre oficial del diploma.

Conservar destinos de enlaces profesionales y comprobantes, cantidades y orden editorial: seis experiencias, dos proyectos, seis grupos tecnológicos, doce certificados (2 desarrollo, 3 arquitectura, 2 IA, 3 calidad, 2 agilidad). El CV ampliado sigue siendo el PDF español de tres páginas; sus acciones inglesas indican «Spanish» y lo distinguen del CV inglés de dos páginas. Los certificados externos conservan el idioma del documento original.

Las nuevas descargas por idioma se añaden en la portada y en la sección de CV, con enlaces HTML y atributo `download`: español a `downloads/Adrian-Toso-CV-ES.pdf`, inglés a `../downloads/Adrian-Toso-CV-EN.pdf`. Se conservan las tres referencias existentes al ampliado y se identifican como «CV ampliado» / «Extended CV (Spanish)». Las filas de acciones permiten reflujo; no requieren JavaScript ni nuevos estilos si las reglas existentes alcanzan. Validar a 320 px y en escritorio.

Los originales aportados contienen teléfono, documento de identidad, domicilio, fecha de nacimiento y referencias personales. Se guardan sin cambios en `cv/`, excluido de Git. Las copias públicas eliminan realmente los bloques sensibles del PDF y sus metadatos no necesarios, con guardado completo y revisión de texto, enlaces y renderizado; no basta cubrirlos con rectángulos. Se conserva el contenido profesional y la foto. El enlace del sitio al ampliado no cambia; el titular confirmó que el destino interno de los nuevos PDF también debe ser el PDF ampliado existente del sitio.

### 4. Localización mínima del JavaScript

Definir un pequeño mapa interno de mensajes `es`/`en`, seleccionar por `document.documentElement.lang` y usar español como respaldo ante un idioma desconocido. Localizar singular/plural del contador; el nombre de categoría se obtiene del botón ya traducido, mediante `textContent`. Mantener IIFE, guardas, `hidden`, `aria-pressed`, región `role="status"` y navegación activa.

El HTML entrega el contador inicial traducido dentro de los controles ocultos. Sin JS todos los certificados están visibles, los filtros siguen ocultos y los enlaces de idioma siguen operativos. No cargar diccionarios por red ni insertar contenido traducido mediante `innerHTML`.

La navegación activa reconoce también el final del documento: cuando no queda desplazamiento y la última sección está visible, la marca como actual aunque su encabezado no llegue al umbral superior. La verificación del 04/12/2026 detectó este caso con Contacto a 900 px de alto. Se mantiene el cálculo existente para el resto del recorrido.

### 5. Descubrimiento de ambas versiones

Cada página tiene canonical y `og:url` propios; títulos, descripciones y `og:site_name` traducidos. En ambos `<head>`, listar las mismas alternativas absolutas: `hreflang="es"` a `/`, `hreflang="en"` a `/en/`, y `hreflang="x-default"` a `/`. Usar `og:locale="es_AR"` y `en_US` respectivamente, con el idioma alternativo en `og:locale:alternate`; `en_US` es una convención editorial de Open Graph, no una afirmación de nacionalidad ni una restricción geográfica del `hreflang="en"`.

Mantener ProfilePage/Person sobre contenido visible y el identificador compartido de la misma persona `https://adriantoso.github.io/#adrian-toso`; `Person.url` conserva la portada principal y `sameAs` el perfil GitHub. Puesto y descripción toman los textos visibles del idioma correspondiente.

El sitemap enumera exactamente `/` y `/en/`, sin fragmentos ni `lastmod` artificial. Las alternativas se declaran en HTML, sin duplicar su mantenimiento en XML. `robots.txt` no requiere cambios si sigue permitiendo ambas rutas.

Referencias oficiales consultadas el 04/12/2026: [versiones localizadas](https://developers.google.com/search/docs/specialty/international/localized-versions) y [sitios multilingües](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites). Respaldan URLs diferenciadas, alternativas recíprocas y selección explícita sin redirecciones automáticas.

### 6. Empaquetado y validación desde cada documento

Agregar `en/index.html` y las dos copias públicas de CV a `SITE_FILES`: diez archivos públicos. Recorrer los HTML de esa lista; compartir extracción de atributos y validación de enlaces, sin copiar el validador para inglés. Nunca incorporar los originales de `cv/`.

Resolver referencias relativas desde el directorio del HTML de origen y las que empiezan con `/` desde la raíz pública. Separar query/fragmento, decodificar y normalizar; una ruta con `/` final se resuelve a su `index.html`. Rechazar salida de la raíz, esquemas no permitidos, barras invertidas y archivos fuera de la lista; conservar comprobación de mayúsculas exactas y `noopener`. Incluir el archivo origen en los errores. Fragmentos puros se verifican en los escenarios de navegación.

Regresiones necesarias del empaquetador: aceptar `en/` desde la raíz y `../styles.css`, `../` y `./` desde inglés; rechazar `../../privado.txt`, un recurso no publicable, mayúsculas erróneas y `_blank` sin `noopener` en cualquiera de los HTML. Usar una copia temporal aislada para casos inválidos; no agregar dependencias ni contaminar los archivos reales. Servir también `_site/` y recorrer ambas rutas desde ese paquete.

### 7. Encabezado, accesibilidad y cascada

Ubicar selector junto a la marca y permitir reflujo; mantenerlo separado de los seis enlaces de sección. Usar clases específicas `.language-switcher`, tokens existentes, foco visible y altura táctil mínima de 44 px en mobile. Los enlaces se activan con Enter; los botones de filtro con Enter y Espacio.

La implementación deberá editar las reglas ganadoras y documentar las medidas finales:

| Ancho | Cascada relevante actual |
|---|---|
| 1920 | Base y `min-width:1500px` |
| 1440 | Base |
| 1024 | `max-width:1100px`; segundo bloque gana para `nav` |
| 768 | 1100 y 850; segundo bloque gana donde repite propiedades |
| 390 | 1100, 850 y 620; el 620 del segundo bloque define grilla y `scroll-padding-top:184px` |
| 360 y 320 | También 360 del primero; el 620 posterior vuelve a prevalecer para navegación y encabezado |

Integrar ajustes responsive en las media queries existentes, sin añadir breakpoints. Acotar selectores genéricos si fuera necesario y medir altura real del encabezado para que las anclas y el foco no queden tapados. Probar 200% de zoom, expansión de textos ingleses y encabezados con `<br>`; ajustar saltos editoriales por idioma sin recortar contenido. No agregar animaciones; conservar movimiento reducido. En impresión se oculta el selector con el encabezado y se imprime únicamente el idioma abierto, mostrando todos los certificados incluso tras filtrar.

## Riesgos y mitigaciones

- Traducciones divergentes → revisar ambos HTML en cada modificación; comparar hechos, fechas, categorías y enlaces, además del idioma de cada texto.
- Desbordamiento del encabezado → medir ambos idiomas en todos los anchos, especialmente 320 px y zoom 200%; revisar la cascada final.
- Validación incompleta del HTML anidado → validar todos los HTML, probar errores desde `/en/` y navegar el paquete final.
- CV o títulos oficiales en español → identificarlos explícitamente, sin prometer documentos traducidos ni equivalencias académicas.
- Specs anteriores sin consolidar → aplicar primero la base de `mejorar-seo-certificados` a `openspec/specs/` con el flujo de sincronización del proyecto, antes del delta `descubrimiento-profesional` de este cambio. No archivar automáticamente los cambios anteriores. La validación sintáctica del delta por sí sola no resuelve esta dependencia.

## Secuencia y cambios de documentación

1. Preparar rama y base. Se creó `feature/agregar-idioma-ingles` desde `main` y se incorporaron por avance rápido los dos commits de `feature/mejorar-seo-certificados`, conservando `e0f982e` como base revisada.
2. Al comenzar la implementación, sincronizar la spec previa y ajustar las reglas: `docs/base-standards.md` §0 y §2 reconocerán dos HTML y español rioplatense/inglés; §2 preservará documentación española e identificadores actuales. `docs/frontend-standards.md` §1–3 y §5 y `openspec/config.yaml` dejarán de exigir un solo HTML y textos exclusivamente españoles. Regenerar copias al cambiar la fuente canónica.
3. Crear traducción, selector y localización, con los escenarios ya definidos. Actualizar SEO y empaquetador.
4. Ejecutar verificación de navegador, accesibilidad y paquete, en ese orden; guardar reportes. Al final, aplicar `update-docs` al README, modelo de contenido, guía de desarrollo y SEO, y comprobar coherencia de las reglas actualizadas al inicio.
5. Publicar solo con una instrucción posterior explícita y comprobación `build_type=workflow`. Revisar `/` y `/en/` tras el despliegue autorizado. Si hubiera que revertir, restaurar conjuntamente HTML, sitemap y lista pública; la URL española y su contenido original se conservan.

## Supuestos abiertos

Se usa inglés profesional general con ortografía estadounidense. El titular aportó CV en ambos idiomas, incorporados como copias públicas revisadas. Conservar la sección al cambiar idioma sigue fuera de alcance.
