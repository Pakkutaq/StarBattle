export type CellValue = 'empty' | 'star' | 'blocked'

export type Puzzle = {
    size: number // How big the board is going to be
    stars: number // How many stars per row, col and region
    regions: number[]
}

export type BoardState = {
    cells: CellValue[][]
}

export type Game = {
    puzzle: Puzzle
    board: BoardState
    starPositions: Position[]
    isComplete: boolean;
}

export interface Position {
    row: number
    col: number    
}