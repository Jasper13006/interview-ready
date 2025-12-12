// 8. *Zero Matrix*:

// Write an algorithm such that if an element in an MxN matrix is 0, its entire row and column are set to 0.

type Matrix = number[][]

export default function zeroMatrix(matrix: Matrix) {
    let linesToReplace = [];
    let columnToReplace = []
    for (let line = 0; line < matrix.length; line++) {
        for (let column = 0; column < matrix.length; column++) {
            let value = matrix[line][column];
            if (value === 0) {
                linesToReplace.push(line);
                columnToReplace.push(column);
            }
        }
    }

    for (let line = 0; line < matrix.length; line++) {
        for (let column = 0; column < matrix.length; column++) {
            if (columnToReplace.includes(column) || linesToReplace.includes(line)) {
                matrix[line][column] = 0;
            }
        }
    }




}