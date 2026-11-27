# CLAUDE.md — cómo se programa nuz-lab

Convenciones de código para este repo. Si vas a escribir código aquí (persona o
agente), lee esto primero. Para lo visual, ver [DESIGN.md](DESIGN.md). Para lo
que falta, [TODO.md](TODO.md).

El objetivo de este archivo es que **un problema que ya se resolvió una vez se
resuelva igual la próxima vez**. Si resuelves algo de una forma nueva que vale
la pena repetir (un patrón, una utilidad, una decisión), anótalo aquí en el
mismo commit. Si una regla de aquí ya no sirve, se cambia aquí, no se ignora.

@CONTEXT.md

@AGENTS.md

---

## 1. Qué es

**NuzLAB**: plataforma web de fans para planificar y registrar runs de
Pokémon tipo *locke* (Nuzlocke y variantes). El foco del producto, las fases,
las reglas de datos y de marca están en **[CONTEXT.md](CONTEXT.md)**, que es
la fuente de verdad: si algo de aquí lo contradice, gana CONTEXT.md y se
corrige este archivo.

Lo que más condiciona el código:

- **Fases en orden.** Fase 1 = mapa de Kanto para **FireRed** con registro de
  encuentros. No se adelanta el team builder (Fase 2) ni las cajas (Fase 3).
- **Sin servidor propio por ahora.** La run vive en el navegador
  (`localStorage`) y se exporta/importa como archivo. Sin cuentas.
- **Datos de juego estáticos**, preparados en el repo y verificados; el
  navegador **nunca** consulta PokeAPI (ver §5.9).
- **Por juego, no por generación**: todo dato lleva la versión exacta.

---

## 2. Stack

| Capa | Herramienta |
|---|---|
| Gestor de paquetes y entorno | **pnpm 11** (`packageManager` en `package.json`). pnpm también trae Node: `devEngines.runtime` fija Node 24 y lo baja si falta (queda en `node_modules/.bin/node`) |
| Framework | **Next.js 16** · App Router · Turbopack · `cacheComponents` y `partialPrefetching` activos (los defaults de `create-next-app`) |
| UI | React 19 + TypeScript (`strict`) |
| Estilos | **Tailwind CSS v4**, configuración CSS-first en `src/app/globals.css` (**no** hay `tailwind.config.js`). Integrado con `@tailwindcss/turbopack` en `next.config.ts` (no hay PostCSS) |
| Componentes | **shadcn** (base Radix, preset `nova`, `components.json`). El código vive en `src/components/ui/` |
| Clases | `cn()` de `@/lib/utils` (paquete `cn`, sucesor de clsx + tailwind-merge) y `cva` para variantes |
| Iconos | **MDI** vía `@mdi/js` + nuestro `<Icon>` (`src/components/icon.tsx`). `lucide-react` está prohibido por lint |
| Tests | **Vitest** (`src/**/*.test.ts`) |
| Calidad | ESLint (flat config, reglas de Next), Prettier (+ plugin de Tailwind que ordena clases) |
| Hooks de git | **prek** (`@j178/prek`, devDependency; config en `prek.toml`). Sin Python |

**Sobre Next 16:** cambia APIs respecto de lo que se suele recordar (por eso
está `AGENTS.md`). Antes de usar una API de Next, leer su guía en
`node_modules/next/dist/docs/`. En particular, con Cache Components el dato
dinámico (cookies, headers, `fetch` sin caché) va dentro de `<Suspense>` o se
cachea con `"use cache"`: ver `01-app/01-getting-started/08-caching.md`.

---

## 3. Comandos

Requisitos en una máquina nueva: **git y pnpm**. Nada más (ni Python, ni nvm).

| Comando | Qué hace |
|---|---|
| `pnpm install` | Instala dependencias, baja Node 24 si hace falta y activa los hooks de prek |
| `pnpm dev` | Servidor de desarrollo |
| `pnpm build` / `pnpm start` | Build de producción y servirlo |
| `pnpm check` | **Lo que tiene que estar verde antes de un commit**: tipos + lint + formato + tests |
| `pnpm typecheck` | `next typegen && tsc --noEmit` |
| `pnpm lint` | ESLint |
| `pnpm format` / `pnpm format:check` | Prettier (escribir / solo revisar) |
| `pnpm test` / `pnpm test:watch` | Vitest |
| `pnpm hooks` | Todos los hooks de prek sobre todo el repo |
| `pnpm dlx shadcn@latest add <componente>` | Agregar un componente de shadcn (ver §5.3) |

---

## 4. Estructura

