function Cell(props){
    const { index, value } = props;
    const linha = Math.floor(index/9);
    const coluna = index % 9;

    const direitaGrossa = coluna % 3 === 2;
    const baixoGrossa = linha % 3 === 2;

    const bordaDireita = direitaGrossa ? "border-r-2" : "border-r";
    const bordaBaixo = baixoGrossa ? "border-b-2" : "border-b";

    return <div className={`border-r border-b border-[#333] grid place-items-center text-xl sm:text-2xl font-semibold ${bordaDireita} ${bordaBaixo}`}>
        {value !== 0 && value}
    </div>
}

export default Cell;