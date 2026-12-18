import './App.css'
import Board from './components/Board'
import { puzzle, solution } from "./logic/puzzles";
import { useState } from "react";


function App() {
  const [board, setBoard] = useState(puzzle);

  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold mb-4">Sudoku</h1>
      <Board board={board} puzzle={puzzle}/>
      
    </div>
  )
}

export default App
