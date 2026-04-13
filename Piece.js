export default class Piece {

    constructor(color, row, col) {
        this.color = color;
        this.position = { row, col };
        this.hasMoved = false;
    }

 getLegalMoves(board) {
    return[];
 }
 getAttackingSquares(board) {
    return [];
 }
}
