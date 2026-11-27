# DESIGN.md — cómo se ve nuz-lab

Las decisiones visuales del proyecto: paleta, tipografía, iconos, estilo de los
componentes. Para el código, ver [CLAUDE.md](CLAUDE.md).

Toda decisión visual nueva (un token, una variante, un ajuste a un componente
de shadcn) se anota aquí **en el mismo commit** que la introduce. Si algo de
este documento cambia, se cambia aquí primero.

---

## 1. Principios

Salen de CONTEXT.md («Marca» y Fase 1). Cuando haya dudas, deciden estos:

1. **Retro de videojuego, para jugadores.** Pixel art, bordes nítidos, la
   paleta verde de pasto sobre tinta. Nunca un aspecto médico o clínico
   (nada de blancos fríos, azules de hospital ni «laboratorio de bata»).
2. **El estado de la run se lee de un vistazo.** Vivo, muerto, en caja,
   huyó: cada estado con ícono o patrón **además** del color, en el mapa y en
   las listas.
3. **Hecho por nosotros.** Mapas, íconos y formas propios; nada de material
   oficial de la franquicia.

---

## 2. Color

### Cómo se usan los tokens

Los colores viven **solo** en `src/app/globals.css`, como variables CSS en
`oklch`: `:root` es el tema claro y `.dark` el oscuro. `@theme inline` las
expone a Tailwind, así que en los componentes se usan por nombre
(`bg-primary`, `text-muted-foreground`, `border-border`), nunca con valores
sueltos.

Los nombres son los de shadcn, y cada uno tiene su pareja de texto:

| Token | Para qué |
|---|---|
| `background` / `foreground` | Fondo de la página y texto principal |
| `card` / `card-foreground` | Superficies elevadas (tarjetas, paneles) |
| `popover` / `popover-foreground` | Menús, tooltips, diálogos |
| `primary` / `primary-foreground` | Acción principal, marca |
| `secondary` / `secondary-foreground` | Acciones secundarias |
| `muted` / `muted-foreground` | Fondos suaves y texto de apoyo |
| `accent` / `accent-foreground` | Hover y elementos resaltados |
| `destructive` | Errores y acciones que borran |
| `border`, `input`, `ring` | Bordes, campos, anillo de foco |
| `chart-1` … `chart-5` | Series de gráficos |

Si hace falta un color que no está (p. ej. `success`, `warning`), se agrega
la pareja en `:root` y `.dark`, se expone en `@theme inline` y se documenta
en esta tabla.

### Paleta de la marca

Derivada de los colores del logo: **tinta** y **pasto**, cada uno en una
versión para fondo claro y otra para fondo oscuro. Los neutros son grises con
el mismo matiz verdoso (≈ 130° en oklch), nunca grises puros.

| Rol | Claro | Oscuro |
|---|---|---|
| Tinta (`foreground`) | `#1C1F1A` | `#E8EDDF` |
| Pasto (`primary`, `ring`) | `#4D7C0F` | `#A3E635` |
| Texto sobre pasto (`primary-foreground`) | `#F4F7EE` | `#1C1F1A` |
| Fondo (`background`) | `#F4F7EE` papel | `#1C1F1A` |
| Superficie (`card`, `popover`) | `#FBFCF8` | `#262A23` |
| Suave (`secondary`, `muted`, `accent`) | `#E8EDDF` | `#2F342B` |
| Texto de apoyo (`muted-foreground`) | `#5C6356` | `#9AA392` |
| Bordes (`border`, `input`) | `#C9D1BD` | `#3A4035` |
| Error (`destructive`) | `#B91C1C` | `#F87171` |

Contrastes comprobados (WCAG): tinta sobre fondo 14:1; pasto sobre fondo
claro 4.6:1 y en oscuro 11:1; texto de apoyo ≥ 5.2:1 en ambos temas; error
≥ 5.3:1. **Ojo:** el pasto claro `#4D7C0F` sobre `#E8EDDF` da 4.2:1, que no
alcanza para texto normal: texto verde va sobre `background` o `card`, no
sobre `muted`.

Los colores de los **estados de captura** (vivo, muerto, en caja, huyó) aún
no están definidos: se agregan como tokens propios con la Fase 1 (TODO.md).

### Tema claro y oscuro

Los dos temas están definidos. Hoy se ve siempre el claro, porque nada pone
la clase `dark`; falta decidir el por defecto y si hay selector (TODO.md,
«Tema claro y oscuro»).

---

## 3. Tipografía

> **Pendiente.** Provisoria: Geist (sans) y Geist Mono, de `create-next-app`.
> Para ir con la marca retro, la idea es una fuente pixel solo para títulos y
> cifras cortas, y una sans legible para el texto (TODO.md, «Tipografía»).

Tokens: `font-sans` (texto), `font-heading` (títulos; hoy igual a sans) y
`font-mono` (código, cifras tabulares).

---

## 4. Forma y espacio

