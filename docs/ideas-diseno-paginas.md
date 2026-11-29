# Ideas de diseño de páginas (referencias para uso futuro)

Sacadas de videos de Facebook que pasó Leo (12/11/2026). Son **inspiración visual**, no hay nada que verificar ni citar. Nada de esto está implementado en el sitio.

Cómo se revisaron: se descargó cada video, se extrajeron fotogramas y se transcribió el audio localmente. Lo anotado abajo es lo que se vio y se oyó en el video; los detalles de implementación son interpretación mía.

---

## 1. Galería de productos en "estante" sobre monitor curvo ("The future of website design")

- Enlace: https://www.facebook.com/share/r/19df6mTwDy/
- Sin voz; el texto en pantalla dice "The future of website designs". El sitio mostrado se llama **LAST DEPT.** ("A different perspective"), tienda de zapatillas.
- Qué se ve:
  - Vista de colección: 10 productos en 2 filas, cada uno sobre un estante de acrílico, fondo gris oscuro, tipografía pequeña y minimalista, menú mínimo (Collection / Studio).
  - Al elegir un producto pasa a una vista de detalle: el producto grande y centrado sobre una barra de luz naranja, nombre ("HANGAR 03") arriba a la izquierda, precio y selector de talla arriba a la derecha, productos vecinos asomando por los lados (carrusel horizontal).
- Ideas aplicables a MAS Contractors:
  - Galería de proyectos como "carrusel con vecinos asomando" en vez de cuadrícula fija; el proyecto activo grande y con ficha (tipo de trabajo, ciudad, año).
  - Fondo oscuro neutro + una sola luz de acento para destacar la foto.
  - Mucho aire y poca tipografía: la foto manda.
- Cuidado: es muy "wow" pero pesado; en móvil y con Lighthouse puede costar rendimiento (ver sección Rendimiento del `CLAUDE.md`).

## 2. Carrusel curvo de tarjetas ("Surreal Visions Conceptual Design")

- Enlace: https://www.facebook.com/share/v/1BbfGqBCb1/
- Sin voz. Texto en pantalla: "Surreal Visions – Conceptual Design", etiquetas Category: Advertisement · Creator: Tamzidul Rahman Riyad · Project: Personal Exploration · Style: Surreal Concepts. Dice que los prompts y el proyecto completo están en los comentarios del post original.
- Qué se ve: una fila de carteles verticales rojos dispuestos en arco cóncavo (efecto 3D tipo "pantalla envolvente") sobre degradado de azul oscuro a azul brillante, título con una palabra resaltada en verde lima, menú superior pequeño y metadatos en pie de página en 4 columnas.
- Ideas aplicables:
  - Presentar servicios o proyectos destacados como tarjetas verticales en arco (CSS 3D `perspective` + `rotateY`) en una sección de la home.
  - Título con una palabra en color de acento (la marca ya usa lima `#9fe300` en el membrete).
  - Pie con metadatos en columnas (Categoría / Ubicación / Tipo / Año) para cada proyecto.
- Nota: las ilustraciones son de otro creador; solo se toma la composición, no las imágenes.

## 3. Regla 60 / 30 / 10 de color (cuenta @go.expoose, en español)

- Enlace: https://www.facebook.com/share/r/1JGYiYvkr2/
- Voz (resumen): tres paletas de ejemplo (blanco polar + azul glaciar + acento rojo; arena desierto + verde oliva + acento amarillo; gris tormenta + negro mate + acento naranja) y la regla **60 % color principal, 30 % secundario, 10 % acento**.
- Qué se ve: cada paleta como pila de tarjetas con el porcentaje, nombre del color y valores HEX/RGB/CMYK, y debajo un diseño de ejemplo (póster de dron) que aplica la proporción. Pantalla final con barras que comparan los tres ejemplos.
- Idea aplicable: revisar que el sitio respete la proporción. Hoy el acento es el lima `#9fe300`; comprobar que ocupa ~10 % de cada pantalla (botones, palabra resaltada, iconos) y no más, y que el fondo/neutro sea ~60 %.
- Valores HEX vistos en el video (solo de ejemplo): azul glaciar `#9CC6E0`, amarillo señal `#FFD21F`.

---

## Pendiente
- Si se decide implementar alguna, probar en local (`npm run build` + Lighthouse móvil) antes de subir; y escribir los textos en inglés y español (`dictionaries/en.json` y `es.json`).
