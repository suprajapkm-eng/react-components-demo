

import { useState } from "react";
export default function Board() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  function handleEvent(i) {
    const nextSquares = squares.slice();
    nextSquares[i] = "X";
    setSquares(nextSquares);
  }
  return (
    <>
      <div className="board-row">
        <Square value={squares[0]} onsquareclick={() => handleEvent(0)} />
        <Square value={squares[1]} onsquareclick={() => handleEvent(1)} />
        <Square value={squares[2]} onsquareclick={() => handleEvent(2)} />
      </div>
      <div className="board-row">
        <Square value={squares[3]} onsquareclick={() => handleEvent(3)} />
        <Square value={squares[4]} onsquareclick={() => handleEvent(4)} />
        <Square value={squares[5]} onsquareclick={() => handleEvent(5)} />
      </div>
      <div className="board-row">
        <Square value={squares[6]} onsquareclick={() => handleEvent(6)} />
        <Square value={squares[7]} onsquareclick={() => handleEvent(7)} />
        <Square value={squares[8]} onsquareclick={() => handleEvent(8)} />
      </div>
    </>
  );
}

function Square({ value, onsquareclick }) {
  return (
    <button className="square" onClick={onsquareclick}>
      {value}
    </button>
  );
}
