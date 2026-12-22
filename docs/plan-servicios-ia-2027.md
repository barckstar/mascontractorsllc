# Plan: que cada servicio de MAS salga en las IA — 2026-12-21

Meta: que ChatGPT, Gemini y Perplexity nombren a MAS cuando alguien pregunta por **cada uno** de nuestros 12 servicios en Chesterfield, Midlothian y Richmond, en inglés y en español.

## 1. Dónde estamos hoy (medición del 2026-12-21)

| Servicio | ChatGPT | Gemini | Perplexity | Página |
|---|---|---|---|---|
| Contratista general (Chesterfield County) | **1.º** | **1.º** | **1.º** | /chesterfield-va |
| Contratista general (North Chesterfield) | 5.º | No | **1.º** | /chesterfield-va |
| Contratista general (Midlothian) | No | — | — | /midlothian-va (nueva, 2026-12-21) |
| Remodelación de baños | **5.º** | No | **3.º** | /services/bathroom-remodeling |
| Remodelación de cocinas | No | No | No | /services/kitchen-remodeling |
| Techos | No | — | No | /services/roofing |
| Siding | No | — | — | /services/siding |
| Decks y porches | No | — | — | /services/decks-porches |
| Ampliaciones | No | — | — | /services/home-additions |
| Cuartos nuevos (room additions) | — | — | — | /services/room-additions |
| Ventanas y puertas | No | — | — | /services/window-replacement, /door-installation |
| Molduras y carpintería | — | — | — | /services/trim-carpentry |
| Azulejo | — | — | — | /services/tile-work |
| Construcción comercial | No | — | No | /commercial-construction |
| En español | No | No | **1.º** | /es |

Preguntando por la marca, las tres IA listan **todos** los servicios bien. O sea: **nos conocen, pero todavía no nos eligen** cuando la pregunta es por un oficio.

## 2. Cómo eligen las IA (lo que se vio en las respuestas)

1. **Fichas de mapa (Google / Bing).** ChatGPT y Gemini arman la lista con nombre, categoría, estrellas y **cantidad de reseñas**. En cada oficio ganan los que tienen esa categoría ("Roofing contractor", "Kitchen remodeler") y de 20 a 130 reseñas. MAS tiene 11 y la categoría "General contractor".
2. **Reseñas que nombran el trabajo.** Una ficha cuenta para "baños" cuando sus reseñas hablan de baños.
3. **Páginas que responden la pregunta exacta.** Perplexity lee el sitio directo. Donde el título dice servicio + lugar, aparecemos: la página de baños dice "Chesterfield & Richmond" y es el único servicio donde salimos. La de cocinas dice solo "Richmond" y no salimos en "kitchen remodeling Chesterfield".
4. **Directorios por oficio.** Para techos citaron el directorio de Owens Corning; para el resto, Houzz, BBB, Nextdoor, BuildZoom y rankings locales (Local2RVA, ContractorsRanked).
5. **"Hablamos español"** en la ficha decide la pregunta en español en ChatGPT.

## 3. El plan, en 5 frentes

### A. Perfil de Negocio de Google — **Leo / Raúl** (lo que más mueve; Bing lo copia solo)
- [ ] **Categorías secundarias por servicio.** Dejar "General contractor" como principal y agregar las que existan en el selector de Google para lo que hacemos (remodelación de baños, de cocinas, techos, siding, decks, ventanas, puertas, carpintería, azulejo, construcción comercial). Elegir del menú de Google, no inventar nombres. Google permite varias secundarias; empezar por baños, cocinas, techos y decks.
- [ ] **Lista de servicios** del perfil: uno por cada página del sitio, con una descripción corta y el enlace a su página.
- [ ] **Fotos por servicio**, con nombre de archivo que diga qué es ("remodelacion-bano-tina.jpg"). Ya hay 8 en Bing Places; subir al menos 3 por servicio en Google.
- [ ] **Publicaciones** del perfil: una por servicio, rotando cada semana (foto + qué se hizo + enlace a la página).
- [ ] **Descripción nueva con "Hablamos español"** (ya escrita en `descripcion-perfil-google.md`, espera a Raúl).
- [ ] Después de cada cambio: Bing Places → *Sync*.

### B. Reseñas que nombren la obra — **Leo / equipo** (la palanca más fuerte, y lenta)
- [ ] Meta: **25–30 reseñas en Google para el 31-03-2027** y al menos **3 por servicio**.
- [ ] Al pedir la reseña (`mascontractors.com/review`, textos en `mensaje-resenas.md`), sugerir que cuenten **qué trabajo se hizo y dónde** ("nos remodelaron el baño en Midlothian"). Sin dictar el texto y sin dar nada a cambio (Google lo prohíbe).
- [ ] Responder cada reseña nombrando el servicio ("¡Gracias! Fue un gusto remodelar su baño…").
- [ ] Una hoja simple: obra terminada → servicio → ¿se pidió reseña? → ¿llegó?

