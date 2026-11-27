# NuzLAB

Plataforma web de fans (no afiliada a Nintendo, Game Freak ni The Pokémon Company) para **planificar y llevar el registro de runs de Pokémon, con foco en los "lockes"** (Nuzlocke y sus variantes). Junta en un solo lugar tres cosas que hoy están repartidas en varias herramientas:

1. **Mapas interactivos por región**, donde se marca en qué ruta se capturó cada Pokémon y en qué estado quedó.
2. **Un team builder**, para armar el set de cada Pokémon (movimientos, habilidad, objeto, naturaleza, EVs, IVs).
3. **Cajas de Pokémon**, para guardar y organizar todo lo capturado durante la run.

> Este documento es el contexto del proyecto. Si algo no está definido aquí, pregunta antes de asumir.

## Qué es un locke

Un **Nuzlocke** es un reto autoimpuesto para jugar los juegos de Pokémon con más dificultad. Las reglas base:

1. **Muerte permanente:** si un Pokémon se debilita, se considera caído y no se vuelve a usar.
2. **Primer encuentro:** solo se puede capturar el primer Pokémon que aparece en cada ruta o zona. Si huye o se debilita, esa zona se pierde.

Se suelen sumar reglas extra (apodos obligatorios, tope de nivel, no usar objetos de curación en batalla) y hay variantes ("-locke"): Hardlocke, Soul Link, Randomlocke, Monolocke, Egglocke, Wonderlocke, entre otras. Las reglas de cada run deben poder configurarse, empezando por las dos base.

## Por qué existe

Los team builders actuales están pensados para equipos de 6 y para combate competitivo. En una run de locke se necesita otra cosa: registrar **qué se capturó en cada ruta**, llevar la cuenta de **quién sigue vivo y quién cayó**, y poder armar sets para **todos los Pokémon que se acumulan**, no solo para seis. Además, los datos importan **por juego específico**, no solo por generación: lo que aparece y lo que se puede aprender en FireRed no es igual que en otro juego de la misma generación.

## Prioridades

El orden de trabajo es este:

### Fase 1: mapas para lockes (primero)

Es lo que se construye primero y lo que define el producto.

- **Primer y único juego de esta fase: Pokémon Rojo Fuego (FireRed)**, región de Kanto.
- Mapa interactivo de Kanto con **cada ruta, ciudad y cueva como zona clickeable**.
- Al hacer click en una zona se abre un panel con los **encuentros posibles en FireRed** en esa zona: qué Pokémon, en qué método (hierba, surf, pesca, cueva, etc.), rango de niveles y probabilidad.
- Desde ese panel se **registra el resultado del primer encuentro** de la zona: qué Pokémon apareció y si se capturó, huyó o se perdió.
- Cada captura tiene un **estado**: vivo, muerto, en caja, o falló/huyó.
- La zona refleja visualmente su estado en el mapa, sin depender solo del color (con ícono o patrón, por accesibilidad).
- Cada captura admite **apodo** y anotaciones.
- Zoom y desplazamiento del mapa, también en móvil.
- La run se **guarda en el navegador** y se puede **exportar e importar** como archivo, para respaldar o pasar de un dispositivo a otro.
- Reglas configurables por run, partiendo de las dos base (muerte permanente y primer encuentro).

Fuera de alcance en esta fase: el team builder y las cajas.

### Fase 2: team builder

- Para cada Pokémon de la run se arma un **set completo**: movimientos, habilidad, objeto, naturaleza, EVs, IVs, nivel y apodo.
- Solo se ofrecen **movimientos, habilidades y objetos legales en el juego elegido**.
- **No hay tope de 6**: se puede armar el set de tantos Pokémon como se quiera. Un "equipo" de 6 es una vista, no una restricción.
- Se conecta con la Fase 1: los Pokémon capturados en el mapa aparecen directamente para armarles el set.
- Vista de equipo de 6 con análisis de debilidades y cobertura de tipos, para decidir a quién llevar.

### Fase 3: cajas de Pokémon

- Cajas para **guardar y organizar** todos los Pokémon capturados: los que están en el equipo, los que están en reserva y los que cayeron.
- Mover Pokémon entre equipo y cajas, y marcar bajas con su historial (dónde se capturó, cómo cayó).
- Búsqueda y filtros por estado, tipo o ruta de captura.

### Después

- Más juegos y regiones (otras generaciones), variantes de locke con reglas propias (por ejemplo Soul Link con dos jugadores), compartir runs por enlace, y cuentas con sincronización solo si hacen falta.

## Datos

- La información de Pokémon, movimientos, habilidades, objetos y encuentros se obtiene de **PokeAPI** y se verifica contra fuentes de referencia como Bulbapedia y Serebii.
- Los datos deben ser **por juego**: la legalidad de movimientos y los encuentros se filtran por la versión exacta (FireRed y LeafGreen comparten generación pero no todo).
- Los encuentros son la parte más delicada, porque las reglas del locke dependen de ellos. Hay que revisarlos a mano para FireRed antes de darlos por buenos.
- La app **no consulta PokeAPI en tiempo real** desde el navegador del usuario.
- No inventar datos de juego (movimientos, encuentros, estadísticas). Si falta un dato, decirlo.

## Mapas

- Un mapa por región, **dibujado por nosotros** con formas simplificadas por zona. **No se usan imágenes oficiales de mapas** de Nintendo.
- Cada zona del mapa corresponde a una ubicación del juego, y esa correspondencia es la base del registro de capturas.
- Se considera un pequeño editor interno para dibujar las zonas más rápido.

## Marca

- **Nombre:** NuzLAB. Todo junto, sin guion. En URLs, dominios y repositorios se escribe `nuzlab`, en minúsculas.
- En el nombre, el dominio y el logo **no se usan** "Pokémon", "Poké-" ni "Dex".
- La identidad es retro de videojuego y pensada para jugadores de Pokémon. Debe evitar un aspecto médico o clínico.
- **Logo:** una lápida con pasto en pixel art y el wordmark «NUZLAB». Colores: tinta y verde pasto (detalle en [DESIGN.md](DESIGN.md)). Archivos en `public/brand/`.
- No se usan diseños, personajes ni logos oficiales de la franquicia.

## Aviso legal

- Mostrar un aviso visible: "Proyecto de fans, no afiliado a Nintendo, Game Freak ni The Pokémon Company".
- Los nombres y datos de Pokémon son marcas y contenido de terceros. Los sprites e imágenes oficiales son material de Nintendo: evitarlos en el sitio público o tratarlos con cuidado.

## Decisiones pendientes

- Idioma de la interfaz (español, inglés o ambos) y de los nombres de Pokémon, movimientos y objetos.
- Si se usarán sprites o se reemplazarán por íconos propios.
- Dominio y cuentas en redes.
- Qué variantes de locke y qué reglas extra entran después de las dos base.

## Convenciones para Claude

- Responde en español. Los nombres de código y de archivos van en inglés.
- Respeta el orden de las fases: no adelantes el team builder ni las cajas mientras la Fase 1 no esté lista.
- Ante la duda sobre una regla de locke o un dato de FireRed, pregunta o verifica en vez de suponer.
- Cómo se programa: [CLAUDE.md](CLAUDE.md). Cómo se ve: [DESIGN.md](DESIGN.md). Qué falta: [TODO.md](TODO.md). Cuando se tome una de las «Decisiones pendientes», se mueve de esa lista a la sección que corresponda de este documento.
