# CLAUDE.md — Portfolio MPequeDev (rebranding completo)

> Contexto para Claude Code. Léelo entero antes de tocar código.
> Metodología de referencia: `docs/BRIEFING-CLAUDE-PORTFOLIO.md` y `docs/GUIA-METODOLOGIA-PORTFOLIO.md`
> (la misma que se aplicó en La Tahona de Alejos y, en parte, en Iberdrola). Si no están en `docs/`, pídeselos a Marcos.

---

## 1. Quién soy y cómo trabajo

- Marcos, desarrollador de software. **Responde y comenta el código en español.**
- **Yo hago los commits.** No hagas `git commit` ni `push`. Al cerrar cada fase dime qué archivos quedan para commitear.
- Trabajo **fase a fase**. Al terminar una: qué cambió, cómo lo verificaste y **qué no pudiste verificar**.
- **No inventes contenido** (nombres, fechas, cifras, tecnologías, rutas de imágenes). Mira la fuente real o pregúntame.
- **Cambios visuales: propón y enseña antes.** Si digo que no me gusta, revierte sin discutir.
- Cualquier cambio de layout se revisa en **360, 576, 768, 992, 1200 y 1920**.
- Exijo calidad profesional: nada de valores sueltos en vez de tokens, nada de quitar clases base, ningún breakpoint sin revisar.

---

## 2. El proyecto

- Repo: `MarcosPequeMarban/mpequedev` · Web: `https://www.mpequedev.work` · Despliegue: **Vercel** (aún no hay `vercel.json`).
- Stack: **Angular 21** con componentes standalone, TypeScript 5.9, SCSS/CSS, Vitest. Sin SSR por ahora.
- Rutas actuales (lazy `loadComponent`): `/`, `/about`, `/stack`, `/experience`, `/projects`, `/contact`.
- Estructura:
  - `src/app/pages/{home,about,stack,experience,projects,contact}/`
  - `src/app/shared/navbar/`
  - footer global en `src/app/app.html`
  - estilos globales en `src/styles.scss`
- Assets reales en `public/branding/`:
  - `gifFondo.gif` (5,9 MB, **se elimina** en el rediseño), `FotoCurriculum.png`, `logo-mpmdev.png`
  - favicons (`favicon.svg`, `favicon.ico`, `favicon-96x96.png`, `apple-touch-icon.png`, `web-app-manifest-192x192.png` y `-512x512.png`), `site.webmanifest`
  - `logos/`: `infocentro-logo.png`, `nttdata-logo.png`, `logo-email.png`, `logo-github.png`, `logo-linkedin.png`, `logo-healthyWallet.png`, `logo-iberdrola.png`, `logo-mpmdev.png`, `logo-sauces.png`, `logo-venancio.png`
  - `docs/`: `Healthy_wallet_Presentación.pptx`, `TFG-MarcosPequeMarban.pdf`
- Enlaces ya presentes en el código:
  - correo `mailto:marcospequemarban@hotmail.com`
  - LinkedIn `https://www.linkedin.com/in/marcos-peque-marban/`
  - GitHub `https://github.com/MarcosPequeMarban`

### Contenido actual (no inventar más allá de esto)
- **NTT DATA**: Desarrollador de Software, Salamanca, híbrido. Liferay, Angular, HTML5/CSS3, Java y Spring Boot. La web dice "oct–dic 2025" ⚠️ **pendiente de confirmar puesto y fechas actuales**.
- **Infocentro Benavente**: Técnico de Soporte Informático, abr–jun 2023, presencial.
- **Formación**:
  - DAM, I.E.S. Venancio Blanco (Salamanca), 2023–2025, TFG con nota 8,43.
  - SMR, I.E.S. Los Sauces, 2020–2023.
- **Proyectos**:
  - **Healthy Wallet**: TFG, app Android de finanzas personales y educación financiera (Java, Room, SQLite, MVVM, XML). Repo `https://github.com/MarcosPequeMarban/HealthyWallet.git`. Documentación con toggle `showDocs`.
  - **Web Comercial Iberdrola España**: proyecto corporativo en NTT DATA (Liferay, HTML/CSS, Angular, dailies). ⚠️ **Nada de código, capturas ni información confidencial.**
  - **Portfolio Web**: este proyecto.
  - **La Tahona de Alejos**: tema WordPress a medida. ⚠️ **Pendiente de que Marcos pase los datos.**
- **Stack**:
  - Java, Spring Boot, Angular, Liferay, Python, C
  - HTML5, CSS3, JS
  - SQL, PL/SQL, MongoDB, XML
  - Git, Docker, IntelliJ, Eclipse, Android Studio, Odoo (básico)
  - Sistemas, redes y hardware como categoría secundaria

---

## 3. Decisiones tomadas

