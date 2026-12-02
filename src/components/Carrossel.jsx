import { useEffect, useRef, useState } from 'react'
import ProdutoCard from './ProdutoCard'
import { IconeSeta } from './Icones'

function calcularCardsPorTela() {
  if (typeof window === 'undefined') return 3
  if (window.innerWidth >= 1024) return 3
  if (window.innerWidth >= 640) return 2
  return 1
}

// Setas só aparecem a partir de md; no celular o cliente desliza com o dedo
const estiloBotao =
  'absolute top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-marinho-100 bg-white text-marinho-900 shadow-md transition hover:border-marinho-900 hover:bg-marinho-900 hover:text-white md:flex'

function Carrossel({ titulo, subtitulo, produtos }) {
  const [cardsPorTela, setCardsPorTela] = useState(calcularCardsPorTela)
  const [indice, setIndice] = useState(0)
  const toqueX = useRef(null)

  useEffect(() => {
    let espera
    const aoRedimensionar = () => {
      clearTimeout(espera)
      espera = setTimeout(() => setCardsPorTela(calcularCardsPorTela()), 120)
    }
    window.addEventListener('resize', aoRedimensionar)
    return () => {
      clearTimeout(espera)
      window.removeEventListener('resize', aoRedimensionar)
    }
  }, [])

  if (produtos.length === 0) return null

  const ultimoIndice = Math.max(produtos.length - cardsPorTela, 0)
  const posicao = Math.min(indice, ultimoIndice)
  const precisaDeSetas = produtos.length > cardsPorTela
  const larguraCard = 100 / cardsPorTela

  const avancar = () => setIndice(posicao >= ultimoIndice ? 0 : posicao + 1)
  const voltar = () => setIndice(posicao <= 0 ? ultimoIndice : posicao - 1)

  const aoTocar = (e) => {
    toqueX.current = e.touches[0].clientX
  }

  const aoSoltar = (e) => {
    if (!precisaDeSetas || toqueX.current === null) return
    const diferenca = toqueX.current - e.changedTouches[0].clientX
    toqueX.current = null
    if (Math.abs(diferenca) < 50) return
    if (diferenca > 0) avancar()
    else voltar()
  }

  // Setas do teclado também passam os produtos
  const aoTeclar = (e) => {
    if (!precisaDeSetas) return
    if (e.key === 'ArrowRight') avancar()
    if (e.key === 'ArrowLeft') voltar()
  }

  return (
    <div className="mt-14 first:mt-0 sm:mt-16">
      <div className="flex items-end justify-between gap-4 px-1 md:px-14">
        <div>
          <h3 className="text-xl font-bold text-marinho-900 sm:text-2xl">{titulo}</h3>
          {subtitulo && <p className="mt-1 text-sm text-slate-600 sm:text-base">{subtitulo}</p>}
        </div>
        {precisaDeSetas && (
          <p className="shrink-0 text-sm text-slate-500 md:hidden" aria-hidden="true">
            Deslize →
          </p>
        )}
      </div>

      <div
        className="relative mx-auto mt-5 max-w-6xl md:px-14"
        role="region"
        aria-roledescription="carrossel"
        aria-label={titulo}
        tabIndex={precisaDeSetas ? 0 : undefined}
        onKeyDown={aoTeclar}
      >
        <div className="touch-pan-y overflow-hidden" onTouchStart={aoTocar} onTouchEnd={aoSoltar}>
          <div
            className={`flex transition-transform duration-500 ease-in-out ${
              precisaDeSetas ? '' : 'justify-center'
            }`}
            style={{ transform: `translateX(-${posicao * larguraCard}%)` }}
          >
            {produtos.map((produto, i) => {
              const visivel = i >= posicao && i < posicao + cardsPorTela
              return (
                <div
                  key={produto.id}
                  className="flex shrink-0 px-1 pt-1 pb-4 sm:px-3"
                  style={{ flex: `0 0 ${larguraCard}%` }}
                  // Cards fora da tela não recebem foco do teclado nem são lidos
                  inert={!visivel || undefined}
                >
                  <ProdutoCard produto={produto} />
                </div>
              )
            })}
          </div>
        </div>

        {precisaDeSetas && (
          <>
            <button type="button" onClick={voltar} aria-label="Produto anterior" className={`${estiloBotao} left-1`}>
              <IconeSeta direcao="esquerda" />
            </button>
            <button type="button" onClick={avancar} aria-label="Próximo produto" className={`${estiloBotao} right-1`}>
              <IconeSeta direcao="direita" />
            </button>
          </>
        )}
      </div>

      {precisaDeSetas && (
        <div className="mt-1 flex justify-center">
          {Array.from({ length: ultimoIndice + 1 }).map((_, i) => (
            <button
              type="button"
              key={i}
              onClick={() => setIndice(i)}
              aria-label={`Ir para a posição ${i + 1}`}
              aria-current={i === posicao}
              className="p-2"
            >
              <span
                className={`block h-2.5 rounded-full transition-all ${
                  i === posicao ? 'w-6 bg-dourado-500' : 'w-2.5 bg-marinho-100'
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default Carrossel