### C. El sitio — **Claude** (rápido, se puede empezar ya)
- [ ] **Títulos con Chesterfield.** Repetir lo que funciona en baños: que el H1 y el `<title>` de cocinas, ampliaciones, cuartos nuevos, decks, ventanas, puertas, molduras y azulejo digan "Chesterfield & Richmond, VA" (en/es). Las URL no cambian.
- [ ] **Servicios por zona dentro de las páginas de zona.** En /chesterfield-va y /midlothian-va, un bloque corto por servicio ("Remodelación de baños en Midlothian: qué hacemos, qué permiso pide el condado, enlace a la página"). Así una pregunta como "deck builder Midlothian" encuentra una respuesta directa, sin crear páginas copiadas.
- [ ] **`/llms.txt` con un enlace por servicio** (hoy lista los servicios sin URL) y una línea de qué hace MAS en cada uno, incluyendo plomería y electricidad con contratistas con licencia.
- [ ] **Preguntas frecuentes por zona** en cada servicio: una o dos del tipo "¿Necesito permiso para cambiar el techo en Chesterfield?" (con la fuente del condado; ya está verificado en las guías).
- [ ] **Comercial:** fotos y obras reales cuando Raúl las mande; sin eso, la página no compite con Hunnicutt o Emerald.
- [ ] **Henrico y Richmond:** páginas de zona como Midlothian, cuando haya datos verificados de sus permisos (sitio oficial de cada uno).

### D. Directorios por oficio — **Leo** (con lo que ya existe en `perfil-houzz.md` y `directorios-semana.md`)
- [ ] **Houzz:** confirmar que las categorías secundarias de `perfil-houzz.md` están puestas, y subir fotos por categoría.
- [ ] **Yelp, BBB y Nextdoor:** agregar las categorías de cada servicio que permitan.
- [ ] **BuildZoom:** revisar el perfil (lo arma con permisos públicos; Gemini lo cita).
- [ ] **Programas de fabricantes** (Owens Corning, GAF, James Hardie, Trex): aparecen en las respuestas de techos, siding y decks, pero piden certificación. Decisión de Raúl; no decir en el sitio que somos certificados hasta tenerlo.
- [ ] **Rankings locales** (Local2RVA, ContractorsRanked): ver si aceptan postulaciones gratis. No pagar por "badges".

### E. Medir — **Claude, una vez al mes**
Mismas preguntas, sin sesión en ChatGPT y Gemini, y con la sesión de Leo en Perplexity. Anotar lugar y fuentes citadas en `chatgpt-plan-2026-12.md`.

| # | Pregunta (en) | Pregunta (es) |
|---|---|---|
| 1 | kitchen remodeling contractor Chesterfield VA | remodelación de cocina Chesterfield VA |
| 2 | bathroom remodeling contractor Chesterfield VA | remodelación de baño Chesterfield VA |
| 3 | roofing contractor Chesterfield VA | techador en Chesterfield VA |
| 4 | siding contractor Chesterfield VA | instalación de siding Chesterfield VA |
| 5 | deck builder Chesterfield VA | constructor de decks Chesterfield VA |
| 6 | home addition contractor Chesterfield VA | ampliación de casa Chesterfield VA |
| 7 | window replacement contractor Chesterfield VA | cambio de ventanas Chesterfield VA |
| 8 | door installation contractor Chesterfield VA | instalación de puertas Chesterfield VA |
| 9 | trim carpentry contractor Richmond VA | carpintería de molduras Richmond VA |
| 10 | tile installation contractor Chesterfield VA | instalación de azulejo Chesterfield VA |
| 11 | commercial contractor Richmond VA | contratista comercial Richmond VA |
| 12 | general contractor Midlothian VA | contratista general Midlothian VA |
| 13 | contratista que hable español… Richmond VA | — |

## 4. Orden y expectativa

| Cuándo | Qué | Quién |
|---|---|---|
| Esta semana | Frente C: títulos, bloques por zona, llms.txt, FAQ por zona | Claude (Leo aprueba y se publica) |
| Esta semana | Frente A: categorías, servicios, fotos del perfil | Leo (Raúl aprueba la descripción) |
| Enero | Frente D: Houzz, Yelp, BBB, Nextdoor, BuildZoom | Leo |
| Siempre | Frente B: reseñas que nombran la obra | Equipo |
| Mediados de enero y cada mes | Frente E: medir | Claude |

**Qué esperar:** lo primero en moverse son los servicios donde ya casi salimos o hay menos especialistas: **baños, cocinas, ampliaciones, cuartos nuevos, molduras y azulejo**. **Techos, siding y ventanas** son los más difíciles: los dominan especialistas con muchas reseñas y programas de fabricante; ahí cuentan sobre todo las reseñas y la categoría del perfil. Nadie puede garantizar un lugar: las IA buscan en la web en cada pregunta y cambian de respuesta entre una consulta y otra.
