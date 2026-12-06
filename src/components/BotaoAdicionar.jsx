import { useState } from 'react'
import Quantidade from './Quantidade'

// "Adicionar" que vira − 1 + depois do primeiro toque
function BotaoAdicionar({ produto, quantidade, aoDefinir }) {
  const [tocou, setTocou] = useState(false)

  if (quantidade) {
    return (
      <Quantidade
        nome={produto.nome}
        valor={quantidade}
        aoDefinir={(n) => aoDefinir(produto.id, n)}
        focarAoAbrir={tocou}
      />
    )
  }

  return (
    <button
      type="button"
      onClick={() => {
        setTocou(true)
        aoDefinir(produto.id, 1)
      }}
      aria-label={`Adicionar ${produto.nome} ao orçamento`}
      className="min-h-[46px] w-full rounded-lg bg-marinho-900 px-3 text-sm font-semibold text-white transition hover:bg-marinho-700"
    >
      Adicionar
    </button>
  )
}

export default BotaoAdicionar