```
src/
  app/              Rutas (App Router). layout.tsx, page.tsx, globals.css (tokens)
  components/
    ui/             Componentes de shadcn (los genera la CLI)
    icon.tsx        Único componente de iconos
    logo.tsx        Logo de la marca (versión clara/oscura según tema)
    <feature>/      Componentes propios agrupados por funcionalidad
  hooks/            Hooks de React reutilizables (use-xxx.ts)
  lib/              Lógica pura y utilidades, cada una con su test al lado
  types/            Tipos compartidos entre varias features
public/             Estáticos (marca en public/brand/)
scripts/            Scripts del repo (install-hooks.mjs)
```

Regla de ubicación: si algo lo usa **una sola** feature, vive con esa feature.
Cuando lo usa una segunda, se sube a `components/`, `lib/` o `hooks/`.

---

## 5. Convenciones de código

### 5.1 Idioma y nombres

- **Código en inglés**: variables, funciones, componentes, archivos, rutas de
  carpetas, tipos.
- **Español** en comentarios, mensajes de commit y documentación.
- Textos de la interfaz: **por ahora en español**. El idioma definitivo (y el
  de los nombres de Pokémon, movimientos y objetos) está pendiente
  (CONTEXT.md, «Decisiones pendientes»; TODO.md, «Idioma de la interfaz»).
  Mientras tanto, no desperdigar textos largos que luego cueste traducir.
- Archivos en **kebab-case** (`user-card.tsx`, `use-media-query.ts`).
  Componentes en **PascalCase** (`UserCard`), hooks con `use` (`useMediaQuery`),
  constantes globales en `UPPER_SNAKE_CASE`.
- Exports **con nombre** (`export function UserCard`). `export default` solo
  donde Next lo exige (`page.tsx`, `layout.tsx`, etc.).

### 5.2 Componentes de React

- **Server Components por defecto.** `"use client"` solo en el componente
  hoja que necesita estado, efectos o eventos, nunca en un layout o página
  entera por comodidad.
- Props tipadas con `type` (no `interface`), y para envolver un elemento HTML
  se extiende `ComponentProps<"button">` en vez de redefinir props.
- Clases siempre con `cn()` (nunca concatenando strings) y, si el componente
  acepta `className`, se mezcla al final: `cn("base", className)`.
- Variantes visuales con `cva`, como hace `src/components/ui/button.tsx`.

### 5.3 shadcn

- Un componente de shadcn se agrega **con la CLI**
  (`pnpm dlx shadcn@latest add dialog`), no se copia a mano desde la web.
- Después de agregarlo: (1) reemplazar sus iconos de `lucide-react` por
  `<Icon>` + `@mdi/js` (la CLI los trae aunque el lint los prohíba);
  (2) `pnpm format`; (3) `pnpm check`.
- Los archivos de `src/components/ui/` se pueden ajustar al diseño, pero el
  ajuste se anota en DESIGN.md. Para una variante nueva, se agrega al `cva`
  existente en vez de crear un componente paralelo.
- Antes de crear un componente propio, mirar si shadcn ya lo tiene
  (`pnpm dlx shadcn@latest search`).

### 5.4 Iconos

- **Solo MDI y solo vía `<Icon>`**:
  `import { mdiPlus } from "@mdi/js"` → `<Icon path={mdiPlus} />`.
  Buscador: <https://pictogrammers.com/library/mdi/>.
- Decorativo por defecto (`aria-hidden`). Si el icono es lo único que hay en
  un botón, el botón lleva `aria-label`; si el icono informa algo por sí
  solo, se le pasa `title`.
- Dentro de `Button`, el botón fija el tamaño; con texto, marcar el icono con
  `data-icon="inline-start"` o `"inline-end"` para que ajuste el padding.
- Si un icono no existe en MDI, la excepción se discute y se anota en
  DESIGN.md antes de traer otra librería.

### 5.5 Estilos

- Colores, radios y tipografías **solo por tokens** (`bg-primary`,
  `text-muted-foreground`, `rounded-lg`). Nada de hex, `oklch()` ni valores
  arbitrarios (`bg-[#123456]`) en los componentes: si falta un token, se
  agrega en `globals.css` y se documenta en DESIGN.md.
- El orden de las clases lo pone Prettier: no se ordena a mano.

### 5.6 TypeScript

- `strict` siempre. `any` prohibido (lint): usar `unknown` y estrechar.
- Datos que vienen de afuera (APIs, `localStorage`, formularios) se validan
  en el borde antes de usarlos; adentro se confía en los tipos.
- Importar con el alias `@/` (`@/lib/utils`), no con rutas `../../`.

### 5.7 Lógica y tests

- La lógica que no depende de React va en `src/lib/` como funciones puras, y
  **cada archivo de `lib/` tiene su test al lado** (`foo.ts` → `foo.test.ts`).
