function Cell({index}){
    const linha = Math.floor(index/9);
    const coluna = index % 9;

    return <div className="border-r border-b border-[#333] grid place-items-center text-xl sm:text-2xl font-semibold">
        {`${linha},${coluna}`}
    </div>
}

export default Cell;