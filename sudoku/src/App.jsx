
import './App.css'
import Board from './components/Board'
import Cell from './components/Cell'

function App() {
  const tabuleiro = Array(81).fill(0);

  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold mb-4">Sudoku</h1>
      <Board board={tabuleiro}/>
    </div>
  )
}

export default App
