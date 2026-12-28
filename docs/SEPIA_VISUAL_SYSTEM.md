# Sepia — An Adaptive Design System

PC.2.4a · 15 de diciembre de 2026 · Investigación gráfica interna

[Sepia Visual Lab](../app/lab/sepia/page.tsx) permite que el diseñador compare reglas y seleccione composiciones. La ruta de la aplicación es `/lab/sepia`, sin navegación pública y con noindex. No tiene control de acceso. La dirección combina humanismo, computación, naturaleza, diseño generativo y sistemas visuales adaptables. **Coherence without uniformity.** La estructura compartida permite variación sin recurrir a la silueta del animal. **Inspired by nature. Defined by rules. Adapted to context.**

PC.2.4a documenta la exploración previa a la aprobación del nombre y de la dirección gráfica en [PC.3.2b](DECISIONS.md#pc32b--sepia-y-experiencia-pública--16-de-diciembre-de-2026). Los estudios del laboratorio no implican selección para la marca. Para la aplicación de patrones en portada, consultar [Home · VR.3](EDITORIAL_LAYOUT.md#home--vr3).

## Evidencia e interpretación

Se contrastaron registros bibliográficos, resúmenes y extractos indexados. El acceso directo a Nature y NCBI estuvo limitado. No se realizó una revisión integral de los artículos.

- Woo et al. (2023), [The dynamics of pattern matching in camouflaging cuttlefish](https://pmc.ncbi.nlm.nih.gov/articles/PMC10322717/), Nature 619, 122–128, DOI 10.1038/s41586-023-06259-2. El seguimiento del grado de expansión de cromatóforos en *Sepia officinalis* permite estudiar variaciones en el tiempo. Aquí representamos únicamente un estado estático.
- Barbosa et al. (2008), [Cuttlefish camouflage: the effects of substrate contrast and size in evoking uniform, mottle or disruptive body patterns](https://pubmed.ncbi.nlm.nih.gov/18395241/), Vision Research, DOI 10.1016/j.visres.2008.02.011. En fondos cuadriculados la influencia del tamaño dependió del contraste. En el editor escala y contraste son controles independientes.
- Hanlon et al. (2009), [Cephalopod dynamic camouflage: bridging the continuum between background matching and disruptive coloration](https://pmc.ncbi.nlm.nih.gov/articles/PMC2674088/), Philosophical Transactions B, DOI 10.1098/rstb.2008.0270. Distinguen tres tipos con variación interna y funciones que se solapan. Los usamos como puntos de partida combinables.

La distribución, los umbrales, el ruido, el solapamiento, los pigmentos y la forma son decisiones gráficas. No modelamos anatomía, percepción, respuesta neural ni un sustrato real.

## Recorrido del dato

En `app/lab/sepia/`, page.tsx declara la ruta y visual-lab.tsx mantiene controles y preferencias. config.ts reúne presets, rangos y validación del JSON v3 y migración de v1 y v2. engine.ts recibe solo datos y devuelve Chromatophore Cells con ocho puntos de control, centro, índice y activación. renderer.tsx cierra curvas cuadráticas entre puntos medios. export.ts clona el SVG, resuelve los primitivos a hex y elimina estilos de ajuste. PNG rasteriza ese mismo vector mediante Canvas 2D a resolución nativa. JSON conserva nombres de primitivos, por lo que la reproducción cromática depende de la versión de las foundations.

La semilla alimenta una mezcla de enteros de 32 bits. Se perturban posiciones por estratos según la proporción. El ruido de valores interpolado deforma las coordenadas y combina tres escalas. Un campo adicional abre canales e invierte regiones. La señal local gobierna expansión, presencia y opacidad. La orientación sigue otro campo. Se permiten solapamientos y recorte en los bordes. El área efectiva se limita a 1,25 megapíxeles antes de multiplicar por densidad, unas 4000 candidatas más el redondeo de filas. A gran resolución aumenta la separación. La vista se difiere con React y la exportación espera a que coincida con los controles.

- **Uniform** concentra la variación en pequeñas unidades de cobertura equilibrada.
- **Mottle** combina escalas y agrupación intensa para manchas editoriales.
- **Disruptive** intercala vacíos, regiones opuestas y una minoría de formas sobredimensionadas.
- **Structure** controla densidad (200–3200), radio en píxeles (2–48), irregularidad posicional y deformación.
- **Pattern** ajusta activación media, escala en píxeles (40–800), agrupación, contraste y Region breaks. Este último permite mezclar el campo de cortes sin cambiar de familia. Con agrupación cero se anula la influencia espacial sobre la activación.
- **Pigmentation** permite elegir pigmentos y fondo en Neutral, Sand, Sea, Terracota y Lime, ajustar intensidad y omitir el fondo. Inicio monocromático Neutral 900 sobre 50. Los controles relativos van de 0 a 100. La transparencia se ve sobre la superficie de trabajo.
- **Composition** acepta semillas enteras de 0 a 999999999 y lados de 128 a 4096 px. Los formatos 1:1, 4:5 y 16:9 proponen tamaños. Editar un lado activa Custom. El gráfico se recalcula.

## Pigmentación y compatibilidad

appearance.ts asigna de uno a seis pigmentos sin modificar la geometría. Random usa probabilidades relativas, Spatial aplica umbrales a un campo continuo cuya escala controla Color clustering y Activation aplica umbrales a la activación. Los pesos no representan superficie visible. Gradient interpola de izquierda a derecha con paradas equidistantes, sin pesos.

Los contornos permanecen definidos en la vista previa y las exportaciones. JSON v3 convierte el primer plano de v1 en un pigmento y descarta los ajustes de desenfoque de v2. Conserva la semilla, las formas, los colores y el fondo.

## Uso y límites

Pattern family conserva la semilla y los ajustes comunes. Cada familia recuerda su escala, agrupaci?n y cortes de regi?n mientras el editor est? abierto. Al visitarla por primera vez usa los tres valores del preset. La exportaci?n y el guardado local incluyen solo la variante activa. Cargar una configuraci?n inicia una nueva comparaci?n. Generate variation cambia solo la semilla. Reset to preset conserva dimensiones y semilla, y recupera parámetros y colores iniciales. En Configuration, Copy current JSON prepara una copia editable. Pegar JSON y usar Load JSON para restaurar. Save locally sobrescribe una única copia del navegador. Elegir SVG, PNG o JSON y pulsar Export. El JSON admite hasta 4096 caracteres. La semilla sola no conserva ajustes.

La interfaz inglesa usa Atkinson Hyperlegible, espaciado Tailwind, roles semánticos, Button, Input, Select, Textarea y rangos nativos con teclado. Las preferencias locales combinan High Contrast y Low Cognitive Load, y respetan reducción de movimiento. No se serializan. No hay equivalencia entre accesibilidad y familias gráficas ni evidencia de beneficio cognitivo por simplificar gráficos.

SVG permite editar trazados sin una dependencia nueva. Canvas como origen exigiría reconstruir vectores. WebGL y metaballs añadirían complejidad a la conversión y edición. Muchas rutas pueden ralentizar editores. Los extremos permiten saturación, baja visibilidad o composiciones vacías.

## Próxima exploración

Comparar semillas fijas en los tres formatos, evaluar recortes y espacio negativo junto a titulares, revisar tamaños pequeños y comprobar importación y edición en Figma. Investigar si las mezclas siguen siendo reconocibles en cubiertas, separadores y recursos editoriales. Evaluar con personas la comprensión de controles y alternativas textuales. Cualquier adaptación futura a un contexto de marca requiere reglas y validación propias.
