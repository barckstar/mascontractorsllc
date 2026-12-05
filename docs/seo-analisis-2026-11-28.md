# Análisis SEO y analítica — 2026-11-28

Datos: Search Console, últimos 28 días (30 oct – 26 nov 2026), solo búsqueda web. GA4 (propiedad G-XQVT29GVBQ), 31 oct – 27 nov.

## 1. Google Analytics: estado de las conexiones

| Revisión | Resultado |
|---|---|
| GTM (GTM-KMQQ3RGM) carga en el sitio | ✅ |
| GA4 recibe `page_view`, una sola vez por página (sin duplicados) | ✅ |
| `phone_click` (clic en un `tel:`) llega a GA4 | ✅ (probado el 2026-11-28; ese día hay **1 clic falso** de la prueba) |
| `generate_lead` (formulario enviado) configurado en GTM | ✅ (probado el 2026-11-18) |
| **Eventos clave** en GA4 | ❌ **0**. `generate_lead` y `phone_click` no están marcados como evento clave. GA4 → Administrar → Eventos → marcar la estrella de los dos |
| Pruebas locales y previews contaban como visitas | ❌ → **corregido** (commit b167931): GTM ahora solo carga en mascontractors.com. Parte de las 81 sesiones "Direct" con 6 s de media eran pruebas nuestras |
| Visitas del Perfil de Negocio (`utm_source=omg-gbp&utm_medium=webclick`) | ⚠️ GA4 no reconoce el medio `webclick` y las pone en "Unassigned" (10 sesiones). Opcional: crear un grupo de canales personalizado "Google Business Profile" en GA4, o cambiar el enlace del perfil a `utm_medium=organic` |

### ¿Es normal el `rwg_token` en los enlaces?

Sí. Aparece en `/contact?…&rwg_token=…` y lo añade Google cuando alguien toca el botón de **pedir presupuesto / reservar** del Perfil de Negocio (Reserve with Google / Actions Center). Es un identificador de conversión de Google, no es un error ni un ataque.

No hace daño al SEO: `/contact` tiene etiqueta canónica a `https://mascontractors.com/contact`, así que Google junta todas esas variantes en una sola página (en Search Console salen con 1 impresión cada una y no compiten). Lo mismo con `/?utm_source=omg-gbp…`.

## 2. Dónde estamos

- **37 clics, 3,517 impresiones, posición media ~22.**
- **Móvil 11.2, computadora 29.1.** En móvil Google mezcla el mapa (Perfil de Negocio) y ahí salimos mejor. La media de 22 la arrastra la búsqueda de escritorio.
- El enlace del Perfil de Negocio (`/?utm_source=omg-gbp`) tiene 549 impresiones en posición 11.7 y 12 clics: **el perfil de Google trae un tercio de los clics**.
- De 1,798 impresiones con consulta visible: 342 en top 10, 252 en 11–20, **828 en 21–50** y 376 en más de 50. La mayoría de la demanda está en página 3–5.
- Marca: "mas contractors" posición 1.4 (8 clics). Bien. "mas construction" sale en 44 (otra empresa).

## 3. Fallas principales (por impacto)

### 3.1 Las páginas de servicio que más se buscan están en página 4–6

| Página | Impresiones | Posición | Consultas típicas |
|---|---|---|---|
| /services/siding | 205 | 34 | siding contractors in richmond (63), siding chesterfield va (35) |
| /services/roofing | 152 | 47 | chesterfield roofer (61), metal roofing contractor in richmond (37) |
| /services/bathroom-remodeling | 60 | 55 | master bathroom remodel richmond va (73) |
| /services/kitchen-remodeling | 61 | 19 | kitchen remodel cost richmond va (35) |
| / (home) | 1,216 | 28 | general contractors richmond va (36), contractors richmond va (27) |

Las páginas tienen ~1,000 palabras; los competidores que salen arriba (LHC, AHG) tienen 1,800–2,200, fotos de obras reales con barrio, y FAQ con datos del condado.

### 3.2 Chesterfield es nuestra zona y no tenemos página para ella

Hay muchas búsquedas con "Chesterfield": chesterfield roofer (45 impr.), chesterfield general contractor (31, pos. 17), remodeling contractor chesterfield va (25, pos. 42), siding chesterfield va (19), home addition contractor chesterfield va (15), home remodeling chesterfield va (13), bathroom remodeling chesterfield va (9)… La oficina está en North Chesterfield, que es la mayor ventaja para el mapa. Una página de Chesterfield **con obras reales de allí** es el cambio con más potencial.

### 3.3 El blog sí funciona; hay que empujar los que están cerca del top 5

Los posts de permisos de Chesterfield salen en posición 5–8 y traen clics. Cerca de subir:

