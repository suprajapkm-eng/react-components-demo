import {useState} from "react";

export default function Game(){
  const[history,setHistory]=useState([Array(9).fill(null)]);
  const[isNext,setIsNext]=useState(true);
  const currentSquares=history[history.length-1];
  function handlePlay(nextSquares){
    setHistory([...history,   nextSquares]);
    setIsNext(!isNext);
  }
return(
<div className="game"><Board isNext={isNext} squares={currentSquares} onPlay={handlePlay}/></div>
);
} 
function Square({ value, onSquareClick }) {
  return (
    <button className="square" onClick={onSquareClick}>
      {value}
    </button>
  );
}

function Board({isNext, squares, onPlay}) {
 
  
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
