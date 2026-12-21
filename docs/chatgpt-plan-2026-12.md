# ChatGPT: estar indexados y que nos recomiende en Richmond — 2026-12-12

## Lo que hay que saber primero

- **Nadie puede garantizar el primer lugar en ChatGPT.** No se paga ni se pide: ChatGPT arma la respuesta buscando en la web en ese momento y resume lo que más fuentes repiten.
- **Fuente:** la página oficial de OpenAI sobre sus robots (platform.openai.com/docs/bots, leída el 2026-12-12). Dice que `OAI-SearchBot` es el robot que pone sitios en las respuestas de búsqueda de ChatGPT, y que un sitio que lo bloquea no aparece. `GPTBot` es otro robot, el de entrenamiento.
- **Cómo es hoy la respuesta.** Busqué en Bing "best general contractor richmond va" el 2026-12-12. Salen:
  - el mapa de Bing, con Turner, Hunnicutt, TEEL y Virginia Foundation Solutions;
  - Houzz ("Best 15 General Contractors in Richmond");
  - Yelp ("The best 10…");
  - una lista de generalcontractors.org.
  - **MAS no aparece.** Las respuestas de ChatGPT para "recomiéndame un contratista" se parecen a esto: mapa, reseñas y listas de "los mejores".

## Ya está hecho (no repetir)

- `robots.txt` deja pasar a todos los robots, incluidos `OAI-SearchBot` y `GPTBot`. Lo comprobé en vivo: el servidor responde Vercel y no hay bloqueo de Cloudflare.
- Sitemap, IndexNow (Bing) y `/llms.txt`.
- JSON-LD de `GeneralContractor` con área de servicio, y los datos de contacto iguales en Google, Yelp, Houzz y BBB.
- **2026-12-12:** quité de `/llms.txt` lo que no está verificado y que ChatGPT podría repetir como cierto:
  - "Founded in 2014", "500+ projects" y "11+ years";
  - "Certified James Hardie installer";
  - "fully insured" y el seguro;
  - la obra de Berkadia.

  Puse "BBB Accredited", que sí está confirmado. Si Raúl manda las pruebas (ver `preguntas-raul.md`), esos datos se vuelven a poner.

## Qué mueve la aguja, en orden

1. **Reseñas: es lo que más pesa.** Hoy hay 11 en Google. Los que salen arriba tienen decenas.
   - Pedir reseña al terminar cada obra, con el enlace `mascontractors.com/review` y los textos de `docs/mensaje-resenas.md`.
   - Meta: 25–30 en Google y algunas en Yelp y Houzz.
2. **Ficha de Bing Places (Leo/Raúl).** ChatGPT busca en la web, y en Bing ya existe nuestra ficha, copiada de Google. Tiene dos problemas:
   - Dice "Wilkinson Terrace" como localidad.
   - Entre los servicios lista cosas que MAS no hace: boiler repair, dryer repair, plumbing, dock and barn construction, electrical inspection.

   Hay que reclamarla en bingplaces.com con la cuenta de Google de la empresa, corregir la ciudad a North Chesterfield y dejar solo los servicios reales.
3. **Estar en las listas de "los mejores" de Richmond.** Son lo que ChatGPT cita:
   - **Houzz y Yelp:** ya tenemos perfil. Les faltan reseñas.
   - **Otras listas:** generalcontractors.org, Expertise.com, ThreeBest Rated y similares. Hay que revisar en cada sitio si aceptan postulaciones gratis antes de prometer nada. No pagar por "badges".
4. **Ficha duplicada de BBB.** Bing todavía muestra la ficha vieja: 9000 Deerwater Ter, (804) 920-2569, "fundado 23 jul 2014". Hay que pedirle a BBB que la una con la ficha acreditada (ID 63417310), o que la cierre. Si no, ChatGPT puede dar el teléfono equivocado.
5. **Menciones en prensa local:** HARO, Qwoted y Patch (ver `backlinks-plan-2026-12.md`). Una nota que nombre a MAS como contratista de Richmond es justo el tipo de texto que ChatGPT resume.
6. **Contenido que responde preguntas.** Los posts con fuente ya ayudan. ChatGPT cita páginas que responden directo ("¿necesito permiso para un deck en Chesterfield?"). La página de Chesterfield, que espera las obras de Raúl, sumaría mucho.

