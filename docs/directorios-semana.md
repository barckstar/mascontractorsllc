# Directorios, perfiles y backlinks: plan de trabajo

Origen: videos de SEO local que pasó Leo (12/11/2026). Los videos solo nombran los sitios; el orden, las notas y el plan son nuestros. Las cuentas las crea el dueño (contraseñas y códigos de verificación los pone él).

Última revisión de los directorios: **2026-11-18** (fichas públicas revisadas en el navegador; ver "Lo que encontramos").

## Regla de oro: un solo bloque de datos (NAP)

Pegar **exactamente igual** en todos los sitios. Esta es la versión que usa hoy el sitio web (`src/content/business.js`):

- Nombre: **MAS Contractors LLC**
- Dirección: **411 Branchway Rd Suite 107, North Chesterfield, VA 23236** — Raúl **no quiere que se vea**: donde se pueda, marcar "negocio con área de servicio" y ocultarla (en Google y Bing ya está oculta).
- Teléfono: **(804) 833-4600**
- Correo: info@mascontractors.com
- Web: **https://mascontractors.com**
- Horario: lunes a viernes, 8:00 a 17:00 (como en Google, Bing y el JSON-LD del sitio)
- Zonas: Richmond, North Chesterfield, Midlothian, Glen Allen, Henrico, condado de Chesterfield
- Licencia: Virginia Class A Contractor (DPOR). **Número de licencia: no está en el sitio, agregarlo a mano.**
- Descripción corta (reusar la del sitio): "MAS Contractors LLC is a licensed and insured general contractor providing high-quality residential and commercial construction services throughout Richmond, VA and surrounding areas."

Ojo: hay otras empresas llamadas "MAS" en otros estados (Michigan, Pensilvania, Nueva Jersey, Costa Rica). Usar siempre el nombre completo, el teléfono y la web para que no se mezclen.

## Lo que encontramos (2026-11-18)

| Sitio | Estado | Teléfono | Dirección | Horario | Qué hacer |
|---|---|---|---|---|---|
| **Google Business Profile** | ✅ Verificado, 4.9 (10 reseñas) | 833-4600 ✅ | Oculta ✅ | L–V 8–5 ✅ | Subir fotos de obras (que pesen más que las de clientes) |
| **Bing Places** | ✅ Verificado, sincronizado con Google. Publicación pendiente (7–12 días) | 833-4600 ✅ | Oculta ✅ | L–V 8–5 ✅ | Ya se marcó el logo como "Logo". Buscar en Bing cuando salga |
| **Apple Maps** | ❌ **Sin reclamar**; datos tomados de Yelp | **(804) 920-2569** ❌ | Visible, **Ste 218** ❌ | **7–4** ❌ | Reclamar en Apple Business Connect (pendiente: clave del Apple ID) y corregir todo |
| **Yelp** | ⚠️ **Ya reclamada** por alguien (¿quién tiene la cuenta?) | **(804) 404-5361** ❌ | Oculta ("Serving Richmond Area") ✅ | **7–4** ❌ | Recuperar la cuenta y corregir teléfono y horario. Es la fuente de Apple |
| **BBB** | ✅ Acreditado, A+. Un solo perfil con **dos ubicaciones** | **(804) 920-2569** ❌ | Principal "North Chesterfield, VA **23237**" + 411 Branchway Rd | — | Cambiar teléfono y dejar una sola ubicación |
| **Facebook** (`buildandrenovaterva`) | ✅ Nombre "MAS Contractors,LLC", Leo es admin, 5 opiniones | 833-4600 ✅ | **Visible** (Suite 107) ⚠️ | Sin horario | Ocultar dirección (solo área de servicio), poner horario |
| **Thumbtack** | ❌ La página fue eliminada | — | — | — | Ya se quitó el enlace del sitio (commit 18d871f). Decidir si se vuelve a abrir |
| **Houzz** | No existe ficha de MAS | — | — | — | Crear |
| **Nextdoor** | No existe ficha de MAS (la que sale es de Doylestown, PA) | — | — | — | Crear |
| **Angi** | No existe ficha de MAS (la que sale es de Orange, NJ) | — | — | — | Leer cómo cobran antes de crear |
| **Yellow Pages** | No se pudo revisar (bloqueo de Cloudflare) | ? | ? | ? | Revisar a mano |
| **Brave Search** | Panel con logo viejo y dirección visible | 833-4600 ✅ | Visible | — | El logo es caché de Brave; se actualiza solo |

**Preguntas para Raúl:**
1. ¿De quién son el **(804) 920-2569** (Apple y BBB) y el **(804) 404-5361** (Yelp)? ¿Números viejos de la empresa?
2. ¿Quién tiene la cuenta de **Yelp**?
3. ~~¿Suite 107 o 218?~~ Confirmado: Suite 107 (2026-11-22).
4. Sobre el panel de Google "tipo Apple": no se puede. El panel de entidad de Apple sale de Wikipedia/Knowledge Graph; un negocio local siempre muestra el panel con reseñas, y las reseñas no se pueden ocultar.

