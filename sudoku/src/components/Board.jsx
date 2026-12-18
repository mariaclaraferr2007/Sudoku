import Cell from './Cell'

function Board({ board, puzzle, onSelect}){

    return (
        <div className="grid grid-cols-9 grid-rows-9 w-full max-w-md aspect-square border-t border-l border-[#333]">
            {board.map((valor, i) => (
            <Cell key={i} index={i} value={valor} linha={Math.floor(i / 9)}coluna={i % 9} given={puzzle[i] !== 0} onSelect={onSelect}/> 
        ))}
        </div> 
    )
}

export default Board;