export class PuzzleInputError extends Error {
  private input: string;

  constructor(input: string) {
    super("Invalid input provided");
    this.name = "InputError";
    this.input = input;
  }
}

export abstract class Puzzle<T> {
  constructor(protected input: string) {}
  abstract solution(): T;
}
