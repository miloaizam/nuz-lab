import { mdiMapMarkerPath } from "@mdi/js";

import { Icon } from "@/components/icon";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";

// Página provisoria: muestra la marca y comprueba que shadcn, MDI y los
// tokens funcionan juntos. Se reemplaza con el mapa de la Fase 1 (TODO.md).
export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 p-8 text-center">
      <Logo className="h-12" />
      <p className="max-w-md text-muted-foreground">
        Planifica y registra tus runs de Nuzlocke. Primera parada: el mapa de Kanto en
        Rojo Fuego.
      </p>
      <Button disabled>
        <Icon path={mdiMapMarkerPath} data-icon="inline-start" />
        Empezar una run
      </Button>
    </main>
  );
}