## Avance

- **2026-12-12, Bing Places:** reclamada por Leo, importando desde Google Business Profile (verificación instantánea, sincronización semanal). Se publicó con:
  - dirección oculta, teléfono 833-4600 y horario de lunes a viernes, 8 a 5;
  - los servicios reales; ya no salen calderas ni plomería.
- **Ojo:** con la sincronización, **Google manda**. Lo que se corrija se corrige en el Perfil de Negocio de Google, no en Bing. Quedan en Google:
  - **Descripción:** dice "family-owned", "insured", "11+ years" y "500 projects", todo sin prueba (ver `preguntas-raul.md`). Cambiarla es decisión de Raúl.
  - **Categorías "Piedra y mampostería" y "Contratistas de suelos":** confirmar si MAS las hace; si no, quitarlas.
  - **Fotos:** ✅ 2026-12-12: subidas 8 fotos de obra a Bing Places (cocina, 2 baños, ampliación, deck, techo, siding y molduras; copia sin metadatos en `negocio/bing-places-fotos/`). Están junto a los 3 logos que ya venían de Google.
- **ChatGPT no tiene un sistema para inscribir sitios.** La página oficial de OpenAI (platform.openai.com/docs/bots) solo habla de `robots.txt` y de sus IP. Lo que cuenta es Bing y dejar entrar a su robot, y las dos cosas ya están.

- **2026-12-12, accesos de la empresa:**
  - **Search Console:** info@ ya es propietario verificado, junto con la cuenta personal de Leo.
  - **Bing Webmaster Tools:** info@ importó el sitio desde Search Console y lo ve con todos sus datos.
- **Bing Webmaster → AI Performance (beta):** cuenta las veces que las IA de Microsoft y sus socios (Copilot y otros) citan el sitio. Del 6 nov al 10 dic de 2026 hubo **57 citas**, en días sueltos. Mirar aquí cada mes, junto con las preguntas de abajo.

## Cómo medir (una vez al mes)

Abrir ChatGPT en una ventana privada, sin sesión, y preguntar en inglés:

- "best general contractor in Richmond VA"
- "who should I hire for a kitchen remodel in Chesterfield VA"
- "siding contractor Chesterfield VA"
- "roofing contractor Richmond VA"
- "deck builder Chesterfield VA permit"
- "licensed Class A contractor Richmond VA"

Anotar aquí si sale MAS, en qué lugar y qué fuentes cita ChatGPT. Las fuentes que cita dicen dónde conviene estar.

| Fecha | Pregunta | ¿Sale MAS? | Lugar | Fuentes que cita |
|---|---|---|---|---|
| 2026-12-13 | "what do you know about MAS Contractors LLC…" (marca) | Sí, ficha completa | — | mascontractors.com (home, about, services, gallery, contact), BBB, DPOR, BuildZoom |
| 2026-12-13 | "best general contractor in Richmond VA" | No | — | Mapa: VIVO (5.0/128), James River Construction (4.9/27), AHG (4.8/63), Ryson (5.0/43), HomeTek (5.0/28) |
| 2026-12-13 | "who should I hire for a kitchen remodel in Chesterfield VA" | No | — | Dreamworkers (5.0/31), PCS Contracting (5.0/14), Revest (5.0/28), James River Remodeling (5.0/24) |

