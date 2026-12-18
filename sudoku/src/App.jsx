import './App.css'
import Board from './components/Board'
import { puzzle, solution } from "./logic/puzzles";

function App() {
  console.log("puzzle:", puzzle);
  console.log("solução:", solution);

  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold mb-4">Sudoku</h1>
      <Board board={puzzle} puzzle={puzzle}/>
    </div>
  )
}

export default App
