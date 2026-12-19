# Aparecer más en las respuestas de las IA — investigación y plan (2026-12-18)

Complementa `chatgpt-plan-2026-12.md`, que tiene las mediciones por servicio del 2026-12-13. No repetir lo que ya está allí.

## 1. Qué dicen las fuentes oficiales (leídas el 2026-12-18)

| Fuente | Qué dice, en corto |
|---|---|
| **Google**, guía "Optimizing your website for generative AI features on Google Search" (developers.google.com/search/docs/fundamentals/ai-optimization-guide) | AI Overviews y AI Mode usan los **mismos sistemas de ranking** que la búsqueda normal: "AEO" y "GEO" son SEO. Para salir, la página debe estar indexada y poder mostrarse con fragmento. **No hay schema especial** para IA, **Google ignora `llms.txt`** y no hace falta "trocear" ni escribir distinto para IA. Pide contenido **propio, con experiencia de primera mano** (no "commodity"), actualizado, con títulos claros y buenas fotos. Para negocios locales: **Perfil de Negocio de Google** al día. Avisa contra crear páginas en masa para variantes de búsqueda (abuso de contenido a escala). |
| **Google**, blog del 2025-05-21 (John Mueller) | Lo mismo: contenido único, buena experiencia de página, que Googlebot pueda entrar, datos estructurados que coincidan con lo visible, Perfil de Negocio al día. `nosnippet`/`data-nosnippet` limitan lo que la IA puede usar. |
| **Microsoft** (blog de Microsoft Advertising, 2025-10-08, de un PM de Bing) | Copilot parte la página en trozos y arma la respuesta con ellos. Ayuda: título, H1 y descripción alineados; **H2/H3 descriptivos** (no "Learn More"); **preguntas con respuesta directa** de 1–2 frases; listas y tablas; JSON-LD. Errores: muros de texto, **respuestas escondidas en pestañas o acordeones** que no se pintan, datos clave solo en PDF o en imágenes, frases vacías ("next-gen"). "Nada garantiza" salir. |
| **Bing**, blog del 2026-06-16 | Bing Webmaster → AI Performance ahora clasifica las consultas por intención (incluida **Local**) y tema, y da **cuota de citas**. Es para medir, no da consejos. |
| **OpenAI** (developers.openai.com/api/docs/bots y la ayuda de ChatGPT search) | Para salir en ChatGPT hay que dejar pasar a **`OAI-SearchBot`** (y sus IP). `GPTBot` es solo entrenamiento. "Placement is not guaranteed." No hay programa para negocios locales. |
| **Perplexity** (docs.perplexity.ai/guides/bots) | Dejar pasar a **`PerplexityBot`** y sus IP. Ojo: el **Bot Fight Mode de Cloudflare** puede bloquearlo aunque haya regla de permitir. |
| **Anthropic** (support.claude.com, artículo 8896518, 2026-11-04) | `Claude-SearchBot` (búsqueda) y `Claude-User` (cuando un usuario pregunta). Bloquearlos reduce la visibilidad. `ClaudeBot` es entrenamiento. |
| **Estudio académico GEO** (Aggarwal y otros, KDD 2024, arXiv 2311.09735) | En sus pruebas, añadir **citas de fuentes, citas textuales y estadísticas** subió la visibilidad de una fuente en respuestas de IA hasta ~40 %. Es un experimento de laboratorio, no una regla de ningún buscador. |

**Conclusión:** no hay truco técnico. Las IA buscan en Google/Bing en ese momento y resumen lo que más fuentes confiables repiten. Para un contratista local pesan, en este orden: la **ficha de mapa** (reseñas, categoría, datos), **lo que dicen otros sitios** (directorios, listas de "los mejores", prensa) y **páginas propias claras y con fuente**. Esto cuadra con lo que medimos el 2026-12-13: las IA recomendaron negocios con 14–128 reseñas.

## 2. Estado del sitio (revisado el 2026-12-18)

Ya estaba bien:
- `robots.txt` deja pasar a todos (OAI-SearchBot, PerplexityBot, Claude-SearchBot, Bingbot, Googlebot). La página responde 200 con el user-agent de OpenAI.
- Sitemap, IndexNow, `/llms.txt` (no le sirve a Google, pero no estorba).
- Las páginas de servicio ya tienen el formato que piden Microsoft y el estudio GEO: H2/H3 descriptivos, FAQ con respuestas directas y referencias con fuente.
- El FAQ siempre está en el HTML aunque esté cerrado (no cae en el error de "respuestas escondidas").

