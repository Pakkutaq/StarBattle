import type { Puzzle } from '../types/game'

const testPuzzle1: Puzzle = {
  size: 5,
  stars: 1,
  regions: [
    0, 0, 0, 1, 1,
    2, 0, 0, 1, 1,
    2, 0, 0, 1, 1,
    2, 2, 0, 3, 3,
    2, 4, 4, 4, 3
  ]
}


const puzzles: Map<number, Puzzle> = new Map([
  [1, testPuzzle1],
]);

export function getPuzzle(puzzleId: number): Puzzle | undefined {
  return puzzles.get(puzzleId);
}

