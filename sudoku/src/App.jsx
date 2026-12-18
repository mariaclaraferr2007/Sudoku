import './App.css'
import Board from './components/Board'
import { puzzle, solution } from "./logic/puzzles";
import { useState } from "react";


function App() {
  const [board, setBoard] = useState(puzzle);
  const [selected, setSelected] = useState(null);

  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold mb-4">Sudoku</h1>
      <Board board={board} puzzle={puzzle}/>
      <p className="mt-4 text-slate-600">
        Casa selecionada: {selected === null
  ? "Nenhuma casa selecionada"
  : `Linha ${Math.floor(selected / 9) + 1}, coluna ${(selected % 9) + 1}`}
      </p>
    </div>
  )
}

export default App
