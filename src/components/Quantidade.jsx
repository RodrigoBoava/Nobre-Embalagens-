import { useEffect, useRef, useState } from 'react'

const estilo =
  'flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-xl font-bold text-marinho-900 transition hover:bg-marinho-100 active:bg-marinho-100'

// Botões − e + com a quantidade no meio. Dá para tocar no número e digitar (ex.: 30 pacotes).
function Quantidade({ nome, valor, aoDefinir, focarAoAbrir = false }) {
  // Guarda o que está sendo digitado, para o campo poder ficar vazio por um instante
  const [rascunho, setRascunho] = useState(null)

  const botaoMais = useRef(null)

  // Só ao aparecer: quem usa teclado continua daqui depois de apertar "Adicionar"
  const focar = useRef(focarAoAbrir)
  useEffect(() => {
    if (focar.current) botaoMais.current.focus({ preventScroll: true })
    focar.current = false
  }, [])

  const aoDigitar = (e) => {
    const texto = e.target.value.replace(/\D/g, '').slice(0, 3)
    setRascunho(texto)
    if (Number(texto) > 0) aoDefinir(Number(texto))
  }

  return (
    <div
      role="group"
      aria-label={`Quantidade de pacotes: ${nome}`}
      className="flex items-center justify-between rounded-lg border border-marinho-300 bg-white"
    >
      <button
        type="button"
        onClick={() => aoDefinir(valor - 1)}
        aria-label={`Tirar um pacote de ${nome}`}
        className={estilo}
      >
        −
      </button>
      <input
        type="text"
        inputMode="numeric"
        autoComplete="off"
        enterKeyHint="done"
        aria-label={`Pacotes de ${nome}`}
        value={rascunho ?? valor}
        onFocus={(e) => e.target.select()}
        onChange={aoDigitar}
        onBlur={() => setRascunho(null)}
        onKeyDown={(e) => {
          if (e.key !== 'Enter') return
          e.preventDefault()
          e.currentTarget.blur()
        }}
        className="h-11 w-11 min-w-0 rounded bg-transparent text-center text-base font-bold text-marinho-900 tabular-nums"
      />
      <button
        type="button"
        ref={botaoMais}
        onClick={() => aoDefinir(valor + 1)}
        aria-label={`Adicionar um pacote de ${nome}`}
        className={estilo}
      >
        +
      </button>
    </div>
  )
}

export default Quantidade