1. **Rebranding completo:** diseño nuevo y además todo el SEO, GEO y etiquetado. El diseño actual (oscuro, con GIF) **se descarta**.
2. **Minimalista, fácil de leer y con pocos clicks.** Se pasa de 6 páginas a:
   - `/`: **una sola página con anclas**: Hero → Proyectos → Experiencia (timeline) → Sobre mí y stack → Contacto.
   - `/projects/<slug>/`: un caso de estudio por proyecto (problema, solución, stack, resultado con cifras).
   - El stack deja de tener página propia: va como chips en cada proyecto y como un bloque corto en "Sobre mí".
   - ⚠️ Mantener redirecciones de las rutas antiguas (`/about`, `/stack`, `/experience`, `/projects`, `/contact`) hacia sus anclas para no romper enlaces.
3. **4 idiomas desde el día 1:** **inglés principal** en `/`, más `/es/`, `/de/` y `/fr/`.
   - Servicio i18n **propio** con JSON por idioma (sin dependencia extra): cambio sin recargar y elección recordada en `localStorage` dentro de `try/catch`.
   - Cada idioma se prerenderiza con su `lang`, title, description, JSON-LD y `hreflang` (con `x-default` en inglés).
   - **FR y DE marcados para revisión humana.**
4. **Prerender estático** con `@angular/ssr` (`outputMode: 'static'`), con todas las rutas por idioma y proyecto.
5. **Tema claro por defecto, con toggle claro/oscuro.**
6. **Dirección visual: PENDIENTE de elegir** entre:
   - **A. Editorial claro:** fondo blanco roto, texto casi negro, un solo acento, tipografía grande y mucho aire (ref. Paco Coursey, Keita Yamada).
   - **B. Dos columnas con sidebar fija:** nombre, rol, navegación e idiomas a la izquierda y el contenido a la derecha (ref. estructura de Brittany Chiang, **no** sus colores).
   - **C. Bio que navega:** el hero es un párrafo con enlaces a las secciones (ref. Adenekan Wonderful).
   - Primero se hacen maquetas del Home con contenido real y Marcos elige. **No implementar CSS de diseño hasta entonces.**

---

## 4. Cómo aplicar la metodología de la Tahona en Angular

| Guía (HTML estático / Next) | En este Angular |
|---|---|
| `foundations.css` + `base.css` + CSS por página | `src/styles/foundations.scss` + `base.scss` globales, más el CSS encapsulado de cada componente |
| `main.js` por módulos con guard clauses | Servicios y directivas TS (`SeoService`, `I18nService`, `ThemeService`) |
| `<head>` único por página | `Title`/`Meta` de Angular más `<link>` canonical y hreflang desde el `data` de cada ruta |
| Datos definidos una vez | `src/data/*.ts` (proyectos, experiencia, formación, redes): de ahí salen el HTML, el JSON-LD, el sitemap y `llms.txt` |
| HTML real para las IA | Prerender estático |
| Fuentes self-hosted | `public/fonts/*.woff2`, **quitar Google Fonts** de `index.html` |

Reglas que no se negocian (detalle en la guía):
- **Cero valores mágicos:** todo color, espacio, radio, sombra o tamaño sale de `:root`; los colores también en `--rgb-*`. Escala completa (un token que no existe falla en silencio).
- Tokens `--page-margin-360…1920` compartidos por header, secciones y footer.
- Clases tipográficas base (`title_xl/l/m/s/xs`, `body_regular_l/m/s`, `tag_m/s`, `button_main`) combinadas con BEM y **nunca se quitan**.
- **BEM estricto**, estados `is-*`, **0 IDs en selectores** y comentario de cabecera por archivo y por breakpoint.
- **Mobile-first** con `@media (min-width)` en 576, 768, 992, 1200 y **1920** (no olvidarlo).
- `overflow-x: clip` (**nunca `hidden`**), `min-height: 100svh`, zonas táctiles de 44 px o más y texto largo de 70–78ch como máximo.
- `prefers-reduced-motion` en **cada** animación; `@media print`.
- 0 `href="#"`, 0 `console.log`, 0 `innerHTML` con datos.

---

## 5. Auditoría del estado actual

- **Tokens:**
  - 82 colores hex y ~370 `px` sueltos.
  - Solo `home.css` usa `var(--)`.
  - `:root` está al final de `styles.scss` y es incompleto.
  - `Space Grotesk` está repetida a mano 9 veces.
  - `body` tiene fondo blanco y texto `#111827`, aunque la web es oscura.
- **Responsive:** desktop-first con `max-width` en 420, 500, 600, 700, 768, 900 y 1024. No hay 1200 ni 1920.
- **Semántica:**
  - Sin `<main>` ni `<header role="banner">`.
  - El `<nav>` no tiene `aria-label`.
  - El menú ☰ no tiene `aria-expanded`, `aria-controls` ni `aria-label`.
  - Varias páginas usan `<header>` interno.
