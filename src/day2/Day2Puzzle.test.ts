import { describe, expect, it } from "vitest";
import { Day2Puzzle } from "./Day2Puzzle.js";
import fs from "node:fs";

describe("Day2Puzzle", () => {
  describe("solution", () => {
    it("should return the correct amount for test input", () => {
      const puzzle = new Day2Puzzle();
      const solution = puzzle.solution("11-22");

      expect(solution).to.equal(11 + 22);
    });

    it("should return the correct amount for example input", () => {
      const exampleInput = [
        "11-22,95-115,998-1012,1188511880-1188511890,222220-222224,",
        "1698522-1698528,446443-446449,38593856-38593862,565653-565659,",
        "824824821-824824827,2121212118-2121212124",
      ];

      const puzzle = new Day2Puzzle();
      const solution = puzzle.solution(exampleInput.join());

      expect(solution).to.equal(1227775554);
    });

    it("should return the correct amount for actual input", () => {
      const actualInput = fs.readFileSync("./src/day2/input.txt", "utf8");

      const puzzle = new Day2Puzzle();
      const solution = puzzle.solution(actualInput);

      expect(solution).to.equal(26255179562);
    });
  });

  describe("isValidId", () => {
    it("should return true for 101", () => {
      const puzzle = new Day2Puzzle();

      expect(puzzle.isValidId(101)).to.equal(true);
    });

    it("should return true for 111", () => {
      const puzzle = new Day2Puzzle();

      expect(puzzle.isValidId(111)).to.equal(true);
    });

    it("should return false for 11", () => {
      const puzzle = new Day2Puzzle();

      expect(puzzle.isValidId(11)).to.equal(false);
    });

    it("should return true for 12", () => {
      const puzzle = new Day2Puzzle();

      expect(puzzle.isValidId(12)).to.equal(true);
    });

    it("should return true for 13", () => {
      const puzzle = new Day2Puzzle();

      expect(puzzle.isValidId(13)).to.equal(true);
    });

    it("should return false for 22", () => {
      const puzzle = new Day2Puzzle();

      expect(puzzle.isValidId(22)).to.equal(false);
    });
  });
});
