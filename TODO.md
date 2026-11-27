# TODO

Todo lo pendiente del proyecto, en **una sola lista**: lo que falta hacer y lo
que existe pero está mal. Va agrupado por tema, para trabajar de a un grupo.

**Cómo se usa.** Al hacer o arreglar algo de esta lista, en el **mismo commit**
se borra su entrada. No se tacha ni se marca como hecho: lo hecho ya queda en
el historial de git y en [CLAUDE.md](CLAUDE.md), y aquí solo vive lo que falta.
Si queda a medias, se reescribe la entrada con lo que queda. Lo que se
descubra roto y no se arregle en el momento se anota aquí, en su grupo, en vez
de perderse.

Cada entrada lleva qué es, por dónde empezar y cuándo se da por terminada.
El orden de los grupos es el orden de trabajo ([CONTEXT.md](CONTEXT.md),
«Prioridades»). **Solo Fase 1** hasta que esté lista.

---

## Decisiones que bloquean

### Idioma de la interfaz y de los nombres

CONTEXT.md lo deja pendiente: español, inglés o ambos, y en qué idioma van los
nombres de Pokémon, movimientos y objetos. Decide la forma de los datos (¿un
nombre o uno por idioma?) y si hace falta i18n desde el principio.

- **Por dónde empezar:** decisión del dueño del proyecto. PokeAPI trae los
  nombres en varios idiomas, así que guardar `es` y `en` cuesta poco.
- **Terminado cuando:** está escrito en CONTEXT.md y en CLAUDE.md §5.1.

### Sprites o íconos propios

Para mostrar a cada Pokémon en el panel de encuentros y en la run.

- **Por dónde empezar:** decisión del dueño del proyecto (CONTEXT.md, «Aviso
  legal»). Mientras tanto, la UI muestra nombre + número sin imagen.
- **Terminado cuando:** está escrito en CONTEXT.md y DESIGN.md.

## Fase 1 · Datos de FireRed

### Script de datos desde PokeAPI

Encuentros de FireRed por ubicación (Pokémon, método, niveles, probabilidad)
y los Pokémon que aparecen (número, nombre, tipos).

- **Por dónde empezar:** `scripts/data/` en TypeScript (lo corre Node), que
  baja de PokeAPI, filtra por `version = firered` y escribe JSON en
  `src/data/firered/`. Tipos y validación del JSON en `src/lib/`. Ver CLAUDE.md §5.9.
- **Terminado cuando:** `pnpm data:firered` regenera los archivos de forma
  reproducible y la app los importa sin red.

### Lista de ubicaciones de Kanto

Cada ruta, ciudad y cueva con un id estable (`kanto-route-1`…), que une mapa,
encuentros y capturas.

- **Por dónde empezar:** las `location-area` de PokeAPI para FireRed, más las
  ciudades sin encuentros. Decidir cómo se tratan las cuevas con varios pisos
  (¿una zona o varias?).
- **Terminado cuando:** hay un archivo con todas las ubicaciones de Kanto y
  cada encuentro apunta a una.

### Revisión manual de encuentros

Los encuentros definen las reglas del locke: hay que verificarlos contra
Bulbapedia / Serebii antes de darlos por buenos.

- **Por dónde empezar:** una lista de chequeo por ubicación (en `docs/` o en
  el mismo JSON con un campo `verified`); anotar diferencias.
- **Terminado cuando:** todas las ubicaciones de FireRed están revisadas.

## Fase 1 · La run

### Modelo de la run y guardado local

Run = juego, reglas, encuentros por ubicación (Pokémon, resultado, estado,
apodo, notas).

- **Por dónde empezar:** tipos y funciones puras en `src/lib/run/` con tests;
  `localStorage` con número de versión de formato (CLAUDE.md §5.10).
- **Terminado cuando:** la run sobrevive a recargar la página.

### Exportar e importar la run

- **Por dónde empezar:** descargar un `.json` y leerlo de vuelta, validado;
  si no es válido, avisar sin pisar lo guardado.
- **Terminado cuando:** una run exportada en un navegador se abre igual en otro.

### Reglas configurables