- **Imágenes:** sin `width`/`height`, `loading` ni `fetchpriority`; son PNG sin AVIF/WebP. `alt="MPM logo"` es mejorable.
- **Enlaces:** el `mailto:` lleva `target="_blank"` (quitarlo). Falta el `sr-only` "(opens in a new tab)". El correo no está protegido contra spam.
- **Head:**
  - `lang="en"` con todo el contenido en español.
  - Un único `<title>` para todo y sin description, canonical, OG, Twitter ni theme-color.
  - Favicons de 16 y 32 referenciados que **no existen**.
  - El manifest tiene `theme_color #ffffff` e iconos en `/` cuando están en `/branding/`.
- **SEO técnico:** sin `robots.txt`, `sitemap.xml`, 404 ni prerender.
- **Schema/GEO:** nada.
- **Seguridad:** sin `vercel.json` ni `security.txt`.
- **Footer:** "© 2025" fijo.
- **No aplica:** WordPress/Yoast, `LocalBusiness`, banner de cookies (salvo analítica con cookies), aviso editable; honeypot solo si se añade formulario.

---

## 6. Plan por fases (esperar visto bueno antes de cada una)

| Fase | Contenido |
|---|---|
| **0. Dirección de diseño** | Maquetas del Home A/B/C con contenido real; Marcos elige |
| 1. Foundations | Tokens completos, `@font-face` woff2 (preload de solo 2), clases tipográficas, `.btn-primary`, `.btn-ghost`, `.chip` |
| 2. Base | Reset, `clip`, skip link, `:focus-visible`, `.sr-only`, reduced-motion, print, tema claro/oscuro |
| 3. i18n | `I18nService`, `src/assets/i18n/{en,es,de,fr}.json`, rutas por idioma, selector accesible |
| 4. Estructura, BEM y datos | One-page + `/projects/<slug>`, redirecciones antiguas, `src/data/`, BEM componente a componente, footer con año dinámico |
| 5. Responsive | Los 6 breakpoints en cada componente |
| 6. HTML semántico y ARIA | Landmarks, un h1, `aria-labelledby`, menú accesible, imágenes, enlaces externos, correo protegido |
| 7. Metadatos | `SeoService`: title `Página · Marcos Peque Marbán`, description, canonical, OG 1200×630, twitter, hreflang, manifest y favicons |
| 8. SEO técnico | Prerender, `robots.txt`, sitemap multidioma generado, 404 propia, www→sin www (pendiente de confirmar) |
| 9. Schema y GEO | `Person` + `WebSite` + `ProfilePage`; `CreativeWork` + `BreadcrumbList` por proyecto; `llms.txt` a mano; frase "who I am" en el primer párrafo; `sameAs` |
| 10. Rendimiento | AVIF/WebP, LCP/CLS/INP, Lighthouse > 90 |
| 11. Seguridad | `vercel.json` (HSTS, nosniff, X-Frame-Options, Referrer-Policy, Permissions-Policy, CSP **Report-Only**), caché immutable, `/.well-known/security.txt` |
| 12. Privacidad y analítica | Solo si Marcos la quiere (preferible sin cookies) |

Antes de añadir dependencias (`@angular/ssr` u otras), **comprueba la compatibilidad con Angular 21**.

---

## 7. Datos pendientes de Marcos (NO inventar)

1. Dominio: ¿`mpequedev.work` sin `www`, con 301?
2. Usuario de GitHub para `sameAs`: `MarcosPequeMarban` (el del repo) o `MarcosPequeM` (el del briefing).
3. Correo público: ¿se mantiene `marcospequemarban@hotmail.com`?
4. **NTT DATA:** puesto y fechas actuales.
5. **Titular profesional y bio** de 1–2 frases en inglés.
6. **La Tahona de Alejos:** problema, solución, stack, resultados con cifras, enlace y capturas.
7. Healthy Wallet: ¿como TFG o como producto en desarrollo?
8. Analítica: ¿ninguna o una sin cookies (Vercel Web Analytics, Plausible, Umami)?
9. ¿Autónomo? (aviso legal LSSI; validar con gestoría).
10. ¿Página `/enlaces` y QR para el CV?
11. **Dirección visual A, B o C.**

---

## 8. Verificación

- Responsive real a 360 (DevTools o emulación CDP; el headless no baja de unos 500 px).
- Si un cambio "no se ve": caché (prueba `?x=1` o Ctrl+F5).
- Schema: Rich Results Test y validator.schema.org.
- Accesibilidad: teclado completo, axe o WAVE, contraste AA 4,5:1.
- Lighthouse o PageSpeed; securityheaders.com tras publicar.
- Revisar el HTML prerenderizado en busca de metadatos o JSON-LD duplicados.

## 9. Primer paso al abrir esta sesión

1. Confirmar que existen `docs/BRIEFING-CLAUDE-PORTFOLIO.md` y `docs/GUIA-METODOLOGIA-PORTFOLIO.md`.
2. Preguntar a Marcos por los datos pendientes que falten.
3. Empezar la **fase 0** (maquetas del Home A/B/C). **No reestructurar CSS ni mover archivos sin su visto bueno.**
