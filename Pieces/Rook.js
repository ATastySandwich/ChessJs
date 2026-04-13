import Piece from "../Piece.js";

export default class Rook extends Piece {
    constructor(color, row, col) {
        super(color, row, col);
    }

    getLegalMoves(board) {
        const moves = [];
        const directions = [
            [1, 0],
            [0, 1],
            [-1, 0],
            [0, -1]
        ];

        const currentRow = this.position.row;
        const currentCol = this.position.col;
        let r, c, target;

        for (let d = 0; d < 4; d++) {
            r = currentRow;
            c = currentCol;

            while (true) {
                r += directions[d][0];
                c += directions[d][1];

                if (r < 0 || r > 7 || c < 0 || c > 7) break;

                target = board[r][c];

                if (target != null) {
                    if (target.color === this.color) break;
                    moves.push({ row: r, col: c });
                    break; // cannot jump over
                } else {
                    moves.push({ row: r, col: c });
                }
            }
        }

        return moves;
    }

    getAttackingSquares(board) {
        const attackingSquares = [];
        const directions = [
            [1, 0],
            [0, 1],
            [-1, 0],
            [0, -1]
        ];

        const currentRow = this.position.row;
        const currentCol = this.position.col;
        let r, c, target;

        for (let d = 0; d < 4; d++) {
            r = currentRow;
            c = currentCol;

            while (true) {
                r += directions[d][0];
                c += directions[d][1];

                if (r < 0 || r > 7 || c < 0 || c > 7) break;

                target = board[r][c];

                attackingSquares.push({ row: r, col: c });

                if (target != null) {
                    break; // stop at any piece
                }
            }
        }

        return attackingSquares;
    }
}
