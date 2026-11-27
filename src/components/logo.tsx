import Image from "next/image";

import { cn } from "@/lib/utils";

type LogoProps = {
  /** `full`: ícono + «NUZLAB». `icon`: solo la lápida. */
  variant?: "full" | "icon";
  className?: string;
};

const SOURCES = {
  full: {
    light: "/brand/nuzlab-logo-light.svg",
    dark: "/brand/nuzlab-logo-dark.svg",
    width: 208,
    height: 48,
  },
  icon: {
    light: "/brand/nuzlab-icon-light.svg",
    dark: "/brand/nuzlab-icon-dark.svg",
    width: 48,
    height: 48,
  },
} as const;

/**
 * Logo de NuzLAB desde los SVG de public/brand/ (DESIGN.md §6). Muestra la
 * versión del tema activo: `-light` (tinta oscura) sobre fondo claro y `-dark`
 * (tinta clara) sobre fondo oscuro. El tamaño se fija con la altura
 * (`h-8`, `h-12`…); el ancho sigue la proporción.
 */
export function Logo({ variant = "full", className }: LogoProps) {
  const { light, dark, width, height } = SOURCES[variant];
  const base = cn("w-auto [image-rendering:pixelated]", className);

  return (
    <>
      <Image
        src={light}
        alt="NuzLAB"
        width={width}
        height={height}
        className={cn(base, "dark:hidden")}
      />
      <Image
        src={dark}
        alt="NuzLAB"
        width={width}
        height={height}
        className={cn(base, "hidden dark:block")}
      />
    </>
  );
}
