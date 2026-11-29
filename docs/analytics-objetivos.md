# Analítica: objetivos y estado (para revisar cuando haya datos)

Creado el 2026-11-05. **Publicado el 2026-11-18**: el código está en producción desde el commit `8a9166d` (12/11) y el contenedor GTM se publicó como **versión 2** el 18/11. Entre el 12 y el 18/11 el contenedor publicado estaba vacío (versión 1), por eso GA4 no tenía datos.

GTM y GA4 están en la **segunda cuenta de Google** del navegador (`authuser=1`).

## IDs

| Qué | ID |
|---|---|
| GA4: cuenta `MAS Contractors LLC`, propiedad `mascontractors.com` | flujo web `MAS Contractors`, ID de medición **G-XQVT29GVBQ** |
| GTM: contenedor `mascontractors.com` (cuenta `mas contractors`) | **GTM-KMQQ3RGM** |
| Etiqueta de Google administrada por GA (no usada en el código) | GTM-WK6CHDVH |

El sitio carga **solo GTM**; GA4 va dentro del contenedor. No añadir `gtag.js` aparte (duplicaría visitas).
GA4 también tiene una propiedad de apps móviles ajena (`appdespertador-ff114`, `com.isc.*`): no se usa para el sitio.

## Qué está montado

Código (sin commit): `src/components/GoogleTagManager.jsx` (snippet con `next/script`), montado en `src/components/LangHtml.jsx`; y en `src/components/contact.jsx` un `dataLayer.push({ event: "generate_lead", form_id: "contact", language })` tras un envío correcto.

GTM, **publicado (versión 2, 2026-11-18)**:
1. `GA4 - Google tag` → G-XQVT29GVBQ, activador *Initialization - All Pages*.
2. `GA4 - generate_lead (formulario)` → evento GA4 `generate_lead`, activador *Evento personalizado generate_lead*.
3. `GA4 - phone_click (teléfono)` → evento GA4 `phone_click`, activador *Solo enlaces* con `Click URL` contiene `tel:`.

## Objetivos de negocio (lo que queremos medir)

1. **Clientes potenciales**: envíos del formulario de contacto (`generate_lead`) y llamadas desde el sitio (`phone_click`). Marcar ambos como *eventos clave* en GA4 después de que aparezcan.
2. **Qué páginas traen clientes**: cuáles de los servicios, posts del blog y páginas de ciudad terminan en formulario o llamada (informe de páginas de destino + eventos clave).
3. **De dónde llegan**: búsqueda orgánica vs. directo vs. redes (Facebook programado en Business Suite) vs. Google Business Profile.
4. **SEO local**: vincular **Search Console** con GA4; ver consultas, páginas indexadas y clics por Chesterfield, Midlothian, Richmond, Henrico.
5. **Idioma**: comparar inglés (`/`) contra español (`/es`): visitas y conversiones por idioma (el evento lleva el parámetro `language`).
6. **Móvil vs. escritorio**: rendimiento y conversión por dispositivo (el sitio se midió rápido en escritorio; falta Lighthouse móvil).
7. **Calidad del tráfico**: tasa de rebote/interacción en la home y en las páginas de servicio tras los cambios de título y descripción.

## Pendiente antes de publicar

- [x] Revisar el diff del código y probar en local (`npm test`, `npm run build`).
- [x] En GTM: **Enviar** (publicar), versión 2. Sin vista previa; se comprobó en producción que sale el `page_view` a G-XQVT29GVBQ y llega a Tiempo real.
- [x] `generate_lead`: comprobado el 2026-11-18 simulando el `dataLayer.push` en /contact (sin enviar correo); GTM lo manda a G-XQVT29GVBQ y aparece en Tiempo real. **Ese día hay 1 contacto de prueba en GA4.** El envío real del formulario no se probó (Turnstile + correo a la oficina).
- [ ] `phone_click` (clic en un `tel:` desde el móvil).
- [x] En GA4: confirmar que llegan datos (Tiempo real, 2026-11-18).
- [ ] En GA4 (a partir del 2026-11-19, cuando `generate_lead` salga en Administrar → Eventos → "Eventos recientes"; tarda hasta 24 h): pulsar la estrella para marcar `generate_lead` y `phone_click` como eventos clave.
- [x] Vincular Search Console con GA4 (2026-11-18: propiedad de dominio `mascontractors.com` ↔ flujo web `MAS Contractors`). Los informes de Search Console aparecen en GA4 en 1–2 días; puede hacer falta publicarlos en Informes → Biblioteca.
- [x] La política de privacidad (/privacy) menciona la analítica (publicada con el commit `8a9166d`).
- [ ] Opcional: evento para clics en `mailto:` y botón de reseña (`/review`).

## Revisión cuando haya datos (2–4 semanas después de publicar)

- ¿Cuántas visitas, de dónde y a qué páginas?
- ¿Cuántos `generate_lead` y `phone_click`? ¿Coinciden con los correos reales que llegan a la oficina?
- ¿Qué servicios convierten y cuáles no? ¿Hay páginas con muchas visitas y cero contactos?
- ¿El español trae visitas y contactos o sobra el esfuerzo?
- Pendientes de SEO de la auditoría del 2026-11-05: título y descripción de la home demasiado largos, 13 imágenes sin `alt` en la home, precios "desde" en la meta de la home, `og:url` sin barra final, cabeceras de seguridad.

## Probar desde Brave

Los Shields de Brave bloquean GA4 (sirven un `gtm.js` vacío). Para ver tus propias visitas, bajar los Shields en mascontractors.com o probar desde Chrome/el celular.
