import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

type IconProps = Omit<ComponentProps<"svg">, "children" | "viewBox"> & {
  /** Path SVG de `@mdi/js`, p. ej. `mdiHome`. */
  path: string;
  /**
   * Texto accesible. Sin `title` el icono es decorativo (`aria-hidden`): el
   * texto lo pone el control que lo envuelve (botón con texto o `aria-label`).
   */
  title?: string;
};

/**
 * Único punto de entrada para iconos (MDI). Toma el color del texto
 * (`currentColor`) y el tamaño de las clases `size-*`; por defecto `size-5`
 * (20 px). Dentro de un `Button` de shadcn el botón ya fija el tamaño.
 *
 *   import { mdiPlus } from "@mdi/js";
 *   <Icon path={mdiPlus} />
 */
export function Icon({ path, title, className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      data-slot="icon"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
      className={cn("size-5 shrink-0", className)}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      <path d={path} />
    </svg>
  );
}
