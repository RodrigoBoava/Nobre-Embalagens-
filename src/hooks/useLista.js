import { useEffect, useState } from 'react'
import { produtos } from '../data/produtos'

const CHAVE = 'nobre-lista'
const MAXIMO = 999

// Lê a lista salva no aparelho, ignorando produtos que saíram do catálogo
function lerSalva() {
  try {
    const salva = JSON.parse(localStorage.getItem(CHAVE)) ?? {}
    return Object.fromEntries(
      produtos
        .filter((p) => Number.isInteger(salva[p.id]) && salva[p.id] > 0)
        .map((p) => [p.id, Math.min(salva[p.id], MAXIMO)]),
    )
  } catch {
    return {}
  }
}

// Lista de orçamento: { idDoProduto: quantidadeDePacotes }
export function useLista() {
  const [quantidades, setQuantidades] = useState({})
  const [carregada, setCarregada] = useState(false)

  // Só lê depois de montar, para a 1ª tela ser igual ao HTML já pronto do servidor
  useEffect(() => {
    // oxlint-disable-next-line react/set-state-in-effect
    setQuantidades(lerSalva())
    setCarregada(true)
  }, [])

  useEffect(() => {
    if (!carregada) return
    try {
      localStorage.setItem(CHAVE, JSON.stringify(quantidades))
    } catch {
      // Navegação privada pode bloquear: a lista continua funcionando, só não fica salva
    }
  }, [quantidades, carregada])

  // Zero ou menos tira o produto da lista
  const definir = (id, quantidade) =>
    setQuantidades((atual) => {
      const nova = { ...atual, [id]: Math.min(quantidade, MAXIMO) }
      if (quantidade <= 0) delete nova[id]
      return nova
    })

  const itens = produtos
    .filter((p) => quantidades[p.id])
    .map((produto) => ({ produto, quantidade: quantidades[produto.id] }))

  return {
    quantidades,
    itens,
    definir,
    limpar: () => setQuantidades({}),
    totalPacotes: itens.reduce((soma, i) => soma + i.quantidade, 0),
    totalPreco: itens.reduce((soma, i) => soma + i.quantidade * i.produto.preco, 0),
  }
}
