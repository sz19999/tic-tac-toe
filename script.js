// a cell represents one tile in the gameboard
function Cell() {
    const value = "";

    const getMark = () => value;

    const setMark = (mark) => {
        value = mark;
    };

    return {getMark, setMark};
}