- Un bug arreglado lleva un test que lo habría atrapado.
- Los componentes no hacen cálculos complejos: llaman a funciones de `lib/`.

### 5.8 Dependencias

- Antes de agregar una dependencia, ver si lo que hay ya lo resuelve.
- `pnpm-workspace.yaml` bloquea versiones publicadas hace menos de un día
  (`minimumReleaseAge`) y exige permiso explícito para scripts de instalación
  (`allowBuilds`). Una dependencia que pide build se revisa y su decisión se
  comenta en ese archivo.

### 5.9 Datos de juego

Las reglas del locke dependen de los datos (sobre todo de los encuentros), así
que un dato malo es un bug de producto.

- **Nunca inventar** movimientos, encuentros, niveles, probabilidades ni
  estadísticas, ni completarlos «de memoria». Si falta un dato, se deja vacío
  y se dice (en la UI y en TODO.md).
- Fuente: **PokeAPI**, contrastada con Bulbapedia / Serebii. Los encuentros de
  FireRed se revisan a mano antes de darlos por buenos.
- Los datos se descargan y transforman **en el repo** (un script) y se
  guardan como archivos estáticos versionados; la app los importa. El
  navegador del usuario no llama a PokeAPI.
- Todo dato de juego lleva su **versión** (`firered`, `leafgreen`…), aunque
  hoy haya un solo juego.
- Las **ubicaciones** del juego tienen un id estable, y ese id es el que une
  zona del mapa ↔ encuentros ↔ capturas de la run. No se renombra a la
  ligera: rompería runs guardadas.

### 5.10 Datos del usuario (la run)

- La run guardada y el archivo exportado llevan un **número de versión de
  formato**. Al cambiar la forma de los datos, se sube la versión y se escribe
  la migración desde la anterior: una run vieja nunca deja de abrir.
- Lo que se lee de `localStorage` o de un archivo importado se valida antes de
  usarse (§5.6); si no es válido, se avisa y no se pisa lo guardado.

### 5.11 Marca y aviso legal

- El nombre se escribe **NuzLAB** en textos y `nuzlab` en URLs, ids y repos.
- No usar «Pokémon», «Poké-» ni «Dex» en el nombre, el dominio ni el logo.
- No usar imágenes, mapas, personajes ni logos oficiales. Los mapas los
  dibujamos nosotros. Los sprites oficiales están en duda (CONTEXT.md).
- El aviso de proyecto de fans va en el pie de **todas** las páginas
  (`src/components/fan-disclaimer.tsx`, montado en `layout.tsx`).

---

## 6. Flujo de trabajo

1. **Antes de empezar**, mirar [TODO.md](TODO.md): si la tarea está anotada,
   seguir lo que dice su entrada.
2. **Al terminar** algo de TODO.md, su entrada **se borra en el mismo commit**
   (no se tacha: lo hecho queda en git). Si queda a medias, se reescribe con
   lo que falta.
3. Lo que se descubra roto y no se arregle en el momento se anota en
   TODO.md, en su grupo, en vez de perderse.
4. Una decisión nueva de código va a este archivo; una visual, a
   [DESIGN.md](DESIGN.md). Siempre en el mismo commit que el cambio.
5. `pnpm check` en verde. Los hooks de prek corren solos en cada commit; **no
   se saltan con `--no-verify`**: si un hook falla, se arregla la causa.
6. Commits pequeños, en español y en imperativo
   («Agrega el selector de tema»), en una rama, no directo en `main`.

---

## 7. Qué NO hacer

- Iconos de otra librería, o un `<svg>` pegado a mano en un componente.
- Colores o tamaños sueltos en vez de tokens.
- Reescribir a mano un componente que shadcn ya trae.
- `"use client"` en páginas o layouts completos.
- `any`, `@ts-ignore` o desactivar reglas de lint para que algo pase.
- `dangerouslySetInnerHTML` (prohibido por lint).
- Duplicar una utilidad que ya existe en `src/lib/` (buscar antes).
- Inventar datos de juego o consultar PokeAPI desde el navegador.
- Adelantar trabajo de la Fase 2 o 3 mientras la Fase 1 no esté lista.
- Dejar una entrada de TODO.md hecha sin borrar.

---

## 8. Estado actual

- Base montada: Next 16 + Tailwind v4 + shadcn (`button`) + `<Icon>` MDI +
  prek + Vitest + ESLint/Prettier.
- Marca aplicada: paleta en `globals.css`, logo (`<Logo>`, archivos en
  `public/brand/`), favicon adaptable (`src/app/icon.svg`) y aviso legal en
  el pie.
- `src/app/page.tsx` es una página provisoria con el logo.
- Fase 1 sin empezar: el orden de trabajo está en TODO.md.
