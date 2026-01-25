import { useState } from 'react';
import { Game, Puzzle, CellValue } from '../types/game';
import { Board } from '../core/board';

export function useGame(puzzle: Puzzle, boardLogic: Board) {
    const [game, setGame] = useState<Game>(() => {
        const cells: CellValue[][] = Array(puzzle.size)
            .fill(null)
            .map(() => Array(puzzle.size).fill('empty'));

        return {
            puzzle,
            board: { cells },
            starPositions: [],
            isComplete: false,
        };
    });

    const handleCellPress = (row: number, col: number) => {
        setGame(prev => {
            const newCells = prev.board.cells.map(r => [...r]);
            const current = newCells[row][col];
            const newStarPositions = [...prev.starPositions];

            // Cycle: empty → blocked → star → empty
            if (current === 'empty') {
                newCells[row][col] = 'blocked';
            } else if (current === 'blocked') {
                newCells[row][col] = 'star';
                newStarPositions.push({ row: row, col: col })
            } else {
                newCells[row][col] = 'empty';
                const index = newStarPositions.findIndex(pos => pos.row === row && pos.col === col);
                if (index !== -1) {
                    newStarPositions.splice(index, 1);
                }
            }

            const newGame = {
                ...prev,
                board: { cells: newCells },
                starPositions: newStarPositions,
            };


            const isComplete = checkForGameTermination(newGame);

            return {
                ...newGame,
                isComplete,
            };
        });
    };

    const checkForGameTermination = (currentGame: Game): boolean => {
        // Game is finished when each region has N stars, each row has N stars and each column has N stars
        // They must have a valid placement
        const { starPositions } = currentGame;
        const { size, stars, regions } = puzzle;

        if (size * stars !== starPositions.length) return false;

        for (let row = 0; row < puzzle.size; row++) {  // ✅ Changed to 
            const starsInRow = starPositions.filter(pos => pos.row === row).length;
            if (starsInRow !== stars) {
                return false;
            }
        }

        for (let col = 0; col < puzzle.size; col++) {  // ✅ Changed to 
            const starsInCol = starPositions.filter(pos => pos.col === col).length;
            if (starsInCol !== stars) {
                return false;
            }
        }

        // Key region value number of stars in region
        const regionStarCounts = new Map<number, number>();
        for (const pos of starPositions) {
            const regionId = regions[pos.row * size + pos.col];
            regionStarCounts.set(regionId, (regionStarCounts.get(regionId) || 0) + 1);
        }

        const uniqueRegions = new Set(regions);
        for (const regionId of uniqueRegions) {
            if (regionStarCounts.get(regionId) !== stars) {
                return false;
            }
        }

        // Check that no stars violate, if we make it here all stars are placed but we must check validity
        for (const star of starPositions) {
            const adjacent = boardLogic.getAdjacentCells(star.row, star.col);
            for (const cell of adjacent) {
                if (currentGame.board.cells[cell.row][cell.col] === 'star') {
                    return false;
                }
            }
        }

        return true;
    }

    const reset = () => {
        const cells: CellValue[][] = Array(puzzle.size)
            .fill(null)
            .map(() => Array(puzzle.size).fill('empty'));

        setGame(prev => ({
            ...prev,
            board: { cells },
            isComplete: false,
        }));
    };

    return {
        game,
        handleCellPress,
        reset,
    };
}