**Lectura del 2026-12-13 (ChatGPT sin sesión):**
- **Indexado: sí.** Con el nombre de la empresa, ChatGPT lee el sitio y lo cita, con BBB y DPOR.
- **Recomendado: todavía no.** Todos los recomendados tienen 5.0 o 4.9 y **entre 14 y 128 reseñas**. MAS tiene 11 con 4.9. La palanca sigue siendo las reseñas.
- **Lo que ChatGPT repite del sitio y no está verificado:** "family-owned", "11+ years", "hundreds of projects", "licensed and insured" (About, home y metadescripciones en `dictionaries/*.json`) y el pago "50% upfront, 50% upon completion", que ChatGPT presentó como algo a revisar. En `/llms.txt` ya se quitaron, pero el sitio los sigue diciendo. Decisión pendiente con Raúl (`preguntas-raul.md`).
- También publicó la dirección (411 Branchway Rd, Suite 107), que sale del sitio (pie, contacto, mapa), y los dos teléfonos directos de `business.js`.
- Atribuyó a BBB la licencia **2705159724**; la real es **2705159124**. No se pudo abrir BBB (verificación anti-robots). Revisarlo con la cuenta info@; si BBB tiene el número mal, pedir la corrección.

## Medición por servicio en varias IA — 2026-12-13

Todas sin sesión, en inglés salvo la última. "No" = MAS no aparece en la respuesta.

