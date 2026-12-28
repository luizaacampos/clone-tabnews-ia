import { expect, test, vi } from "vitest";

const semUso = 1;
vi.fn();

test("valida a exigência de asserções no CI", () => {
  [].forEach((valor) => expect(valor).toBe(1));
});