Cambiado hoy:
1. **About:** bloque "MAS Contractors at a Glance" / "MAS Contractors en resumen", con una frase que se puede citar tal cual y una lista de datos **verificados**: licencia Clase A (DPOR, verificada 2026-12-04), BBB acreditada (confirmado 2026-12-05), oficina en North Chesterfield, zona de servicio, servicios, horario, contacto y presupuesto gratis. About tenía solo ~570 palabras y ningún resumen así.
2. **Portada:** dos H2 vagos pasan a descriptivos: "Unlocking Collaborative Excellence" → "How We Work With You" y "Elevating Your Construction Journey" → "Ready to Start Your Richmond Project?" (y sus versiones en español).
3. **JSON-LD de la empresa:**
   - `sameAs` ahora incluye la ficha de **Google Maps** (por CID) y el perfil de **Houzz**, además de Facebook e Instagram. Así Google y las IA unen las fichas como la misma empresa.
   - `hasMap` con la ficha de Google Maps.
   - Las coordenadas (`geo`) estaban ~3.6 km al este de la oficina; ahora usan el mismo punto que el Perfil de Google.

No se tocó (decide Raúl, ver `preguntas-raul.md`): "family-owned", "hundreds of projects", "licensed and insured", "50% upfront" y `foundingYear: 2014` del JSON-LD (la licencia DPOR es de dic. 2015). **Las IA ya repiten esos datos**: cuanto antes se confirmen o se quiten, mejor.

## 3. Plan para que las páginas principales salgan más

### En el sitio (lo hace Claude)
- [x] **BBB y Yelp en `sameAs`** (2026-12-18): ficha acreditada de BBB (ID 63417310) y `yelp.com/biz/mas-contractors-north-chesterfield-2`.
- [x] **Página de Chesterfield** (2026-12-18): `/chesterfield-va` y `/es/chesterfield-va`. Datos verificados: permisos re-leídos en chesterfield.gov/4030 y /4361, licencia y BBB. Sin obras todavía: las ubicaciones de la galería son etiquetas de SEO, no obras confirmadas. Falta: sección de 3–5 obras cuando Raúl las confirme,. Enlazada desde los 3 posts de permisos el 2026-12-18 (en y es, aprobado por Leo).
- [x] **Wikidata de Richmond** corregido (2026-12-18): el JSON-LD apuntaba a Q43668 (Louisville, KY); ahora Q43421.
- [ ] **Fotos y casos reales en servicios:** Google pide experiencia de primera mano. Cada servicio debería tener 1–2 obras reales de MAS (qué se hizo, dónde, qué problema apareció), sin precios.
- [ ] **Español:** si Raúl confirma que atienden en español, decirlo en About, en el resumen y en el JSON-LD (`knowsLanguage`). En Gemini ya salimos 2.º en español.

### Fuera del sitio (lo que más pesa)
- [ ] **Reseñas de Google** con el enlace `mascontractors.com/review`: meta 25–30. Que cuenten qué obra fue ("nos remodelaron el baño en Midlothian"), sin dictar el texto.
- [ ] **Search Console:** revisar que el sitio esté incluido en las funciones de IA de Google y mirar el informe de rendimiento de IA (la guía de Google lo menciona).
- [x] **Cloudflare** (2026-12-18): el sitio no pasa por el proxy de Cloudflare (`@` y `www` en "DNS only", responden `Server: Vercel`), así que el Bot Fight Mode no afecta a ningún robot. OAI-SearchBot, PerplexityBot, Claude-SearchBot, Bingbot y GPTBot reciben 200. Mantenerlo así.
- [ ] **Bing Webmaster → AI Performance:** cada mes, mirar la intención "Local" y la cuota de citas (baseline: 57 citas del 6 nov al 10 dic de 2026).
- [ ] Listas de "los mejores" y prensa local: seguir `backlinks-plan-2026-12.md`.

### Cómo medir
Repetir la tabla de `chatgpt-plan-2026-12.md` a mediados de enero de 2027 (mismas preguntas en ChatGPT, Gemini y Perplexity, sin sesión) y anotar si cambió algo.
