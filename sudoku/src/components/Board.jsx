import Cell from './Cell'

function Board(){
    const cells = Array(81).fill(0);

    return (
        <div className="grid grid-cols-9 grid-rows-9 w-full max-w-md aspect-square border-t border-l border-[#333]">
            {cells.map((valor, i) => (
            <Cell key={i} index={i} value={valor}/> 
        ))}
        </div> 
    )
}

export default Board;