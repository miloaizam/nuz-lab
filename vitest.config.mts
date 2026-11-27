import path from "node:path";
import { defineConfig } from "vitest/config";

// Tests unitarios de lógica pura: van al lado del archivo que prueban
// (src/lib/foo.ts -> src/lib/foo.test.ts).
export default defineConfig({
  resolve: {
    alias: { "@": path.resolve(import.meta.dirname, "src") },
  },
  test: {
    include: ["src/**/*.test.{ts,tsx}"],
  },
});
