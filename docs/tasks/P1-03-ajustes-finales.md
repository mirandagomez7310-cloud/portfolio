# P1-03 · Ajustes finales de la revisión

Brief para Codex. Mismos límites que P1-01 y P1-02. Al terminar, `lint`, `typecheck` y `build` deben quedar en verde. No toques nada fuera de estos puntos.

1. **Tira de nav activa.** El punto de la sección actual se ilumina con el color de acento: relleno y un anillo algo mayor. Los demás quedan huecos. En home, el punto activo lo marca IntersectionObserver (Work, The Lab, About, Contact). En `/work/*`, "Work" queda activa. El raíl de la tira usa un tono de línea, no gris neutro. Dentro del menú móvil, repite la tira en vertical: un punto por enlace y el activo iluminado. Añade `aria-current` al enlace activo (`"page"` en la ruta, `"location"` en la sección).
2. **Raíl de Mi Día en el mapa del hero.** Termina unos 18 px antes de su píldora; los otros raíles entran en la suya. Que todos los raíles lleguen hasta su término.
3. **h2 del caso de estudio:** como máximo 2rem (`clamp` hasta 2rem), con más espacio encima que debajo.
4. **Hero móvil (390×844):** el mapa debe ocupar al menos el 50 % del primer viewport. Compacta el padding superior, el margen entre el titular y los botones y el espacio antes del mapa, sin bajar el titular de un tamaño legible ni sacar los botones del viewport.

Entrega: archivos cambiados y resultado de las tres validaciones.