## Plan

| Orden | Sitio | Para qué sirve | Estado |
|---|---|---|---|
| 1 | **Apple Business Connect**: reclamar y corregir | Mapas de iPhone y Siri | ☐ (falta la clave) |
| 2 | **Yelp**: recuperar cuenta, corregir teléfono y horario | Alimenta a Apple Maps | ✅ 2026-11-22: teléfono 833-4600, horario L–V 8–5, Suite 107 (cuenta info@) |
| 3 | **BBB**: teléfono y una sola ubicación | Confianza y enlace | ✅ enviado 2026-12-04 (BBB revisa en ≤3 días hábiles) |
| 4 | **Facebook**: ocultar dirección, poner horario | Perfil social y reseñas | ☐ |
| 5 | **Bing Webmaster Tools** (importar la propiedad desde Search Console) | Búsqueda de Bing, ChatGPT y respuestas con IA | ☐ |
| 6 | **Google Business Profile**: fotos de obras, cada servicio con descripción | "near me" y Maps | ☐ |
| 7 | **Houzz** (perfil de profesional) | Directorio de remodelación; admite fotos de proyectos | ✅ 2026-12-04 (ya existía; corregido; logo nuevo; 5 proyectos, 28 fotos) |
| 8 | **Nextdoor** (página de negocio) | Recomendaciones de vecinos | ☐ |
| 9 | **Alignable** | Red de pequeños negocios locales | ☐ |
| 10 | **Angi** (y Thumbtack si se reabre) | Leads. **Antes de crear cuenta, leer cómo cobran** | ☐ |
| — | Bing Places | | ✅ 2026-11-18 |

## Backlinks

Un backlink es un enlace desde otro sitio hacia `mascontractors.com`. Para un contratista local valen más pocos enlaces de sitios **locales y del rubro** que muchos de directorios genéricos.

### Paso 1: medir lo que ya hay (gratis)

- **Google Search Console** → Enlaces → "Sitios que más enlazan". Anotar aquí la lista.
- **Bing Webmaster Tools** → Backlinks (cuando se importe la propiedad).
- Guardar la cifra de hoy para comparar cada mes.

### Paso 2: los que salen de los directorios

Cada perfil de la tabla de arriba debe llevar el enlace a `https://mascontractors.com`. No se ha verificado cuáles de esos enlaces cuentan para Google (muchos directorios usan `nofollow`); su valor seguro es la consistencia de datos y que los clientes lleguen. Revisar en cada perfil que el enlace esté y funcione.

### Paso 3: enlaces locales y del rubro (los que más valen)

Ideas, **todas por verificar** antes de pagar o inscribirse (costo, requisitos y si de verdad enlazan a la web):

| Idea | Cómo | Estado |
|---|---|---|
| Cámara de comercio local (Chesterfield / Richmond) | Ser miembro suele dar ficha en su directorio con enlace. Ver costo | ☐ |
| Asociación de constructores de la zona (Home Builders Association of Richmond) | Directorio de miembros. Ver costo y requisitos | ☐ |
| Fabricantes y proveedores con "buscador de instaladores" (techos, revestimiento, ventanas, gabinetes) | Solo si MAS ya instala esa marca o tiene la certificación | ☐ |
| Proveedores donde MAS compra (madereras, tiendas de azulejo locales) | Pedir que nos pongan en su lista de contratistas o en un caso de obra | ☐ |
| Socios: inspectores, agentes inmobiliarios, diseñadores, subcontratistas | Intercambio de recomendación en sus webs ("contratistas de confianza") | ☐ |
| Patrocinios locales (ligas infantiles, escuelas, eventos del condado, iglesias) | Los patrocinadores suelen salir con enlace en la web del evento | ☐ |
| Prensa y blogs locales | Contar una obra interesante, una donación o los 11+ años de la empresa familiar | ☐ |
| Clientes comerciales | Pedir mención con enlace en su página ("remodelado por MAS Contractors") | ☐ |

### Qué NO hacer

- No comprar paquetes de backlinks ni "500 directorios por $X". Google los ignora o los penaliza.
- No intercambiar enlaces masivos con sitios que no tienen que ver con construcción o con Richmond.
- No pagar un "paquete de citaciones" sin revisar primero qué incluye.

## Notas

- Cada sitio puede pedir verificación (llamada, correo o postal). Anotar aquí cuál usó cada uno.
- Bing Places se verificó/importó desde Google (2026-11-17).
- Las URL de alta de cada servicio cambian: buscar "claim business" dentro de cada sitio en vez de guardar enlaces aquí.
- Cuando todo esté al día, revisar con una búsqueda del teléfono viejo (`"804-920-2569"`, `"804-404-5361"`) que ya no salga en ningún lado.
