# Posicionamiento del portafolio

## Implementado

- Títulos localizados: Adrián Toso | Desarrollador Fullstack .NET y Angular; Adrián Toso | Fullstack .NET and Angular Developer.
- Descripción y Open Graph coherentes con experiencia, modernización e integración de IA.
- Español en `/` (`lang="es"`) e inglés en `/en/` (`lang="en"`), cada uno con canonical y `og:url` HTTPS propios. Open Graph usa `es_AR` y `en_US`, con locale alternativo.
- Alternativas recíprocas en ambos HTML: `hreflang="es"` a la raíz, `en` a `/en/` y `x-default` a la raíz. El selector permite elegir sin redirecciones automáticas.
- Microdatos ProfilePage/Person en el HTML, con nombre, puesto, descripción, URL y perfil GitHub. No requieren scripts.
- robots.txt abierto al rastreo y sitemap.xml con las dos URLs canónicas, ambos incluidos en SITE_FILES. Las alternativas de idioma se mantienen en HTML, sin duplicarlas en XML.
- Contenido semántico y accesible sin JavaScript; sin dependencias ni recursos externos de seguimiento.

## Después de publicar

1. Comprobar que `/`, `/en/`, robots.txt y sitemap.xml respondan con los archivos publicados, y que cada versión apunte a su canonical y a ambas alternativas.
2. Registrar la propiedad de prefijo de URL `https://adriantoso.github.io/` en Google Search Console con la cuenta del titular. Hace falta verificar propiedad: el token o archivo debe provenir de Google, no inventarse. Si se elige un archivo HTML, incorporarlo explícitamente a SITE_FILES antes de publicarlo; si se elige una etiqueta meta, agregar solo el token recibido.
3. Enviar `https://adriantoso.github.io/sitemap.xml`, inspeccionar ambas URLs y solicitar indexación cuando estén listas. Estos pasos aún no se ejecutaron.
4. Seguir consultas, impresiones y clics de Search Console para decidir futuras mejoras de contenido con datos. No hace falta agregar analítica al sitio para consultar esas estadísticas.
5. Mantener el enlace al portafolio en los perfiles profesionales del titular. Cualquier caso de proyecto nuevo debe explicar problema, aporte y resultado comprobable; publicar métricas únicamente con evidencia.

## Límites y mantenimiento

Google decide si indexa y cómo muestra los resultados. Ningún archivo o marcado garantiza posiciones ni resultados enriquecidos. Las anclas de las secciones no son URLs independientes del sitemap. El sitemap omite lastmod para no comunicar una fecha artificial; si se añade, debe reflejar un cambio real del contenido. Cada traducción debe conservar los mismos hechos profesionales y actualizar sus metadatos junto con el contenido visible.

No bloquear los PDF ni agregar noindex sin un pedido del titular. Las tres copias públicas ya excluyen datos personales sensibles. No agregar meta keywords ni contenido oculto para posicionar.

## Referencias oficiales consultadas el 17/09/2026

- [Guía de SEO de Google](https://developers.google.com/search/docs/fundamentals/seo-starter-guide).
- [Datos estructurados ProfilePage](https://developers.google.com/search/docs/appearance/structured-data/profile-page).
- [Creación de sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).

## Referencias multilingües consultadas el 04/12/2026

- [Versiones localizadas](https://developers.google.com/search/docs/specialty/international/localized-versions).
- [Sitios multilingües](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites).
