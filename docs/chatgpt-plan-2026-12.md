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