- **Radios:** derivan de `--radius` (0.625rem) en `globals.css`
  (`rounded-sm` … `rounded-4xl`). Botones y campos usan `rounded-lg`.
- **Espaciado:** la escala de Tailwind (múltiplos de 4 px). Nada de valores
  arbitrarios.
- **Layout:** pendiente (ancho máximo de contenido, breakpoints usados).

---

## 5. Iconos

- **Librería:** [Material Design Icons](https://pictogrammers.com/library/mdi/)
  (`@mdi/js`, licencia Apache-2.0), siempre a través de `<Icon>`
  (`src/components/icon.tsx`). Ninguna otra librería de iconos.
- **Variante:** preferir la versión `-outline` cuando existe, para un trazo
  homogéneo; la rellena se reserva para estados activos o seleccionados.
- **Tamaños:** 16 px (`size-4`) dentro de botones y texto chico, 20 px
  (`size-5`, el por defecto de `<Icon>`) en general, 24 px (`size-6`) en
  navegación y encabezados.
- **Color:** heredan el del texto (`currentColor`); se colorean con clases de
  texto (`text-primary`).
- **Accesibilidad:** decorativos por defecto; botón de solo icono con
  `aria-label` (ver CLAUDE.md §5.4).
- **Excepciones:** ninguna por ahora. Si un icono no existe en MDI, se anota
  aquí cuál, por qué y de dónde sale.

---

## 6. Logo y marca

**Nombre:** NuzLAB en textos; `nuzlab` en URLs y archivos. El logo es una
**lápida con pasto** en pixel art, más el wordmark «NUZLAB» con «LAB» en
color pasto.

Archivos en `public/brand/` (son la fuente; no se redibujan en código):

| Archivo | Qué es | Sobre qué fondo |
|---|---|---|
| `nuzlab-logo-light.svg` | Ícono + wordmark, 208×48 | Claro (tinta oscura) |
| `nuzlab-logo-dark.svg` | Ícono + wordmark, 208×48 | Oscuro (tinta clara) |
| `nuzlab-icon-light.svg` | Solo la lápida, 48×48 | Claro |
| `nuzlab-icon-dark.svg` | Solo la lápida, 48×48 | Oscuro |

- En la app se usa **`<Logo>`** (`src/components/logo.tsx`), que elige la
  versión según el tema. Tamaño por altura (`h-8`, `h-12`).
- **Escala entera:** es pixel art; se muestra a alturas que sean múltiplos
  de su cuadrícula para que no se deforme (el logo completo: 24, 48, 96 px;
  el ícono: 16, 32, 48 px). Siempre con `image-rendering: pixelated`.
- **Favicon:** `src/app/icon.svg`, el ícono con un `@media
  (prefers-color-scheme)` interno para verse bien en pestañas claras y
  oscuras. Si cambian los colores del logo, se cambian también ahí.
- No se recolorea, no se estira, no se le agregan sombras ni contornos.

---

## 7. Componentes

Base: **shadcn**, base Radix, preset `nova` (`components.json`). Los
componentes se agregan con la CLI y se usan tal como vienen, salvo los
ajustes anotados aquí.

### Botones (`ui/button.tsx`)

| Variante | Uso |
|---|---|
| `default` | La acción principal de la vista. Una por zona |
| `outline` | Acciones secundarias |
| `secondary` | Acciones terciarias o dentro de superficies |
| `ghost` | Barras de herramientas, acciones de fila |
| `destructive` | Borrar, salir sin guardar |
| `link` | Acciones que se leen como enlace |

Tamaños: `default` (32 px de alto), `sm`, `xs`, `lg`, y `icon*` para botones
de solo icono. El cursor de mano en botones está activado (`--pointer` en la
inicialización de shadcn).

### Ajustes a componentes de shadcn

Ninguno todavía.

---

## 8. Estados e interacción

- **Foco:** siempre visible, con el anillo `ring` (`focus-visible:ring-3`),
  como trae shadcn. No se quita nunca el outline sin reemplazo.
- **Deshabilitado:** `opacity-50` y sin eventos.
- **Error:** `aria-invalid` en el campo; shadcn lo pinta con `destructive`.
- **Movimiento:** `tw-animate-css` para entradas y salidas; respetar
  `prefers-reduced-motion` en animaciones propias.

---

## 9. Accesibilidad

- Contraste **WCAG AA** como mínimo: 4.5:1 en texto normal, 3:1 en texto
  grande y en bordes de controles. Se comprueba en ambos temas al definir la
  paleta.
- Todo control usable con teclado; el orden de foco sigue el visual.
- `lang="es"` en `<html>`.
- Imágenes con `alt` (vacío si son decorativas).

---

## 10. Escribir en la interfaz

- Español, tuteo y frases cortas.
- Botones con verbos («Guardar», «Crear proyecto»), no «OK» ni «Aceptar».
- Mayúscula solo al inicio, no en Cada Palabra.
