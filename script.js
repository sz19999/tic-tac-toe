// a cell object that represents one tile in the gameboard.
function Cell() {
    const value = "";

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
        for (let j = 0; j < cols; J++) {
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
}