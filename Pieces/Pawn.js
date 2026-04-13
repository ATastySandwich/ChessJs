
import Piece from "../Piece.js"
import Queen from "./Queen.js"

export default class Pawn extends Piece {
    constructor(color, row, col) {
        super(color, row, col);
    }

    promotion(board, piece){
        if(piece.color == "white"){
            board[piece.position.row][piece.position.col] = new Queen("white", piece.position.row, piece.position.col);
        }
        if(piece.color == "black"){
            board[piece.position.row][piece.position.col] = new Queen("black", piece.position.row, piece.position.col);
        }
    }

    getLegalMoves(board) {
        const moves = [];
        const currentRow = this.position.row;
        const currentCol = this.position.col;

        const direction = this.color === "white" ? -1 : 1;

        const r1 = currentRow + direction;

        if (r1 >= 0 && r1 <= 7 && board[r1][currentCol] == null) {
            moves.push({ row: r1, col: currentCol });

            // 2 steps from starting position
            const startRow = this.color === "white" ? 6 : 1;
            const r2 = currentRow + 2 * direction;

            if (currentRow === startRow && board[r2][currentCol] == null) {
                moves.push({ row: r2, col: currentCol });
            }
        }

        const attackCols = [currentCol - 1, currentCol + 1];

        for (let c of attackCols) {
            if (r1 < 0 || r1 > 7 || c < 0 || c > 7) continue;

            const target = board[r1][c];

            if (target != null && target.color !== this.color) {
                moves.push({ row: r1, col: c });
            }
        }

        return moves;
    }

    getAttackingSquares(board) {
        const attackingSquares = [];
        const currentRow = this.position.row;
        const currentCol = this.position.col;

        const direction = this.color === "white" ? -1 : 1;
        const r = currentRow + direction;

        const cols = [currentCol - 1, currentCol + 1];

        for (let c of cols) {
            if (r < 0 || r > 7 || c < 0 || c > 7) continue;

            attackingSquares.push({ row: r, col: c });
        }

        return attackingSquares;
    }
}
