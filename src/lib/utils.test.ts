import { describe, expect, it } from "vitest";

import { cn } from "./utils";

describe("cn", () => {
  it("une clases y descarta valores falsos", () => {
    expect(cn("px-2", false, undefined, "py-1")).toBe("px-2 py-1");
  });

  it("la última clase de Tailwind en conflicto gana", () => {
    expect(cn("px-2", "px-4")).toBe("px-4");
  });
});
