//Problems

//      1) Render chess board done
//          1.1) Create 64 squares done
//          1.2) Color the squares done

//      2) add pieces to board
//          2.1) Decide how to add pieces 
//              should i keep track of the squares  need to do 
//              or how will i calculate moves etc done 
//      3) move a piece  done
//      4) check if move is valid(includes correct turn logic)  done
//      5) check for checkmate busy

import Game from "./Game.js";
import Board from "./Board.js";

const board = new Board();
 /*
  * Soo "board" wraps the 2d array "board" great naming scheme keegan!
  * i am "board.board" as this is the ACTUAL 2d array of the board
  *
  * if i just passed the "board" object i would pass the object of type class "board", and its attributes
  * instead of the 2d array, so it would look like this
  *
  *     board.board is the 2d array
  *     and Board is the object and it contains the 2d array as an attribute
  *
  */
const game = new Game(board.board);



function renderSquares() {
    const chessBoard = document.querySelector(".chessBoard");
    var squareArray = [];

    // Creates 64 squares of type div, 
    // then edits the divs class etc to fit the board

    for (let i = 0; i < 8; i++) {
        for (let j = 0; j < 8; j++) {
            var square = document.createElement("div");
            square.addEventListener("click", movePiece);
            square.dataset.row = i;
            square.dataset.col = j;
            square.classList.add("chessSquare");
            squareArray.push(square);
        }
    }
    squareArray.forEach((element) => {
        const i = Number(element.dataset.row);
        const j = Number(element.dataset.col);
        colorSquare(element, i, j)
    })
    return squareArray.forEach((element) => {
        return chessBoard.append(element)
    })
}

function colorSquare(square, row, col) {
    if ((row + col) % 2 === 0) {
        square.style.backgroundColor = "#4E7837";
    } else {
        square.style.backgroundColor = "#69923E";
    }
}

// Takes in the board as input
function drawSprites(board) {
    // Gets the squares from the dom/document
    const squares = document.querySelectorAll(".chessSquare");

    // Gets the 2d array of the pieces on the board and 
    // converts them it into a 1d array
    const arr = board.flat();

    // For loop for the 

    squares.forEach((square, i) => {
        // Resets the square to nothing before each loop
        // essentially clearing the previous image
        square.innerHTML = "";
        const piece = arr[i];
        if (piece) {
            const div = document.createElement("div");
            div.id = piece + "_" + i; // creates unique id for the piece            
            div.classList.add("piece");
            const img = document.createElement("img");
            if (piece.color == "white") {
                img.src = `Images/w_${piece.constructor.name}.png`;
            } else {
                img.src = `Images/b_${piece.constructor.name}.png`;
            }
            div.appendChild(img);
            square.appendChild(div);
        }
    })
}

function movePiece(ev){
    const square = ev.currentTarget;
    const row = Number(square.dataset.row);
    const col = Number(square.dataset.col);
    const piece = game.board[row][col];

    if(!game.selectedPiece){
        if (!piece) return; 
        game.selectedPiece = piece;
    } else {
        const moveValid = game.makeMove(game.selectedPiece, row , col);
        if(moveValid){
            drawSprites(game.board);
        }
        game.selectedPiece = null;
    }
}

function flipBoard(board){
}



renderSquares();
drawSprites(game.board);

