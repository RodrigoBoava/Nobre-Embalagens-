const estilo =
  'flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-xl font-bold text-marinho-900 transition hover:bg-marinho-100 active:bg-marinho-100'

// Botões − e + com a quantidade de pacotes no meio
function Quantidade({ nome, valor, aoMudar }) {
  return (
    <div
      role="group"
      aria-label={`Quantidade de pacotes: ${nome}`}
      className="flex items-center justify-between rounded-lg border border-marinho-300 bg-white"
    >
      <button type="button" onClick={() => aoMudar(-1)} aria-label={`Tirar um pacote de ${nome}`} className={estilo}>
        −
      </button>
      <span aria-live="polite" className="min-w-8 text-center font-bold text-marinho-900 tabular-nums">
        {valor}
      </span>
      <button type="button" onClick={() => aoMudar(1)} aria-label={`Adicionar um pacote de ${nome}`} className={estilo}>
        +
      </button>
    </div>
  )
}

export default Quantidade