| Post | Impr. | Pos. |
|---|---|---|
| how-long-does-a-roof-last-virginia | 125 | 13.6 |
| kitchen-remodel-cost-richmond-va-2025 | 84 | 20 |
| bathroom-remodel-cost-richmond-va-2026 | 82 | 8.7 |
| es/blog/window-replacement-cost… | 43 | 4.2 (0 clics) |
| hardie-board-vs-vinyl-siding-virginia | 43 | 41 |

`deck-permit-chesterfield-county-virginia`: 329 impresiones en posición 7.5 y solo 3 clics (0.9 %). Los títulos nuevos (21 nov) deberían ayudar; medir otra vez a mitad de diciembre.

### 3.4 Autoridad: pocas reseñas y pocos enlaces

- 9 reseñas en Google. Para "general contractors richmond va" los que salen en el mapa suelen tener decenas.
- Bing avisa de "pocos enlaces de dominios de calidad".
- Directorios con datos mal (Apple, BBB) o sin perfil (Houzz, Nextdoor). Yelp ya quedó corregido.

### 3.5 Medición

- Sin eventos clave en GA4 no sabemos qué página trae clientes.
- Search Console no separa el mapa del resultado normal; el enlace con `utm_source=omg-gbp` es la mejor pista del rendimiento del perfil.

## 4. Plan para bajar de 22

**Esta semana (sin depender de nadie)**
1. Marcar `generate_lead` y `phone_click` como eventos clave en GA4.
2. Ampliar **/services/siding** y **/services/roofing** (las dos con más impresiones): proceso, materiales, permisos en Chesterfield con la fuente oficial, problemas típicos del clima de Richmond, más preguntas frecuentes, fotos reales de la galería con zona. Meta: ~1,800 palabras útiles, sin relleno.
3. Repasar `how-long-does-a-roof-last-virginia` y `bathroom-remodel-cost-richmond-va-2026` para llevarlos al top 5 (más respuesta directa arriba, tabla, fuentes).
4. Enlaces internos desde los posts que ya rankean (permisos de Chesterfield, techo) hacia siding/roofing con texto de ancla descriptivo.

**Con datos de Raúl**
5. Página **Chesterfield, VA** (y luego Midlothian) con 3–5 obras reales de cada zona: qué se hizo, fotos, tiempo. Sin obras reales no se hace.
6. Casos de proyecto ("Baño en Midlothian", "Siding en Chester") que alimenten las páginas de servicio y de ciudad.
7. Número de licencia DPOR visible con enlace a la consulta oficial.

**Autoridad (continuo)**
8. Pedir reseñas con `mascontractors.com/review` en cada entrega de obra (ya funciona en móvil). Meta: 25+ reseñas.
9. Perfil de Negocio: fotos de obras cada semana, todos los servicios con descripción, publicaciones.
10. Houzz y Nextdoor, corregir BBB y Apple Maps, y una cámara de comercio (Chesterfield o Hispana) para enlaces de calidad.

**Medir**: repetir este análisis a mediados de diciembre comparando 28 días contra 28 días.

## Seguimiento 2026-12-03 (posición 21.3 → 22.3)

Datos de Search Console (sesión del dueño), por semana:

| Semana | Clics | Impresiones | Posición |
|---|---|---|---|
| 21–27 oct | 17 | 947 | 20.6 |
| 4–10 nov | 10 | 965 | 20.6 |
| 11–17 nov | 11 | 841 | 24.7 |
| 18–24 nov | 6 | 893 | 20.9 |
| 25 nov–1 dic | 3 | 888 | 29.9 |

- **La home (`/`) es la que bajó**: ~22 hasta el 12 nov y ~30–47 desde el 13 nov ("contractors richmond va" 17.6 → 28.7, "general contractors richmond va" 29.6 → 39.5). Empezó **antes** de los cambios del 21 y 28 nov; lo único que se subió el 12 nov fue la metadescripción (sin efecto en ranking). Causa no identificada; no tocar títulos otra vez por ahora.
- **Menos clics = menos búsquedas de marca y del perfil de Google**: "mas contractors" 45 → 21 impresiones, enlace del perfil 155/semana → 62. Semana de Thanksgiving (26 nov).
- **Búsquedas nuevas en posiciones bajas** suben el promedio: chesterfield roofer (60), top commercial construction (57), permit friendly home addition (55).
- **Mejoras**: how long does a roof last in virginia (nueva, 11), class a general contractor richmond va (nueva, 13), kitchen remodel timeline (43 → 16.5), bathroom remodel cost (77 → 34.5), /services/bathroom-remodeling (62 → 42). /services/roofing sin cambio aún (47 → 46).
- Volver a medir el 15–17 dic, 28 días contra 28 días.
