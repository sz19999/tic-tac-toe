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
function GameBoard(rows = 3, columns = 3) {

}