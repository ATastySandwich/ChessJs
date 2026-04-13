import Piece from "../Piece.js"

export default class King extends Piece {
    constructor( color, row, col) {
        super( color, row, col);
    }

    getLegalMoves(board) {

        const directions = [
            [0, 1],
            [0, -1],
            [1, 0],
            [-1, 0],
            [1, 1],
            [-1, -1],
            [-1, 1],
            [1, -1]
        ];

        const moves = [];
        const currentRow = this.position.row;
        const currentCol = this.position.col;
        for (let direction of directions) {
            const r = currentRow + direction[0];
            const c = currentCol + direction[1];
            if (r < 0 || r > 7 || c < 0 || c > 7) continue;
            if (board[r][c] == null || board[r][c].color !== this.color) {
                moves.push({ row: r, col: c });
            }
        }
        return moves;
    }

    getAttackingSquares(board) {
        const directions = [
            [0, 1],
            [0, -1],
            [1, 0],
            [-1, 0],
            [1, 1],
            [-1, -1],
            [-1, 1],
            [1, -1]
        ];

        const attackingSquares = [];
        const currentRow = this.position.row;
        const currentCol = this.position.col;
        for (let direction of directions) {
            const r = currentRow + direction[0];
            const c = currentCol + direction[1];
            if (r < 0 || r > 7 || c < 0 || c > 7) continue;
            if (board[r][c] == null || board[r][c].color !== this.color) {
                attackingSquares.push({ row: r, col: c });
            }
        }
        return attackingSquares;
    }
}

