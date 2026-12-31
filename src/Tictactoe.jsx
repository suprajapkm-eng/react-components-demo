import { useState } from "react";

export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  // const[isNext,setIsNext]=useState(true);

  const [currentMove, setCurrentMove] = useState(0);
  const isNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];
  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
    // setIsNext(!isNext);
  }
  function jumpTo(move) {
    console.log("jump to", move);
    setCurrentMove(move);
  }
  const moves = history.map((squares, move) => {
    let description;
    if (move > 0) {
      description = "Go to move" + move;
    } else {
      description = "Go to game start";
    }
    return (
      <li key={move}>
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    );
  });
  return (
    <>
      <div className="game">
        <Board isNext={isNext} squares={currentSquares} onPlay={handlePlay} />
      </div>
      <ol>{moves}</ol>
    </>
  );
}

function Square({ value, onSquareClick }) {
  return (
    <button className="square" onClick={onSquareClick}>
      {value}
    </button>
  );
}

function Board({ isNext, squares, onPlay }) {
  function handleEvent(i) {
    if (squares[i] || calculateWinner(squares)) {
      return;
    }
    const nextSquares = squares.slice();
    if (isNext) {
      nextSquares[i] = "X";
    } else {
      nextSquares[i] = "O";
    }

    onPlay(nextSquares);
  }
  const winner = calculateWinner(squares);
  let status;
  if (winner) {
    status = "Winner: " + winner;
  } else {
    status = "Next player: " + (isNext ? "X" : "O");
  }

  return (
    <>
      <div className="status">{status}</div>
      <div className="board-row">
        <Square value={squares[0]} onSquareClick={() => handleEvent(0)} />
        <Square value={squares[1]} onSquareClick={() => handleEvent(1)} />
        <Square value={squares[2]} onSquareClick={() => handleEvent(2)} />
      </div>
      <div className="board-row">
        <Square value={squares[3]} onSquareClick={() => handleEvent(3)} />
        <Square value={squares[4]} onSquareClick={() => handleEvent(4)} />
        <Square value={squares[5]} onSquareClick={() => handleEvent(5)} />
      </div>
      <div className="board-row">
        <Square value={squares[6]} onSquareClick={() => handleEvent(6)} />
        <Square value={squares[7]} onSquareClick={() => handleEvent(7)} />
        <Square value={squares[8]} onSquareClick={() => handleEvent(8)} />
      </div>
    </>
  );
}
function calculateWinner(squares) {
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
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}
