import { useState } from 'react'
import { formatarPreco, fotoResponsiva } from '../data/formato'
import Quantidade from './Quantidade'

// No celular o card fica deitado (foto ao lado do texto) para caber mais produtos na tela;
// a partir de 640 px ele fica em pé.
function ProdutoCard({ produto, quantidade, aoMudar }) {
  const [fotoAtual, setFotoAtual] = useState(0)
  const fotos = produto.imagens
  const temVariasFotos = fotos.length > 1
  const proxima = (fotoAtual + 1) % fotos.length

  return (
    <article
      className={`flex w-full overflow-hidden rounded-2xl border bg-white shadow-sm transition sm:flex-col sm:hover:shadow-lg ${
        quantidade ? 'border-dourado-500' : 'border-marinho-100'
      }`}
    >
      {/* A foto inteira é o botão: tocar mostra a próxima */}
      <button
        type="button"
        onClick={() => setFotoAtual(proxima)}
        disabled={!temVariasFotos}
        aria-label={`${produto.nome}, foto ${fotoAtual + 1}/${fotos.length}${temVariasFotos ? ': ver a próxima' : ''}`}
        className="relative w-[38%] shrink-0 bg-white sm:aspect-4/3 sm:w-full"
      >
        {fotos.map((foto, i) => (
          <img
            key={foto}
            {...fotoResponsiva(foto)}
            sizes="(min-width: 1024px) 260px, (min-width: 640px) 45vw, 38vw"
            alt={i === fotoAtual ? produto.nome : ''}
            loading="lazy"
            decoding="async"
            className={`absolute inset-0 h-full w-full object-contain p-2 transition-opacity duration-300 sm:p-4 ${
              i === fotoAtual ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        {temVariasFotos && (
          <span
            aria-hidden="true"
            className="absolute bottom-2 left-2 rounded-full bg-marinho-950/75 px-2 py-0.5 text-xs font-semibold text-white"
          >
            {fotoAtual + 1}/{fotos.length}
          </span>
        )}
      </button>

      <div className="flex min-w-0 flex-1 flex-col p-4 sm:border-t sm:border-marinho-50 sm:p-5">
        <h3 className="font-bold leading-snug text-marinho-900 sm:text-lg">{produto.nome}</h3>

        <dl className="mt-1 text-sm sm:mt-3 sm:space-y-1.5">
          {produto.tecnicas.map((item) => (
            <div
              key={item.label}
              className="flex gap-1.5 sm:justify-between sm:gap-3 sm:border-b sm:border-marinho-50 sm:pb-1.5"
            >
              <dt className="sr-only text-slate-600 sm:not-sr-only">{item.label}</dt>
              <dd className="text-slate-600 sm:text-right sm:font-medium sm:text-marinho-900">{item.valor}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-auto pt-3 sm:pt-5">
          <span className="text-xl font-extrabold text-marinho-900 sm:text-2xl">{formatarPreco(produto.preco)}</span>
          <span className="block text-sm text-slate-600">pacote com {produto.unidade}</span>
        </p>

        <div className="mt-3">
          {quantidade ? (
            <Quantidade nome={produto.nome} valor={quantidade} aoMudar={(d) => aoMudar(produto.id, d)} />
          ) : (
            <button
              type="button"
              onClick={() => aoMudar(produto.id, 1)}
              aria-label={`Adicionar ${produto.nome} ao orçamento`}
              className="min-h-[46px] w-full rounded-lg bg-marinho-900 px-3 text-sm font-semibold text-white transition hover:bg-marinho-700"
            >
              Adicionar
            </button>
          )}
        </div>
      </div>
    </article>
  )
}

export default ProdutoCard
