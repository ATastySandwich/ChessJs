import King from "./Pieces/King.js";
import Pawn from "./Pieces/Pawn.js";

export default class Game {
    constructor(board) {
        this.board = board; // Board instance
        this.selectedPiece = null;
        this.whiteTurn = true;
        this.whitePerspective = true;
    }

    makeMove(piece, row, col) {

        if ((this.whiteTurn && piece.color !== "white") ||
            (!this.whiteTurn && piece.color !== "black")) {
            return false;
        }

        const validMoves = piece.getLegalMoves(this.board);
        const isValid = validMoves.some(m => m.row === row && m.col === col);

        if (!isValid) return false;

        if (this.movePutsKingInCheck(piece, row, col)) {
            return false;
        }

        this.board[piece.position.row][piece.position.col] = null;
        this.board[row][col] = piece;
        piece.position.row = row;
        piece.position.col = col;
        console.log("${piece} moved", piece);

        if (piece instanceof Pawn) {
            console.log("Reached if statement");
            if (piece.color == "white" && piece.position.row == 0) {
                piece.promotion(this.board, piece);
            }
            if (piece.color == "black" && piece.position.row == 7) {
                piece.promotion(this.board, piece);
            }
        }

        this.whiteTurn = !this.whiteTurn;

        const currentColor = this.whiteTurn ? "white" : "black";

        if (this.isCheckMate(currentColor)) {
            console.log(`${currentColor} is in checkmate!`);
        } else if (this.isKingInCheck(currentColor)) {
            console.log(`${currentColor} is in check!`);
        }
        return true;

    }
    findKing(color) {
        for (let row of this.board) {
            for (let piece of row) {
                if (piece instanceof King && piece.color === color) {
                    return piece;
                }
            }
        }
        return null;
    }

    getAllAttackedSquares(color) {
        const squares = [];

        for (let row of this.board) {
            for (let piece of row) {
                if (piece == null) continue;
                if (piece.color !== color) continue;

                const attacks = piece.getAttackingSquares(this.board);

                for (let square of attacks) {
                    squares.push(square);
                }
            }
        }

        return squares;
    }

    movePutsKingInCheck(piece, row, col) {
        const oldRow = piece.position.row;
        const oldCol = piece.position.col;

        const captured = this.board[row][col];

        this.board[oldRow][oldCol] = null;
        this.board[row][col] = piece;
        piece.position = { row, col };

        const inCheck = this.isKingInCheck(piece.color);

        this.board[oldRow][oldCol] = piece;
        this.board[row][col] = captured;
        piece.position = { row: oldRow, col: oldCol };

        return inCheck;
    }

    isCheckMate(color) {
        if (!this.isKingInCheck(color)) {
            return false;
        }

        for (let row of this.board) {
            for (let piece of row) {
                if (!piece || piece.color !== color) continue;

                const moves = piece.getLegalMoves(this.board);

                for (let move of moves) {
                    if (!this.movePutsKingInCheck(piece, move.row, move.col)) {
                        return false;
                    }
                }
            }
        }

        return true;
    }
    isKingInCheck(color) {
        const king = this.findKing(color);
        if (!king) return false;

        const enemyColor = color === "white" ? "black" : "white";
        const attackedSquares = this.getAllAttackedSquares(enemyColor);

        return attackedSquares.some(
            square =>
                square.row === king.position.row &&
                square.col === king.position.col
        );
    }
}
