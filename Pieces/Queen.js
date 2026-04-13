import Piece from "../Piece.js";

export default class Queen extends Piece {
    constructor(color, row, col) {
        super(color, row, col);
    }

    getLegalMoves(board) {
        const moves = [];
        let directions = [
            [1, 0],
            [0, 1],
            [-1, 0],
            [0, -1]
        ];

        const currentRow = this.position.row;
        const currentCol = this.position.col;

        let r = currentRow;
        let c = currentCol;
        let target = null;

        // down
        while (true) {
            r += directions[0][0];
            c += directions[0][1];
            if (r < 0 || r > 7 || c < 0 || c > 7) break;

            target = board[r][c];
            if (target != null) {
                if (target.color == this.color) break;
                moves.push({ row: r, col: c });
                break;
            } else {
                moves.push({ row: r, col: c });
            }
        }

        // right
        r = currentRow; c = currentCol; target = null;
        while (true) {
            r += directions[1][0];
            c += directions[1][1];
            if (r < 0 || r > 7 || c < 0 || c > 7) break;

            target = board[r][c];
            if (target != null) {
                if (target.color == this.color) break;
                moves.push({ row: r, col: c });
                break;
            } else {
                moves.push({ row: r, col: c });
            }
        }

        // up
        r = currentRow; c = currentCol; target = null;
        while (true) {
            r += directions[2][0];
            c += directions[2][1];
            if (r < 0 || r > 7 || c < 0 || c > 7) break;

            target = board[r][c];
            if (target != null) {
                if (target.color == this.color) break;
                moves.push({ row: r, col: c });
                break;
            } else {
                moves.push({ row: r, col: c });
            }
        }

        // left
        r = currentRow; c = currentCol; target = null;
        while (true) {
            r += directions[3][0];
            c += directions[3][1];
            if (r < 0 || r > 7 || c < 0 || c > 7) break;

            target = board[r][c];
            if (target != null) {
                if (target.color == this.color) break;
                moves.push({ row: r, col: c });
                break;
            } else {
                moves.push({ row: r, col: c });
            }
        }

        // diagonals
        directions = [
            [1, 1],
            [-1, 1],
            [1, -1],
            [-1, -1]
        ];

        // down-right
        r = currentRow; c = currentCol; target = null;
        while (true) {
            r += directions[0][0];
            c += directions[0][1];
            if (r < 0 || r > 7 || c < 0 || c > 7) break;

            target = board[r][c];
            if (target != null) {
                if (target.color == this.color) break;
                moves.push({ row: r, col: c });
                break;
            } else {
                moves.push({ row: r, col: c });
            }
        }

        // up-right
        r = currentRow; c = currentCol; target = null;
        while (true) {
            r += directions[1][0];
            c += directions[1][1];
            if (r < 0 || r > 7 || c < 0 || c > 7) break;

            target = board[r][c];
            if (target != null) {
                if (target.color == this.color) break;
                moves.push({ row: r, col: c });
                break;
            } else {
                moves.push({ row: r, col: c });
            }
        }

        // down-left
        r = currentRow; c = currentCol; target = null;
        while (true) {
            r += directions[2][0];
            c += directions[2][1];
            if (r < 0 || r > 7 || c < 0 || c > 7) break;

            target = board[r][c];
            if (target != null) {
                if (target.color == this.color) break;
                moves.push({ row: r, col: c });
                break;
            } else {
                moves.push({ row: r, col: c });
            }
        }

        // up-left
        r = currentRow; c = currentCol; target = null;
        while (true) {
            r += directions[3][0];
            c += directions[3][1];
            if (r < 0 || r > 7 || c < 0 || c > 7) break;

            target = board[r][c];
            if (target != null) {
                if (target.color == this.color) break;
                moves.push({ row: r, col: c });
                break;
            } else {
                moves.push({ row: r, col: c });
            }
        }

        return moves;
    }

    getAttackingSquares(board) {
        // EXACT same fixes applied here (same pattern)
        // I won’t repeat explanation — just identical to above but pushing to attackingSquares

        const attackingSquares = [];
        let directions = [
            [1, 0],
            [0, 1],
            [-1, 0],
            [0, -1]
        ];

        const currentRow = this.position.row;
        const currentCol = this.position.col;

        let r, c, target;

        for (let i = 0; i < directions.length; i++) {
            r = currentRow;
            c = currentCol;

            while (true) {
                r += directions[i][0];
                c += directions[i][1];
                if (r < 0 || r > 7 || c < 0 || c > 7) break;

                target = board[r][c];

                if (target != null) {
                    if (target.color == this.color) break;
                    attackingSquares.push({ row: r, col: c });
                    break;
                } else {
                    attackingSquares.push({ row: r, col: c });
                }
            }
        }

        directions = [
            [1, 1],
            [-1, 1],
            [1, -1],
            [-1, -1]
        ];

        for (let i = 0; i < directions.length; i++) {
            r = currentRow;
            c = currentCol;

            while (true) {
                r += directions[i][0];
                c += directions[i][1];
                if (r < 0 || r > 7 || c < 0 || c > 7) break;

                target = board[r][c];

                if (target != null) {
                    if (target.color == this.color) break;
                    attackingSquares.push({ row: r, col: c });
                    break;
                } else {
                    attackingSquares.push({ row: r, col: c });
                }
            }
        }

        return attackingSquares;
    }
}
