import Cell from './Cell'

function Board(){
    const cells = Array(81).fill(0);

    return (
        <div>{cells.map((valor, i) => (
            <Cell key={i}/> 
        ))}
        </div> 
    )
}

export default Board;