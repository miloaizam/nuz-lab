// Activa los hooks de git con prek al hacer `pnpm install` (script `prepare`).
//
// El shim llama a `pnpm exec prek` y no a la ruta del binario dentro de
// node_modules/.pnpm: esa ruta lleva la versión y se rompe al actualizar prek.
//
// No falla nunca: un install no se rompe porque falten los hooks. En CI y
// fuera de un clon de git no hay nada que instalar.

import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

if (process.env.CI || !existsSync(path.join(ROOT, ".git"))) process.exit(0);

try {
  execFileSync(
    "pnpm",
    ["exec", "prek", "install", "--force", "--hook-command", "pnpm exec prek"],
    { cwd: ROOT, stdio: "inherit" },
  );
} catch {
  console.log("hooks: `pnpm exec prek install` falló; córrelo a mano para ver por qué.");
}
