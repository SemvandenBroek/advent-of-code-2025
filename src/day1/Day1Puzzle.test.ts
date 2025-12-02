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

      const puzzle = new Day1Puzzle();
      const solution = puzzle.solution(exampleInput.join("\n"));

      expect(solution.totalZeroes).to.equal(3);
    });

    it("should return the correct amount of 0 encountered for actual input", () => {
      const actualInput = fs.readFileSync("./src/day1/input.txt", "utf8");

      const puzzle = new Day1Puzzle();
      const solution = puzzle.solution(actualInput);

      expect(solution.totalZeroes).to.equal(1120);
    });

    it("should return the correct amount of 0 encountered for test input for method 0x434C49434B", () => {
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

      const puzzle = new Day1Puzzle();
      const solution = puzzle.solution(exampleInput.join("\n"));

      expect(solution.method0x434C49434BZeroes).to.equal(6);
    });
  });

  describe("rotationPassesZeroAmount", () => {
    it.each<{
      name: string;
      rotation: { steps: number; direction: "L" | "R" };
      expectedZeroCount: number;
      finalDialPosition: number;
    }>([
      {
        name: "Left",
        rotation: { steps: 49, direction: "L" },
        expectedZeroCount: 0,
        finalDialPosition: 1,
      },
      {
        name: "Right",
        rotation: { steps: 49, direction: "R" },
        expectedZeroCount: 0,
        finalDialPosition: 99,
      },
      {
        name: "Left",
        rotation: { steps: 50, direction: "L" },
        expectedZeroCount: 1,
        finalDialPosition: 0,
      },
      {
        name: "Right",
        rotation: { steps: 50, direction: "R" },
        expectedZeroCount: 1,
        finalDialPosition: 0,
      },
      {
        name: "Left",
        rotation: { steps: 150, direction: "L" },
        expectedZeroCount: 2,
        finalDialPosition: 0,
      },
      {
        name: "Right",
        rotation: { steps: 150, direction: "R" },
        expectedZeroCount: 2,
        finalDialPosition: 0,
      },
    ])(
      "should pass 0 a total amount of $expectedZeroCount times for a $name rotation of $rotation.steps steps",
      ({ rotation, expectedZeroCount, finalDialPosition }) => {
        const puzzle = new Day1Puzzle();

        const result = puzzle.rotationPassesZeroAmount(rotation);

        expect(result).toEqual(expectedZeroCount);
        expect(puzzle.currentDialPosition).toEqual(finalDialPosition);
      },
    );
  });

  describe("rotateLeft", () => {
    it("should rotate left correctly", () => {
      const puzzle = new Day1Puzzle();
      puzzle.rotateLeft(50);
      expect(puzzle.currentDialPosition).to.equal(0);
    });

    it("should rotate left correctly with one overflow", () => {
      const puzzle = new Day1Puzzle();
      puzzle.rotateLeft(51);
      expect(puzzle.currentDialPosition).to.equal(99);
    });

    it("should rotate left correctly with two overflows", () => {
      const puzzle = new Day1Puzzle();
      puzzle.rotateLeft(151);
      expect(puzzle.currentDialPosition).to.equal(99);
    });
  });

  describe("rotateRight", () => {
    it("should rotate right correctly", () => {
      const puzzle = new Day1Puzzle();
      puzzle.rotateRight(49);
      expect(puzzle.currentDialPosition).to.equal(99);
    });

    it("should rotate right correctly with one overflow", () => {
      const puzzle = new Day1Puzzle();
      puzzle.rotateRight(50);
      expect(puzzle.currentDialPosition).to.equal(0);
    });

    it("should rotate right correctly with two overflows", () => {
      const puzzle = new Day1Puzzle();
      puzzle.rotateRight(150);
      expect(puzzle.currentDialPosition).to.equal(0);
    });
  });

  describe("stepsToZero", () => {
    it("should take 50 steps to reach 0 when rotating left from position 50", () => {
      const puzzle = new Day1Puzzle();

      expect(puzzle.stepsToZero("L")).to.equal(50);
    });

    it("should take 99 steps to reach 0 when rotating left from position 100", () => {
      const puzzle = new Day1Puzzle();

      puzzle.currentDialPosition = 100;
      expect(puzzle.stepsToZero("L")).to.equal(50);
    });
  });
});
