import { Puzzle, Position } from '../types/game';

export class Board {
    readonly size: number;
    readonly stars: number;
    readonly regions: number[];

    constructor(puzzle: Puzzle) {
        this.size = puzzle.size;
        this.stars = puzzle.stars;
        this.regions = puzzle.regions;
    }

    getIndex(row: number, col: number): number {
        return row * this.size + col;
    }

    getRegion(row: number, col: number): number {
        return this.regions[this.getIndex(row, col)];
    }

    getAdjacentCells(row: number, col: number) {
        const adjacent: Position[] = [];
        for (let i = -1; i <= 1; i++) {
            for (let j = -1; j <= 1; j++) {
                if (i === 0 && j === 0) continue;
                const newRow = row + i;
                const newCol = col + j;
                if (newRow >= 0 && newRow < this.size &&
                    newCol >= 0 && newCol < this.size) {
                    adjacent.push({ row: newRow, col: newCol });
                }
            }
        }
        return adjacent;
    }
}