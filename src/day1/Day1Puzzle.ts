import { Puzzle, PuzzleInputError } from "../Puzzle.js";

interface Day1PuzzleSolution {
  totalZeroes: number;
}

export class Day1Puzzle extends Puzzle<Day1PuzzleSolution> {
  private dialPosition = 50;

  solution(): Day1PuzzleSolution {
    const lineRegex = /([LR])(\d+)/;
    const lines = this.input.split("\n");
    let totalZeroes = 0;

    for (const line of lines) {
      const match = line.match(lineRegex);
      if (match === null) {
        throw new PuzzleInputError(line);
      }

      const direction = match[1];
      const steps = match[2];

      if (direction === undefined || steps === undefined) {
        throw new PuzzleInputError(line);
      }

      if (direction === "L") {
        this.rotateLeft(parseInt(steps));
      } else if (direction === "R") {
        this.rotateRight(parseInt(steps));
      }

      if (this.dialPosition === 0) {
        totalZeroes++;
      }
    }

    return {
      totalZeroes,
    };
  }

  private rotateLeft(steps: number): void {
    this.dialPosition = (this.dialPosition + steps) % 100;
  }

  private rotateRight(steps: number): void {
    this.dialPosition = (this.dialPosition - steps) % 100;
  }
}