Muerte permanente y primer encuentro, activables por run; preparado para
sumar reglas después.

- **Por dónde empezar:** las reglas como datos (id, nombre, activa) en el
  modelo de la run; la de primer encuentro bloquea registrar un segundo
  encuentro en la misma zona.
- **Terminado cuando:** se eligen al crear la run y la app las respeta.

## Fase 1 · El mapa

### Dibujar el mapa de Kanto

Un SVG propio con formas simplificadas, una por zona, con el id de su
ubicación. Sin imágenes oficiales.

- **Por dónde empezar:** decidir el estilo (¿cuadrícula pixel, a tono con el
  logo?). Valorar un editor interno simple para dibujar las zonas
  (CONTEXT.md, «Mapas»).
- **Terminado cuando:** todas las ubicaciones de Kanto tienen su forma.

### Mapa interactivo con zoom y desplazamiento

- **Por dónde empezar:** componente cliente que muestra el SVG; zoom con
  rueda y pellizco, arrastre con mouse y dedo; zonas navegables con teclado.
- **Terminado cuando:** funciona en escritorio y en móvil.

### Panel de zona

Al hacer click en una zona: encuentros posibles en FireRed (Pokémon, método,
niveles, probabilidad) y el registro del primer encuentro (Pokémon, resultado
capturado / huyó / perdido, estado, apodo, notas).

- **Por dónde empezar:** `Sheet` de shadcn (lateral en escritorio, desde
  abajo en móvil).
- **Terminado cuando:** se registra y edita el encuentro de cualquier zona.

### Estado de la zona en el mapa

Cada zona muestra si no tiene encuentro, o el estado de su captura (vivo,
muerto, en caja, falló/huyó), con **ícono o patrón además del color**.

- **Por dónde empezar:** tokens de color de estado en `globals.css`
  (contraste AA en ambos temas) e ícono MDI por estado; documentarlos en
  DESIGN.md.
- **Terminado cuando:** se distinguen los estados sin ver colores.

## Diseño

### Tipografía

La fuente es Geist (de `create-next-app`), cargada con `next/font/google`.

- **Por dónde empezar:** una fuente pixel para títulos y cifras cortas y una
  sans legible para el texto, ambas con licencia libre. Cargarlas con
  `next/font/local`, con los archivos en `src/fonts/` y su licencia: así el
  build no depende de que Google responda. Documentarlo en DESIGN.md §3.
- **Terminado cuando:** DESIGN.md §3 deja de decir «pendiente» y no queda Geist.

### Tema claro y oscuro

Los tokens de `.dark` existen, pero nada activa la clase `dark`.

- **Por dónde empezar:** decidir el tema por defecto y si hay selector
  (DESIGN.md §2); si hay selector, un componente cliente que ponga la clase en
  `<html>` sin parpadeo al cargar.
- **Terminado cuando:** ambos temas se ven bien y la decisión está en DESIGN.md.

### Reemplazar la página provisoria

`src/app/page.tsx` solo muestra el logo y un botón deshabilitado.

- **Por dónde empezar:** cuando exista el mapa, la portada lleva a crear o
  continuar una run.
- **Terminado cuando:** la portada es la de la plataforma.

## Infraestructura

### Decidir el despliegue

`next.config.ts` está con la configuración por defecto (con servidor). Como
no hay servidor propio ni consultas en vivo (CONTEXT.md), lo natural es un
sitio estático.

- **Por dónde empezar:** probar `output: "export"` junto con
  `cacheComponents` (revisar la guía en `node_modules/next/dist/docs/`) y
  elegir hosting (Cloudflare Pages, Vercel…). Documentarlo en CLAUDE.md §2.
- **Terminado cuando:** hay un despliegue funcionando y documentado.

### CI en GitHub Actions

Los hooks de prek se pueden saltar en local; falta que algo los corra siempre.

- **Por dónde empezar:** `.github/workflows/ci.yml` con `pnpm/action-setup`,
  `pnpm install --frozen-lockfile`, `pnpm hooks` y `pnpm build`. Actions
  fijadas por SHA.
- **Terminado cuando:** cada push y PR corre el workflow y falla si algo falla.
