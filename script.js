// a cell object that represents one tile in the gameboard.
function Cell() {
    let value = "";

    const getMark = () => value;

    const setMark = (mark) => {
        value = mark;
    };

    return {getMark, setMark};
}

// a gameboard object which represents the playing area.
// the parameters define the size of gameboard.
function GameBoard(rows = 3, cols = 3) {

    // create the game board
    const board = [];
    for (let i = 0; i < rows; i++) {
        board[i] = [];
        for (let j = 0; j < cols; j++) {
            board[i].push(Cell());
        }
    }

    // place a player's mark on the gameboard
    function placeMark(row, col, mark) {
        const targetCellValue = board[row][col].getMark();

        // abort, if the target cell is occupied
        if (targetCellValue !== "") return;

        // if the cell is available, place a marker there
        board[row][col].setMark(mark);
    };

    // sample current gameboard state
    function getBoard() {
        return board;
    }

    // check if the game board is full
    function isBoardFull() {
        for (let i = 0; i < rows; i++) {
            for (let j = 0; j < cols; j++) {
                if (board[i][j].getMark() === "") {
                    return false;
                }
            }
        }
        return true;
    }

    // log board state in the console
    function printBoard() {
        // convert the board from a board that contains cells to a board with marks
        const boardWithValues = board.map((row) => row.map((cell) => cell.getMark()));
        console.log(boardWithValues);
    }

    return {getBoard, placeMark, printBoard, isBoardFull};
}

// the entity that controls the game flow
function GameController(playerOneName = "Player1", playerTwoName = "Player2") {

    // create the gameboard
    const board = GameBoard();
    
    // create the players
    const players = [
        {
            name: playerOneName,
            mark: 'X'
        },
        {
            name: playerTwoName,
            mark: 'O'
        }
    ];

    // player one starts playing by default
    let currentPlayer = players[0];

    // play a round for the provided player
    function playRound(row, col) {

        // place current player's mark at given cell
        board.placeMark(row, col, currentPlayer.mark);

        // swap current playing player if a round was played (a mark was placed successfuly)
        if (currentPlayer.mark === board.getBoard()[row][col].getMark()) {
            currentPlayer = currentPlayer === players[0] ? players[1] : players[0]
        }

        // check game board status, if there's a winner or tie
        let gameStatus = checkBoard(board, players);

        // if the game has ended show the new game button
        const newGameBtn = document.querySelector(".new-game");
        if (gameStatus !== 3) {
            newGameBtn.style.display = "block";
            currentPlayer = players[0];
        }

        // return a msg to render
        if (gameStatus === 3) {
            // keep playing
            return `${currentPlayer.name}'s turn...`;
        }
        else if (gameStatus === 0) {
            return "Game has ended! It's a tie!";
        }
        else if (gameStatus === 1) {
            return "Game has ended! Player1 has won!";
        }
        else if (gameStatus === 2) {
            return "Game has ended! Player2 has won!";
        }
    }

    // check the marks on the board for a winner or a tie
    function checkBoard(board, players) {
        const playerOneMark = players[0].mark;
        const playerTwoMark = players[1].mark;
        
        const playerOneWon = isWinner(playerOneMark, board.getBoard());
        const playerTwoWon = isWinner(playerTwoMark, board.getBoard());
        const isTie = board.isBoardFull();

        if (playerOneWon) {
            return 1;
        }
        else if (playerTwoWon) {
            return 2;
        }
        else if (isTie) {
            return 0;
        }
        else {
            // continue playing
            return 3;
        }
    }

    // checks if a player with a given mark has won
    function isWinner(mark, board) {
        return checkRows(mark, board) || checkCols(mark, board) || 
               checkMainDiagonal(mark, board) || checkAntiDiagonal(mark, board);
    }

    // check if a mark repeats itself a whole row
    function checkRows(mark, board) {
        const rows = board.length;
        const cols = board[0].length;

        for (let i = 0; i < rows; i++) {
            let ctr = 0;

            for (let j = 0; j < cols; j++) {
                if (mark === board[i][j].getMark()) {
                    ++ctr;
                }
                else {
                    // if at least one element in the row is missing, the row can't be a win
                    break;
                }
            }

            if (ctr === 3) {
                // three marks in a row!
                return true;
            }
        }

        return false;
    }

    // check if a mark repeats itself a whole column
    function checkCols(mark, board) {
        const rows = board.length;
        const cols = board[0].length;

        for (let j = 0; j < cols; j++) {
            let ctr = 0;

            for (let i = 0; i < rows; i++) {
                if (mark === board[i][j].getMark()) {
                    ++ctr;
                }
                else {
                    break;
                }
            }

            if (ctr === 3) {
                return true;
            } 
        }

        return false;
    }

    // checks if a mark repeats itself on the whole main digonal
    function checkMainDiagonal(mark, board) {
        const rows = board.length;
        const cols = board[0].length;

        let ctr = 0;
        for (let i = 0; i < rows; i++) {
            if (mark === board[i][i].getMark()) {
                ++ctr;
            }
            else {
                break;
            }
        }

        if (ctr === 3) {
            return true;
        } 
        
        return false;
    }

    // check if a mark repeats itself on the whole anti diagonal
    function checkAntiDiagonal(mark, board) {
        const rows = board.length;
        const cols = board[0].length;

        let ctr = 0;
        for (let i = 0; i < rows; i++) {

            if (mark === board[i][rows - 1 - i].getMark()) {
                ++ctr;
            } 
            else {
                break;
            }
        }

        if (ctr === 3) {
            return true;
        } 
        
        return false;
    }

    // used for printing the board in the console
    function printBoard() {
        return board.printBoard();
    }

    return {board, playRound, printBoard};
}

// control the rendering of the game on the page
(function ScreenController() {
    const game = GameController();
    const board = game.board;

    const heading = document.querySelector("h2");
    const boardDiv = document.querySelector(".container");
    const newGameBtn = document.querySelector(".new-game");

    // render game for the first time
    (function() {
        // render heading
        heading.textContent = "Player1's turn...";

        // render game board
        const size = game.board.getBoard().length;

        for (let i = 0; i < size; i++) {
            for (let j = 0; j < size; j++) {
                const btn = document.createElement("button");

                btn.setAttribute("row", String(i));
                btn.setAttribute("col",String(j));
                btn.classList.add("cell");
                btn.addEventListener("click", updateScreen);

                boardDiv.appendChild(btn);
            }
        }
    })();

    // handle player's clicks on the board, and update screen accordingly
    function updateScreen(e) {
        const row = e.target.getAttribute("row");
        const col = e.target.getAttribute("col");

        // update gameboard object
        const newHeadingContent = game.playRound(row, col);

        // then, update the page content:
        // 1. update heading
        heading.textContent = newHeadingContent;

        // 2. update the text of the clicked cell
        const boardMarks = board.getBoard().map((row) => row.map((cell) => cell.getMark()));
        e.target.textContent = boardMarks[row][col];
    }

    // start a new game
    newGameBtn.addEventListener("click", (e) => {
        // hide button
        e.target.style.display = "none";

        // reset gameboard
        board.getBoard().forEach((row) => row.forEach((cell) => cell.setMark("")));
        Array.from(boardDiv.children).forEach((cell) => cell.textContent = "");

        // reset heading
        heading.textContent = "Player1's turn...";
    });

})();
