import { describe, expect, it } from "vitest";
import fs from "node:fs";
import { Day1Puzzle } from "./Day1Puzzle.js";

describe("Day1Puzzle", () => {
  describe("solution", () => {
    it("should return the correct amount of 0 encountered for example input", () => {
      const exampleInput = [
        "L68",
        "L30",
        "R48",
        "L5",
        "R60",
        "L55",
        "L1",
        "L99",
        "R14",
        "L82",
      ];

      const puzzle = new Day1Puzzle(exampleInput.join("\n"));
      const solution = puzzle.solution();

      expect(solution.totalZeroes).to.equal(3);
    });

    it("should return the correct amount of 0 encountered for actual input", () => {
      const actualInput = fs.readFileSync("./src/day1/input.txt", "utf8");

      const puzzle = new Day1Puzzle(actualInput);
      const solution = puzzle.solution();

      expect(solution.totalZeroes).to.equal(1120);
    });
  });
});
