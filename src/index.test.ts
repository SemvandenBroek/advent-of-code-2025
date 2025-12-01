import { it, expect } from "vitest";
import { sum } from "./index.js";

it("should sum a and b correctly", () => {
  expect(sum(2, 3)).to.equal(5);
});
