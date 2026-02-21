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

    // log board state in the console
    function printBoard() {
        // convert the board from a board that contains cells to a board with marks
        const boardWithValues = board.map((row) => row.map((cell) => cell.getMark()));
        console.log(boardWithValues);
    }

    return {getBoard, placeMark, printBoard};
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
        if (currentPlayer.mark !== board.getBoard()[row][col]) {
            currentPlayer = currentPlayer === players[0] ? players[1] : players[0]
        }

        // check game board status, if there's a winner or tie
        
    }

    // remove later
    function printBoard() {
        return board.printBoard();
    }

    return {playRound, printBoard};
}

const game = GameController();