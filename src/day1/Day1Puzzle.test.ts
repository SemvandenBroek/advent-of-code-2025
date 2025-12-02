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

    it("should point to 0 ten times for specific input for method 0x434C49434B", () => {
      const specificInput = ["R1000"];

      const puzzle = new Day1Puzzle();
      const solution = puzzle.solution(specificInput.join("\n"));
      expect(solution.method0x434C49434BZeroes).to.equal(10);
      expect(puzzle.currentDialPosition).to.equal(50);
    });

    it("should return the correct amount of 0 encountered for actual input for method 0x434C49434B", () => {
      const actualInput = fs.readFileSync("./src/day1/input.txt", "utf8");

      const puzzle = new Day1Puzzle();
      const solution = puzzle.solution(actualInput);

      expect(solution.method0x434C49434BZeroes).to.equal(6554);
    });
  });

  describe("rotationPassesZeroAmount", () => {
    it("should pass 0 a total amount of 0 times for a Left rotation of 49 steps", () => {
      const puzzle = new Day1Puzzle();

      const result = puzzle.rotationPassesZeroAmount({
        steps: 49,
        direction: "L",
      });

      expect(result).toEqual(0);
      expect(puzzle.currentDialPosition).toEqual(1);
    });

    it("should pass 0 a total amount of 0 times for a Right rotation of 49 steps", () => {
      const puzzle = new Day1Puzzle();

      const result = puzzle.rotationPassesZeroAmount({
        steps: 49,
        direction: "R",
      });

      expect(result).toEqual(0);
      expect(puzzle.currentDialPosition).toEqual(99);
    });

    it("should pass 0 a total amount of 1 time for a Left rotation of 50 steps", () => {
      const puzzle = new Day1Puzzle();

      const result = puzzle.rotationPassesZeroAmount({
        steps: 50,
        direction: "L",
      });

      expect(result).toEqual(1);
      expect(puzzle.currentDialPosition).toEqual(0);
    });

    it("should pass 0 a total amount of 1 time for a Right rotation of 50 steps", () => {
      const puzzle = new Day1Puzzle();

      const result = puzzle.rotationPassesZeroAmount({
        steps: 50,
        direction: "R",
      });

      expect(result).toEqual(1);
      expect(puzzle.currentDialPosition).toEqual(0);
    });

    it("should pass 0 a total amount of 2 times for a Left rotation of 150 steps", () => {
      const puzzle = new Day1Puzzle();

      const result = puzzle.rotationPassesZeroAmount({
        steps: 150,
        direction: "L",
      });

      expect(result).toEqual(2);
      expect(puzzle.currentDialPosition).toEqual(0);
    });

    it("should pass 0 a total amount of 2 times for a Right rotation of 150 steps", () => {
      const puzzle = new Day1Puzzle();

      const result = puzzle.rotationPassesZeroAmount({
        steps: 150,
        direction: "R",
      });

      expect(result).toEqual(2);
      expect(puzzle.currentDialPosition).toEqual(0);
    });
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

      puzzle.currentDialPosition = 50;
      expect(puzzle.stepsToZero("L")).to.equal(50);
    });

    it("should take 100 steps to reach 0 when rotating left from position 100", () => {
      const puzzle = new Day1Puzzle();

      puzzle.currentDialPosition = 100;
      expect(puzzle.stepsToZero("L")).to.equal(100);
    });

    it("should take 101 steps to reach 0 when rotating left from position 0", () => {
      const puzzle = new Day1Puzzle();

      puzzle.currentDialPosition = 0;
      expect(puzzle.stepsToZero("L")).to.equal(101);
    });

    it("should take 50 steps to reach 0 when rotating right from position 50", () => {
      const puzzle = new Day1Puzzle();

      puzzle.currentDialPosition = 50;
      expect(puzzle.stepsToZero("R")).to.equal(50);
    });

    it("should take 1 steps to reach 0 when rotating right from position 100", () => {
      const puzzle = new Day1Puzzle();

      puzzle.currentDialPosition = 100;
      expect(puzzle.stepsToZero("R")).to.equal(1);
    });

    it("should take 100 steps to reach 0 when rotating right from position 0", () => {
      const puzzle = new Day1Puzzle();

      puzzle.currentDialPosition = 0;
      expect(puzzle.stepsToZero("R")).to.equal(100);
    });
  });
});
