function Cell(props) {
  const { index, value, linha, coluna, given } = props;

  const direitaGrossa = coluna % 3 === 2;
  const baixoGrossa = linha % 3 === 2;

  const bordaDireita = direitaGrossa ? "border-r-2" : "border-r";
  const bordaBaixo = baixoGrossa ? "border-b-2" : "border-b";

  const estiloTexto = given
    ? "text-slate-900 font-bold bg-slate-100"
    : "text-blue-600 font-medium bg-white";

  return (
    <button
    type="button"
      onClick={() => onSelect(index)}
      className={`grid place-items-center border-r border-b border-[#333] text-xl sm:text-2xl ${bordaDireita} ${bordaBaixo} ${estiloTexto}`}
    >
      {value !== 0 && value}
    </button>
  );
}

export default Cell;
