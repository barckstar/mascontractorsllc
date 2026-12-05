# Plan: qué página mejorar primero — 2026-12-04

Sale de `docs/sondeo-palabras-clave-2026-12-04.md` (Search Console, últimos 3 meses) cruzado con lo que ya se cambió. Orden: lo que más búsquedas mueve con menos esfuerzo y sin depender de nadie va primero.

**Ojo con las fechas:** los datos son de 3 meses, casi todos de antes de los cambios del 28 nov al 4 dic (siding, roofing, guías en los 11 servicios, posts de techo y baño). Google tarda semanas en reflejarlos, así que esas páginas **no se tocan** hasta medir el 15–17 dic.

## Resumen

| # | Página | Búsquedas que ataca | Impresiones | Posición hoy | Depende de |
|---|---|---|---:|---:|---|
| 1 | Post costo de cocina (`kitchen-remodel-cost-richmond-va-2025`) | "kitchen remodel cost richmond va", "how much does a kitchen remodel cost in richmond" | 121 | ~25 | Nadie |
| 2 | Post plazo de cocina (`kitchen-remodel-timeline-richmond-va`) | "kitchen remodel timeline richmond va" | 93 | 18 | Nadie |
| 3 | Licencia DPOR visible (bloque de certificaciones, home y About) | "class a contractor near", "class a general contractor richmond va"… | 89 | ~16 | Nadie |
| 4 | Servicio de baños (`/services/bathroom-remodeling`) | "master bathroom remodel richmond va", "bathroom remodeler chesterfield va" | ~95 | 28–61 | Nadie |
| 5 | Enlaces internos que faltan | refuerza home, servicios y Chesterfield | — | — | Nadie |
| 6 | **Página nueva: Chesterfield, VA** | 97 búsquedas con "chesterfield" (remodeling, general contractor, siding, decks…) | **1,036** | 31.5 | **Raúl** (obras con fotos) |
| 7 | Página nueva: construcción comercial | "commercial & residential contractor", "office renovation", "commercial general contractor richmond va"… | 213 | 43 | **Raúl** (confirmar obras comerciales) |
| — | Siding, roofing, home | — | 475 / 445 / 2,044 | 36 / 40 / 32 | Esperar al 15–17 dic |

## 1–5: lo hago yo

### 1. Post de costo de cocina — ✅ publicado el 2026-12-04 (desde el admin)
- El título actual ("Planning a Kitchen Remodel in Richmond, VA: What to Expect") **no dice "cost"**, y la gente busca "cost". Cambiar título y metadescripción a algo como "Kitchen Remodel Cost in Richmond, VA: What Changes the Price (2026)". El slug se queda (tiene "2025", pero cambiarlo pierde lo ganado).
- Mismo tratamiento que el post de baño de hoy: respuesta directa arriba, sección "qué cambia el precio" (factores, sin cifras de MAS), precios de materiales al público con fuente y fecha, el dato de Cost vs. Value 2025 (remodelación menor de cocina 113 %, promedio nacional, reimpresión en dasma.com), referencias y `reviewed` nuevo.
- Regla del dinero: nada de presupuestos, mano de obra ni "desde $X". Cierra con el presupuesto gratis.

### 2. Post del plazo de cocina — ✅ publicado el 2026-12-04 (desde el admin)
- Subió de 43 a 16.5 en noviembre; falta empujarlo. Respuesta directa arriba ("cuánto tarda"), tabla por fases y qué alarga el plazo (permisos de Chesterfield con fuente oficial, pedidos de gabinetes y encimeras según fabricante).
- Plazos solo si salen de una fuente o se rotulan como experiencia de MAS (`usesCompanyData`).

### 3. Licencia DPOR visible — ✅ publicado el 2026-12-04 (commit 10419d2)
- Hoy el bloque de certificaciones enlaza a dpor.virginia.gov pero **no muestra el número**. Poner "Virginia Class A Contractor · License 2705159124" con enlace a la consulta oficial, en home, About y el pie.
- Ayuda a las búsquedas "class a contractor" (89 impresiones, posición ~16) y da confianza. Cambio pequeño.
- Pendiente aparte: la dirección de la licencia en DPOR (Deerwater vs. Branchway) es cosa de Raúl; el número sí es seguro de publicar.

### 4. Servicio de baños: baño principal y Chesterfield — ✅ publicado el 2026-12-05
- "master bathroom remodel richmond va" tiene 81 impresiones en posición 61: la página casi no habla de baño principal. Agregar una sección "Master Bathroom Remodels" (distribución, ducha a nivel, doble lavabo, ventilación según código con fuente) y una pregunta frecuente.
- La página subió de 62 a 42 en noviembre; esta sección ataca la búsqueda más grande que le queda.

### 5. Enlaces internos — ✅ publicado el 2026-12-05 (3 posts, desde el admin)
- Tres posts no enlazan a ningún servicio: cómo elegir contratista, cómo verificar la licencia y "cada remodelación es distinta". Enlazarlos a la home y a `/services` con textos como "licensed general contractor in Richmond".
- Cuando exista la página de Chesterfield, enlazarla desde los 3 posts de permisos de Chesterfield (deck, ampliación, techo/siding), que ya posicionan bien.

## 6–7: necesitan a Raúl

### 6. Página de Chesterfield — la de más impacto
- 1,036 impresiones (19 % de todo) en 97 búsquedas con "chesterfield", posición media 31.5. Es nuestra zona y no hay página.
- Ya estaba en el plan del 28 nov con una condición: **3–5 obras reales en Chesterfield con fotos** (qué se hizo, dónde, cuánto tardó), para no hacer una página vacía de "ciudad + servicio" que Google ignora.
- Lo que ya tenemos para llenarla con datos verificados: los permisos del condado (decks, ampliaciones, techo y siding) que ya están en el blog con fuente oficial.
- **Decisión para Leo:** esperar las obras de Raúl, o publicar ya una primera versión con los permisos y los servicios y agregar las obras cuando lleguen.

### 7. Página de construcción comercial
- 213 impresiones, posición 43, y no hay página: hoy solo lo menciona la home.
- Antes de escribirla, Raúl tiene que confirmar qué obras comerciales hace (oficinas, restaurantes, locales) y dar 2–3 ejemplos con fotos. Sin eso no se publica.

## Lo que no se toca todavía

- **Siding y roofing:** se ampliaron el 28–29 nov. Medir el 15–17 dic; si siguen por debajo de 20, la siguiente palanca es Chesterfield (#6), no más texto.
- **Home y "general contractors richmond va":** bajó desde el 13 nov sin causa clara; ya se decidió no tocar títulos otra vez. Ahí pesan más las reseñas, los directorios y los backlinks que el texto.
- **Ventanas, puertas, molduras y azulejo:** casi nadie los busca (6–16 impresiones). No son prioridad.