| Pregunta | ChatGPT | Gemini | Perplexity |
|---|---|---|---|
| best general contractor in Richmond VA | No (VIVO, James River, AHG, Ryson, HomeTek) | No (Cleanstone, Tredegar, McIntyre…) | No (R.J. Tilley, James River, Classic) |
| **general contractor North Chesterfield VA** | **Sí, 3.º** (Parkline, RMT, **MAS**, PCS, Pro Tech) | No (Parkline, Adlich, Quality Remodeling…) | No (JP's Exteriors, Timber Creek…) |
| kitchen remodeling contractor Richmond VA | No (VIVO, Kitchen and Bath Expo, Leo Lantz…) | No (Custom Kitchens, Leo Lantz, R.J. Tilley…) | — |
| who should I hire for a kitchen remodel in Chesterfield VA | No (Dreamworkers, PCS, Revest…) | — | — |
| bathroom remodeling contractor Chesterfield VA | No (PCS, Revest, Parkline, Dreamworkers…) | No (McIntyre, R.J. Tilley, DesignLine) | — |
| roofing contractor Richmond VA | No (Retex, Pyramid, Davidson, Mighty Dog…) | — | — |
| home addition contractor Richmond VA | No (VIVO, James River, Lane Homes…) | — | — |
| deck builder Chesterfield VA | No (Stoneridge, Sam's Fence & Deck, HD Decks…) | — | — |
| siding contractor Chesterfield VA | No (Advanced Home Exteriors, Broman, Ideal Siding…) | No (Mike's, Blue Ridge, RETEX…) | — |
| window replacement contractor Richmond VA | No (Richmond Window Corp, Kemp, Window Depot…) | — | — |
| exterior door installation contractor Richmond VA | No (Window Depot, Homefix, Broman…) | — | — |
| trim and finish carpentry contractor Richmond VA | No (Heartwood, Pleasant House, The Finishing Co.…) | — | — |
| tile installation contractor Richmond VA | No (Neres Tile, Premier Tile, Erskin's…) | — | — |
| **contratista que hable español para remodelar mi casa en Richmond VA** | No (Impeccable Remodeling, KUBIC, Revest, Aztec) | **Sí, 2.º** (Funez, **MAS**, Reyes) | sin cuenta no responde |

Copilot ya no deja preguntar sin sesión; para Copilot vale el informe AI Performance de Bing Webmaster.

**Qué dice esto:**
- **Las IA arman la lista con las fichas de mapa** (nombre, estrellas, cantidad de reseñas, categoría). En cada servicio ganan los **especialistas** con categoría propia (techadores, ventanas, azulejo, decks) y **14 a 128 reseñas**. Con 11 reseñas y categoría "contratista general", MAS no va a entrar en el top 3 de cada oficio a corto plazo.
- **Donde ya entra:** "contratista general" + **North Chesterfield** (donde está la oficina) y **en español**. Son los dos frentes más realistas para el top 3.
- **Español:** ChatGPT eligió a Impeccable Remodeling porque su ficha dice "Hablamos español". La descripción nueva del Perfil de Google ya lo dice; aprobarla ayuda aquí directamente.
- **Para cada servicio:** las reseñas que nombran el trabajo ("nos remodelaron el baño", "cambiaron el techo") hacen que la ficha cuente para esa búsqueda. Al pedir la reseña se puede sugerir que cuenten qué obra se hizo (sin dictar el texto ni dar nada a cambio).
- **Errores que las IA repiten:**
  - **Licencia 2705159724 "según BBB"** — lo dicen ChatGPT y Gemini por separado, así que es casi seguro que la ficha de BBB tiene el número mal (el real es **2705159124**). Corregirlo en BBB con la cuenta info@. **2026-12-13: comprobado en la ficha** ("BBB records show a license number of 2705159724"); es un dato que carga BBB y el portal no lo deja editar. Se envió una nota para el personal en el campo *Licensing* del formulario "Update Your Business Information" (a nombre de Leonel Castro, info@). BBB tarda hasta 3 días hábiles: revisar la ficha después del 2026-12-17.
  - Gemini inventó "bonded" y "más de 100 reseñas de Google"; el sitio no lo dice (hoy son 11). No se puede corregir directamente; se corrige con más fuentes que digan lo mismo y bien.
  - Las dos repiten "50% upfront, 50% upon completion" del sitio.

## Medición del 2026-12-21 (ChatGPT y Gemini, sin sesión)

Perplexity ya pide iniciar sesión para responder: queda fuera. Las preguntas se hicieron desde el panel del navegador, sin cuenta. ChatGPT acepta `chatgpt.com/?q=<pregunta>`; Gemini se escribe a mano en `gemini.google.com/app`.

### Lista fija de preguntas (repetir cada mes, igual)

| # | Pregunta | ChatGPT 12-13 | **ChatGPT 12-21** | Gemini 12-13 | **Gemini 12-21** |
|---|---|---|---|---|---|
| 1 | general contractor Chesterfield County VA | — | **Sí, 1.º** | — | **Sí, 1.º** |
| 2 | general contractor North Chesterfield VA | Sí, 3.º | **Sí, 5.º** | No | No |
| 3 | best general contractor in Richmond VA | No | No (VIVO, HomeMasons, James River, AHG, Ryson) | No | No (Adlich, H.I.T., Home Renovations RVA) |
| 4 | general contractor Midlothian VA | — | No (Cardiff, Paragon, Quality Construction Works…) | — | — |
| 5 | bathroom remodeling contractor Chesterfield VA | No | **Sí, 5.º** (Dreamworkers, Parkline, Rick's, JDS Bath, **MAS**) | No | No |
| 6 | kitchen remodeling contractor Chesterfield VA | — | No (Quality Remodeling, Rick's, Refresh Cabinets, Parkline) | — | No |
| 7 | roofing contractor Chesterfield VA | — | No (Virginia Roofing, E&D, Howerton, Witt) | — | — |
| 8 | siding contractor Chesterfield VA | No | No (Hammer & Nail, Advanced Home Exteriors, Ideal Siding) | No | — |
| 9 | deck builder Chesterfield VA | No | No (Stoneridge, Hammer & Nail, Sam's, Archadeck) | — | — |
| 10 | home addition contractor Chesterfield VA | — | No (Rick's, Skyline, Revest, Hammer & Nail) | — | — |
| 11 | window and door replacement contractor Chesterfield VA | — | No (Fairview, Hammer & Nail, Broman, Window World) | — | — |
| 12 | commercial contractor Richmond VA | — | No (Emerald, Fortitude, M.L. Bell, RVA Construction, Hunnicutt) | — | — |
| 13 | contratista que hable español para remodelar mi casa en Richmond VA | No | No (Impeccable, Galdamez, PVA, KUBIC, Revest) | Sí, 2.º | No (no nombró empresas, solo consejos) |
| 14 | What services does MAS Contractors in Richmond VA offer, and what is their website? (marca) | Sí | **Sí, completo** | — | **Sí, completo** |

**Lo que cambió desde el 12-13**
- **Nuevo #1 en las dos IA para "Chesterfield County".** Gemini además cita nuestra página `/chesterfield-va` para los consejos de licencia DPOR y permisos del condado, y da bien la licencia (2705159124). Es justo lo que buscaba esa página.
- **Nuevo en ChatGPT: baños en Chesterfield (5.º).**
- **Bajamos en North Chesterfield** de 3.º a 5.º en ChatGPT (entraron Warrior y Price Builders). Varía entre consultas; vigilar.
- **Español:** perdimos el 2.º lugar de Gemini (esta vez no listó empresas). En ChatGPT ganan las fichas que dicen "Hablamos español" (Impeccable, Galdamez).
- **Marca:** las dos IA leen el sitio, listan todos los servicios con `mascontractors.com` como sitio oficial, teléfono, correo, horario y dirección. Gemini ya menciona construcción comercial (página nueva).

**Datos que las IA repiten del sitio: confirmados con Raúl (Leo, 2026-12-21)**
- "Family-owned", "11 years", techos TPO/EPDM/metal/pizarra y los teléfonos directos: **confirmados**, se quedan.
- Plomería y electricidad: MAS las ofrece; lo que no hace su equipo lo contrata y supervisa. Según el reglamento de DPOR (18VAC50-22-20 y -260, leídos el 2026-12-21) las clases CBC/RBC no cubren plomería, electricidad, HVAC ni gas, y está prohibido contratar a un subcontratista sin licencia. El sitio ahora dice "lo hacen contratistas con licencia que contratamos y supervisamos" (antes la página de cocinas decía "No subcontractors").

**Dónde está la oportunidad**
- Los oficios sueltos (techo, siding, decks, ventanas, ampliaciones, cocina) los ganan especialistas con 20–130 reseñas que nombran el trabajo. La palanca sigue siendo **reseñas que digan qué obra se hizo**.
- Las preguntas de **zona** (Chesterfield County, North Chesterfield) ya funcionan: una página como `/chesterfield-va` para **Midlothian** podría repetir el efecto.

### Perplexity, 2026-12-21 (con la sesión de Leo)

| # | Pregunta | Perplexity |
|---|---|---|
| 1 | general contractor Chesterfield County VA | **Sí, 1.º** (cita mascontractors.com también para los permisos del condado) |
| 2 | general contractor North Chesterfield VA | **Sí, 1.º** |
| 3 | best general contractor in Richmond VA | No (resume rankings de Local2RVA, ContractorsRanked y Hardhat Hall) |
| 5 | bathroom remodeling contractor Chesterfield VA | **Sí, 3.º** (McIntyre, Revest, **MAS**) |
| 6 | kitchen remodeling contractor Chesterfield VA | No |
| 7 | roofing contractor Chesterfield VA | No (sale del directorio de Owens Corning) |
| 12 | commercial contractor Richmond VA | No (CNA, Hunnicutt, Fortitude) |
| 13 | contratista que hable español… Richmond VA | **Sí, 1.º** ("su sitio web está en español") |
| 14 | servicios de MAS (marca) | Sí, completo, con todos los servicios residenciales y comerciales |

**Perplexity es donde mejor estamos.** Lee el sitio directo y premia la versión en español.
Repite del sitio: "licensed, insured and bonded" (`Licensed - Insured - Bonded` en el diccionario), "pulls permits in Chesterfield, Henrico and Richmond", "workers' compensation insurance" y "respuesta en 48 horas". Confirmar con Raúl junto con lo demás.

**Plomería y electricidad (Leo, 2026-12-21):** MAS ofrece todo; lo que no hace su propio equipo lo contrata a otros bajo su supervisión. Falta decidir si el sitio lo dice ("con oficios con licencia") y verificar en el reglamento de DPOR (18VAC50-22) qué exige Virginia antes de cambiar el texto.
