import React from 'react';
import { StyleSheet, View } from 'react-native';
import { CellValue, Position } from '../types/game';
import { Board } from '../core/board';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

interface CellProps {
    cellValue: CellValue;
    region: number;
    position: Position;
    boardLogic: Board;
}

export default function Cell({ cellValue, region, position, boardLogic }: CellProps) {
    const getRegionColor = (regionId: number) => {
        if (regionId === 0) return '#0dbfe7ff';
        if (regionId === 1) return '#4ade80';
        if (regionId === 2) return '#c53b22ff';
        if (regionId === 3) return '#fbbf24';
        if (regionId === 4) return '#d725cbff';
        return '#ef4444';
    };

    const { row, col } = position;
    const size = boardLogic.size;

    const borderTopWidth = row === 0 ? 3 :
        (boardLogic.getRegion(row - 1, col) !== region ? 2 : 1);

    const borderLeftWidth = col === 0 ? 3 :
            (boardLogic.getRegion(row, col - 1) !== region ? 2 : 1);

    const borderRightWidth = col === size - 1 ? 3 :
            (boardLogic.getRegion(row, col + 1) !== region ? 2 : 1);

    const borderBottomWidth = row === size - 1 ? 3 :
            (boardLogic.getRegion(row + 1, col) !== region ? 2 : 1);

    return (
        <View style={[
            styles.cellContainer,
            {
                backgroundColor: getRegionColor(region),
                borderTopWidth,
                borderLeftWidth,
                borderRightWidth,
                borderBottomWidth,
            }
        ]}>
            {cellValue === 'star' && <Icon name="star" size={30} color="gray" />}
            {cellValue === 'blocked' && <Icon name="close" size={25} color="#666" />}
        </View>
    );
}

const styles = StyleSheet.create({
    cellContainer: {
        width: 60,
        height: 60,
        justifyContent: 'center',
        alignItems: 'center',
        borderColor: '#000000ff',
    },
});