# P1-02 · Correcciones de la revisión de acabado

Brief para Codex. Mismos límites que `P1-01-portfolio.md`: sin dependencias nuevas, sin `.git`, `corepack pnpm`. Manda el contrato de `.impeccable/surfaces/src-app-locale-page-tsx.md`. **Conserva** el primer viewport (titular, cuatro raíles a color con términos en píldora, raíl discontinuo del Lab), el índice vertical con estaciones del detalle y el raíl de color que lo separa. Al terminar: `lint`, `typecheck` y `build` en verde.

## Diseño (en este orden)

1. **Selected Work y More Projects guiados por línea.** El lenguaje de red no debe desaparecer después del hero. Cada proyecto lleva su raíl de color atravesando su bloque, con las placas de estación (pictograma Lucide en cuadrado redondeado y etiqueta) sobre el raíl, y el visual del producto colgado del término. DecisionOS ocupa el ancho completo y restaurantOS va debajo con otra composición: el visual a la izquierda y el raíl entrando desde la derecha, por ejemplo. FitTrack y Mi Día son **ramales** de distinta longitud y peso, en un bento asimétrico. Elimina la rejilla igual de dos columnas (`.more { grid-template-columns: 1.05fr .95fr }`) y las tarjetas con borde como estructura.
2. **Placas de estación en el mapa del hero.** Cada estación de `network-map.tsx` lleva su placa cuadrada redondeada con el pictograma (reusa el mapeo de iconos que ya existe) y la etiqueta, tanto en horizontal como en vertical. Las etiquetas siguen siempre visibles; es una decisión de accesibilidad.
3. **Nav como tira de línea.** Un raíl fino con un punto de estación por sección (Work, The Lab, About, Contact). La sección actual se ilumina con IntersectionObserver en home; en el detalle no se ilumina ninguna. Mantén los nombres como texto visible, el menú móvil accesible, el idioma y el tema.
4. **Detalle sin eyebrow.** Mueve la píldora de estado y la categoría de encima del `h1` a una fila de metadatos bajo el tagline, junto a la línea mono de GitHub.
5. **Sin contenedores anidados.** `.product-visual` no lleva borde ni radio propios dentro de un bloque que ya los tiene: va sobre el panel o sangra hasta el borde.
6. **Visuales a densidad real**, con datos ficticios y la etiqueta "Illustration · not a real screenshot / Fictional data" visible:
   - DecisionOS: lista de hallazgos con tipo (Fact/Hypothesis/Suggestion), cifra de ejemplo y fuente de evidencia, unas 5 filas.
   - restaurantOS: plano de 6 mesas con estado (libre / ocupada con total / pidiendo) y una comanda pendiente.
   - FitTrack: sesión en curso con 3 ejercicios, series × reps × kg y la serie actual resaltada.
   - Mi Día: bloques Now / Next / Pending / Upcoming con elementos genéricos (nada personal).
   Todo con texto real en HTML, no imágenes.
7. **Quita la fila de enlaces subrayados bajo el mapa del hero**, o déjala `sr-only`: los términos del SVG ya son enlaces enfocables. Comprueba que el SVG siga siendo navegable con teclado y que cada enlace tenga nombre accesible.
8. **Ritmo del detalle.** Baja los `h2` del caso a ~1.6–2rem. Quita la sección Tecnologías del cuerpo (ya aparece en la cabecera) y la sección Enlaces si solo repite los botones de la cabecera. Quita también la sección Capturas mientras no haya capturas, y saca su estación del índice. En su lugar, muestra el `ProductVisual` del proyecto en la cabecera o tras la Descripción, con su etiqueta de ilustración.
9. **Tech Stack como directorio de línea.** Usa raíl sólido para "Used" y discontinuo para "Learning", con leyenda en texto. No repitas la palabra en cada fila.
10. **Contacto como estación terminal.** Remata la página con el raíl que termina en una placa grande, con los enlaces configurados (hoy solo GitHub) y una frase breve de invitación sin promesas.

## Código

- `src/data/projects.ts`: `features` solo se deriva de las estaciones si el proyecto no trae `features` propias, y lo mismo con `technicalHighlights`. Hoy se sobrescriben siempre, lo que rompe "agregar un proyecto = editar datos".
- `src/lib/github.ts`: tipa el JSON como `unknown` y estréchalo; nada de `any` implícito. Deja un comentario de una línea en el `catch` explicando que el fallback silencioso es intencional (GitHub puede no estar disponible).
- La animación de dibujo de raíles no debe reiniciarse al redimensionar ni al hacer scroll; debe ocurrir una sola vez.

## Entrega

Lista de archivos, resultado de lint, typecheck y build, y cualquier supuesto que hayas hecho.
