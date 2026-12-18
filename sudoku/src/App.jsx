import "./App.css";
import Board from "./components/Board";
import { puzzle, solution } from "./logic/puzzles";
import { useState } from "react";

function App() {
  const [board, setBoard] = useState(puzzle);
  const [selected, setSelected] = useState(null);

  return (
    <div className="p-6">
      <h1 className="mb-4 text-4xl font-bold">Sudoku</h1>
      <Board board={board} puzzle={puzzle} onSelect={setSelected} />
    </div>
  );
}

export default App;
