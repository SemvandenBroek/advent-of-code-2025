export class PuzzleInputError extends Error {
  private input: string;

  constructor(input: string, reason: string) {
    super(`Invalid input provided: ${reason}`);
    this.name = "InputError";
    this.input = input;
  }
}

export abstract class Puzzle<T> {
  abstract solution(input: string): T;
}
