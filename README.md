# MPequeDev · Portfolio de Marcos Peque Marbán

Portfolio personal construido con **Angular 21** y prerenderizado en **cuatro idiomas** (inglés, español, alemán y francés). Está planteado como un producto profesional: rápido, accesible, fácil de recorrer en pocos clics y preparado para que buscadores y asistentes de IA entiendan quién soy y qué hago.

**Web:** https://www.mpequedev.work

---

## Tecnologías

| Área | Tecnologías |
|---|---|
| Framework | Angular 21: componentes standalone, signals, carga diferida por ruta |
| Lenguaje | TypeScript 5.9 |
| Render | `@angular/ssr` en modo estático: HTML prerenderizado por página e idioma |
| Estilos | SCSS, metodología BEM, tokens de diseño, mobile-first |
| Internacionalización | Servicio propio sin dependencias, con un JSON por idioma |
| Datos estructurados | Schema.org en JSON-LD |
| Tests | Vitest |
| Despliegue | Vercel |
| Analítica | Vercel Web Analytics: sin cookies ni datos personales |
| Tipografía | Mona Sans (variable en peso y anchura) y Monaspace Krypton, alojadas en el propio sitio |

## Arquitectura

- **Una sola página con secciones** (proyectos, experiencia, stack, sobre mí y contacto) y un **caso de estudio por proyecto** en `/projects/<slug>`, generados todos con la misma plantilla.
- **Datos definidos una sola vez.** Los datos neutros (URLs, fechas, identificadores) viven en `src/data` y los textos en un JSON por idioma en `src/i18n`. De ahí salen el HTML, los datos estructurados y el sitemap, así que nada se duplica a mano.
- **Cuatro idiomas con URL propia** (`/`, `/es`, `/de`, `/fr`). Cada idioma se carga solo cuando hace falta, se cambia sin recargar la página y se recuerda la elección del visitante.
- **Prerender estático.** Cada página de cada idioma se genera como HTML real en el build, con su `lang`, título y descripción, para que buscadores y asistentes de IA lean el contenido sin ejecutar JavaScript.
- **Sistema de diseño con tokens.** Todo color, espacio, radio, sombra y tamaño sale de variables CSS centralizadas, con versión RGB de cada color. El tema claro y el oscuro cambian solo esos tokens.
- **Responsive mobile-first** revisado en seis anchos: 360, 576, 768, 992, 1200 y 1920 px.

```
src/
├── app/
│   ├── core/       Servicios: idiomas, SEO, datos estructurados, tema, correo
│   ├── pages/      Home por secciones, caso de estudio y página 404
│   └── shared/     Cabecera, pie, logo, selector de idioma, menú de comandos
├── data/           Proyectos, experiencia, idiomas y datos del sitio
├── i18n/           Textos en inglés, español, alemán y francés
└── styles/         Tokens, tipografía, componentes base, accesibilidad e impresión
scripts/            Generación de sitemap, robots y 404, y verificación de la CSP
vercel.json         Cabeceras de seguridad, caché y redirecciones
```

## Etiquetado y SEO

- **HTML semántico:** landmarks (`header`, `nav`, `main`, `footer`), un único `h1` por página, secciones etiquetadas con `aria-labelledby` y migas de pan.
- **Metadatos por página e idioma:** título, descripción, URL canónica, Open Graph y Twitter Cards, con una imagen social propia.
- **Multidioma para buscadores:** `hreflang` en los cuatro idiomas más `x-default`, y un `sitemap.xml` multidioma generado en cada build.
- **Datos estructurados (JSON-LD):** `Person`, `WebSite` y `ProfilePage` en la portada; `CreativeWork` y `BreadcrumbList` en cada caso de estudio.
- **GEO (optimización para asistentes de IA):** el primer párrafo resume quién soy, y los datos estructurados enlazan perfil, experiencia, formación y tecnologías.
- **Rastreo:** `robots.txt`, página 404 propia con `noindex` y redirecciones 301 desde las rutas de la versión anterior.

## Accesibilidad

- Cumple WCAG AA: contraste 4,5:1 como mínimo en los dos temas.
- Navegación completa con teclado, enlace para saltar al contenido y foco visible en todos los elementos.
- Menú móvil con `aria-expanded` y menú de comandos (<kbd>Ctrl</kbd>/<kbd>⌘</kbd> + <kbd>K</kbd>) sobre el `<dialog>` nativo.
- Zonas táctiles de 44 px como mínimo y textos alternativos descriptivos.
- Todas las animaciones respetan `prefers-reduced-motion`, y hay una hoja de estilos para impresión.

## Seguridad

- **Cabeceras HTTP:** `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy` y `Cross-Origin-Opener-Policy`.
- **Content Security Policy** estricta: solo recursos propios y un hash para el único script inline. El build falla si ese script cambia y su hash deja de coincidir.
- **Sin `innerHTML` con datos:** el texto con formato se pinta con un componente propio, sin inyectar HTML.
- **Correo protegido contra spam:** la dirección nunca aparece entera en el HTML; se compone al pulsar el botón.
- **Enlaces externos** con `rel="noopener noreferrer"`.
- `/.well-known/security.txt` para comunicar vulnerabilidades.
- **Analítica respetuosa con la privacidad:** sin cookies ni datos personales, así que no hace falta banner de consentimiento. Solo se carga en el dominio de producción.

## Rendimiento

- HTML estático servido desde la red de Vercel, con caché inmutable para los recursos con hash.
- Imágenes en AVIF y WebP con PNG de respaldo, y dimensiones explícitas para evitar saltos de diseño.
- Fuentes propias en WOFF2 variable, con precarga de solo las dos que pintan la primera pantalla.
- Cada idioma y cada página se cargan bajo demanda.

## Contacto

- LinkedIn: [marcos-peque-marban](https://www.linkedin.com/in/marcos-peque-marban/)
- GitHub: [MarcosPequeMarban](https://github.com/MarcosPequeMarban)
- Correo: a través del botón de contacto de la web
