import { Puzzle, PuzzleInputError } from "../Puzzle.js";

interface Range {
  start: number;
  end: number;
}

export class Day2Puzzle extends Puzzle<number> {
  solution(input: string): number {
    const commaSeparatedInputs = input
      .split(",")
      .filter((element) => element !== "");
    const ranges: Range[] = [];

    for (const commaSeparatedInput of commaSeparatedInputs) {
      const rangeRegex = /(\d+)-(\d+)/;
      const match = commaSeparatedInput.match(rangeRegex);
      if (match === null) {
        throw new PuzzleInputError(
          commaSeparatedInput,
          "No match found on comma separated input",
        );
      }

      const start = match[1];
      const end = match[2];

      if (start === undefined || end === undefined) {
        throw new PuzzleInputError(
          commaSeparatedInput,
          "No start or end found",
        );
      }

      ranges.push({
        start: parseInt(start, 10),
        end: parseInt(end, 10),
      });
    }

    let sumOfInvalidIds = 0;
    for (const range of ranges) {
      const invalidIds = this.findInvalidIds(range);
      sumOfInvalidIds += invalidIds.reduce((sum, id) => sum + id, 0);
    }

    return sumOfInvalidIds;
  }

  public isValidId(id: number): boolean {
    const idString = id.toString();
    const splitPoint = Math.round(idString.length) / 2;

    const firstPart = idString.substring(0, splitPoint);
    const secondPart = idString.substring(splitPoint, idString.length);

    return firstPart !== secondPart;
  }

  private findInvalidIds(range: Range): number[] {
    const invalidIds: number[] = [];

    for (let i = range.start; i <= range.end; i++) {
      if (!this.isValidId(i)) {
        invalidIds.push(i);
      }
    }

    return invalidIds;
  }
}
