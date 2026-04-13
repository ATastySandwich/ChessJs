import Piece from "../Piece.js"

export default class Knight extends Piece {
    constructor(color, row, col) {
        super(color, row, col);
    }
    getLegalMoves(board) {
        const moves = [];
        const currentRow = this.position.row;
        const currentCol = this.position.col;
        let r = currentRow;
        let c = currentCol;

        let target = null;
        const directions =
            [
                [1, 2],
                [1, -2],
                [-1, 2],
                [-1, -2],
                [2, 1],
                [2, -1],
                [-2, 1],
                [-2, -1]
            ];
        for (let direction of directions) {
            let r = currentRow;
            let c = currentCol;

            r += direction[0];
            c += direction[1];
            if (r < 0 || r > 7 || c < 0 || c > 7) continue;

            // Doesn't need an if-else, as it jumps over pieces it does not slide

            if (board[r][c] == null || board[r][c].color !== this.color) {
                moves.push({ row: r, col: c });
            }
        }
        return moves;
    }




    getAttackingSquares(board) {
        const attacks = [];
        const directions = [
            [1, 2], [1, -2], [-1, 2], [-1, -2],
            [2, 1], [2, -1], [-2, 1], [-2, -1]
        ];

        const currentRow = this.position.row;
        const currentCol = this.position.col;

        for (let d of directions) {
            const r = currentRow + d[0];
            const c = currentCol + d[1];

            if (r < 0 || r > 7 || c < 0 || c > 7) continue;

            attacks.push({ row: r, col: c });
        }

        return attacks;
    }

}

