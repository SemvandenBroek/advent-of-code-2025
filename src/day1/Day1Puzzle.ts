import { Puzzle, PuzzleInputError } from "../Puzzle.js";

interface Day1PuzzleSolution {
  totalZeroes: number;
  method0x434C49434BZeroes: number;
}

interface Rotation {
  direction: "L" | "R";
  steps: number;
}

export class Day1Puzzle extends Puzzle<Day1PuzzleSolution> {
  private dialPosition = 50;

  get currentDialPosition(): number {
    return Math.abs(this.dialPosition);
  }

  set currentDialPosition(position: number) {
    this.dialPosition = position;
  }

  solution(input: string): Day1PuzzleSolution {
    const lineRegex = /([LR])(\d+)/;
    const lines = input.split("\n");

    const rotations: Rotation[] = [];

    for (const line of lines) {
      const match = line.match(lineRegex);
      if (match === null) {
        throw new PuzzleInputError(line, "No match found on line");
      }

      const direction = match[1];
      const steps = match[2];

      const parsedRotation = {
        direction,
        steps,
      };

      if (!this.isRotation(parsedRotation)) {
        throw new PuzzleInputError(line, "Parsed rotation is invalid");
      }

      rotations.push({
        direction: parsedRotation.direction,
        steps: parseInt(parsedRotation.steps, 10),
      });
    }

    return {
      totalZeroes: this.solutionPart1(rotations),
      method0x434C49434BZeroes: this.solutionPart2(rotations),
    };
  }

  private isRotation(input: object): input is Rotation {
    return (
      "direction" in input &&
      "steps" in input &&
      typeof input.direction === "string" &&
      ["R", "L"].includes(input.direction)
    );
  }

  private solutionPart1(rotations: Rotation[]): number {
    this.dialPosition = 50;

    let totalZeroes = 0;
    for (const rotation of rotations) {
      if (rotation.direction === "L") {
        this.rotateLeft(rotation.steps);
      } else if (rotation.direction === "R") {
        this.rotateRight(rotation.steps);
      }

      if (this.dialPosition === 0) {
        totalZeroes++;
      }
    }

    return totalZeroes;
  }

  private solutionPart2(rotations: Rotation[]): number {
    this.dialPosition = 50;

    let totalZeroes = 0;
    for (const rotation of rotations) {
      // totalZeroes += this.rotationPassesZeroAmount(rotation);
      totalZeroes += this.countZeroPassed(rotation);
    }

    return totalZeroes;
  }

  private countZeroPassed(rotation: Rotation): number {
    let totalZeroes = 0;
    let stepsRemaining = rotation.steps;

    while (stepsRemaining > 0) {
      if (rotation.direction === "L") {
        this.rotateLeft(1);
      } else {
        this.rotateRight(1);
      }

      if (this.dialPosition === 0) {
        totalZeroes++;
      }
      stepsRemaining--;
    }

    return totalZeroes;
  }

  public rotationPassesZeroAmount(rotation: Rotation): number {
    let totalZeroes = 0;
    let stepsRemaining = rotation.steps;

    while (stepsRemaining > 0) {
      const stepsToZero = this.stepsToZero(rotation.direction);

      // Rotate AT MOST the remaining steps or steps to 0, whichever is smaller
      const rotateSteps = Math.min(stepsRemaining, stepsToZero);

      if (rotation.direction === "L") {
        this.rotateLeft(rotateSteps);
      } else if (rotation.direction === "R") {
        this.rotateRight(rotateSteps);
      }

      if (this.dialPosition === 0) {
        totalZeroes++;
      }

      stepsRemaining -= stepsToZero;
    }

    return totalZeroes;
  }

  public stepsToZero(direction: Rotation["direction"]): number {
    if (direction === "L") {
      return this.dialPosition === 0 ? 101 : this.dialPosition;
    } else {
      return this.dialPosition === 100 ? 1 : 100 - this.dialPosition;
    }
  }

  public rotateLeft(steps: number): void {
    this.dialPosition = (((this.dialPosition - steps) % 100) + 100) % 100;
  }

  public rotateRight(steps: number): void {
    this.dialPosition = (((this.dialPosition + steps) % 100) + 100) % 100;
  }
}
