import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // Nunca se inyecta HTML crudo: el texto se renderiza siempre como texto.
      "react/no-danger": "error",
      "@typescript-eslint/no-explicit-any": "error",
      // Los iconos son solo MDI, vía <Icon> (ver CLAUDE.md §5 y DESIGN.md).
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "lucide-react",
              message: "Usa <Icon> de @/components/icon con @mdi/js.",
            },
            {
              name: "@mdi/react",
              message: "Usa <Icon> de @/components/icon con @mdi/js.",
            },
          ],
        },
      ],
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "coverage/**", "next-env.d.ts"]),
]);

export default eslintConfig;
