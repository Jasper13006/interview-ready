// 7. *Rotate Matrix*:

// Given an image represented by an NxN matrix, where each pixel in the image is 4
// bytes, write a method to rotate the image by 90 degrees. Can you do this in place?

type Matrix = number[][]
const matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];
const expected = [
    [7, 4, 1],
    [8, 5, 2],
    [9, 6, 3]
];


export default function rotateMatrix(matrix: Matrix) {

    let copyMatrix = matrix.map(row => [...row]);
    for (let column = 0; column < matrix.length; column++) {
        for (let line = matrix.length - 1; line >= 0; line--) {
            let value = copyMatrix[line][column];
            matrix[column][matrix.length - 1 - line] = value;
        }
    }
    return;
}


// export default function rotateMatrix(matrix: Matrix) {

//     let newMatrix = []
//     for (let column = 0; column < matrix.length; column++) {
//         let newLine = []
//         for (let line = matrix.length - 1; line >= 0; line--) {
//             let value = matrix[line][column];
//             console.log(value)
//             newLine.push(value)
//         }
//         console.log(newLine)
//         newMatrix.push(newLine);
//     }
//     matrix = newMatrix;
//     return;
// }
// rotateMatrix(matrix);