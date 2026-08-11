import { useState } from "react";

// UI component for the squares in
// the board, pass value and onClick function
function Square({
  value,
  onSquareClick,
}: {
  value: string;
  onSquareClick: any;
}) {
  return (
    <button className="btn btn-square" type="button" onClick={onSquareClick}>
      {value}
    </button>
  );
}

// Component representing the game board
// has 3 parameters
function Board({
  xIsNext,
  squares,
  onPlay,
}: {
  xIsNext: boolean;
  squares: any;
  onPlay: any;
}) {
  //  Func for every onClick for square
  function handleClick(i: number) {
    // Check if the square already has a value
    // OR if the winer has already been decided
    if (squares[i] || calculateWinner(squares)) {
      return;
    }

    // create a new array by copying the current array of squares
    const nextSquares = squares.slice();

    if (xIsNext) {
      nextSquares[i] = "X";
    } else {
      nextSquares[i] = "O";
    }

    // Call the on play function and pass the next array of squares
    onPlay(nextSquares);
  }

  const winner = calculateWinner(squares);
  let status;
  if (winner) {
    status = "Winner: " + winner;
  } else {
    status = "Next player: " + (xIsNext ? "X" : "O");
  }

  return (
    <>
      <div className="">{status}</div>
      <table>
        <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
        <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
        <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
      </table>
      <table>
        <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
        <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
        <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
      </table>
      <table>
        <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
        <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
        <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
      </table>
    </>
  );
}

export default function Game() {
  // create a state that stores the history of moves
  // in an array, that array is then filled with another array with 9 entries,
  // each entry simply containing ""
  const [history, setHistory] = useState([Array(9).fill("")]);
  const [currentMove, setCurrentMove] = useState(0);

  // if current move is even then it's X's turn
  // If not it's O's turn
  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];

  function handlePlay(nextSquares: any) {
    console.log("right now history is: " + [...history]);
    console.log("right now history is: " + history.length);
    console.log("current move is:" + currentMove);
    // create var called nextHistory containing a slice of the history
    // array starting at the very start, ending at the second entry
    // add the next array of squares into nextHistory
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(nextMove: any) {
    setCurrentMove(nextMove);
  }

  const moves = history.map((squares, move) => {
    let description;
    if (move > 0) {
      description = "Go to move #" + move;
    } else {
      description = "Go to game start";
    }

    return (
      <li key={move}>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            jumpTo(move);
          }}
        >
          {description}
        </button>
      </li>
    );
  });

  return (
    <div className="game">
      <div className="game-board">
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
      </div>
      <div className="game-info">
        <ol>{moves}</ol>
      </div>
    </div>
  );
}

function calculateWinner(squares: any) {
  // Array of all possible winning combinations
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  console.log("squares: ", squares);

  // Goes through all winning combinations every time a move is made
  // Checks to see if they are all the same value
  // eg lines = [6, 7, 8], the if conditions checks to see if squares
  // 6, 7 and 8 contain all X's or all O's or not
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c]: any = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}

// export default Board;
