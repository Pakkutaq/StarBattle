import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useGame } from '../hooks/useGame';
import { getPuzzle } from '../assets/puzzles';
import Cell from '../components/Cell';
import { Board } from '../core/board';

export default function GameScreen() {
    const puzzle = getPuzzle(1);
    const boardLogic = new Board(puzzle || { size: 5, stars: 1, regions: [] });
    const { game, handleCellPress, reset } = useGame(puzzle || { size: 5, stars: 1, regions: [] });

    return (
        <View style={styles.container}>
            
            {game.board.cells.map((row, rowIndex) => (
                <View key={rowIndex} style={styles.row}>
                    {row.map((cell, colIndex) => (
                        <View key={colIndex}>
                            <TouchableOpacity onPress={() => handleCellPress(rowIndex, colIndex)}>
                                <Cell 
                                    cellValue={cell} 
                                    region={boardLogic.getRegion(rowIndex, colIndex)} 
                                    boardLogic={boardLogic}
                                    position={{row: rowIndex, col: colIndex}}
                                />
                            </TouchableOpacity>
                        </View>
                    ))}
                </View>
            ))}

            <TouchableOpacity style={styles.resetButton} onPress={reset}>
                <Text style={styles.text}>Reset Game</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    row: {
        flexDirection: 'row',
    },
    cell: {
        width: 60,
        height: 60,
        borderWidth: 1,
        borderColor: 'white',
        justifyContent: 'center',
        alignItems: 'center',
    },
    text: {
        color: 'white',
    },
    resetButton: {
        marginTop: 20,
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderWidth: 2,
        borderColor: 'white',
        borderRadius: 5,
        backgroundColor: '#333',
    },

});