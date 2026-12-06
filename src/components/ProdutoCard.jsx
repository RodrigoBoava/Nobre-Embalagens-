import { formatarPreco, fotoResponsiva } from '../data/formato'
import BotaoAdicionar from './BotaoAdicionar'

// No celular o card fica deitado (foto ao lado do texto) para caber mais produtos na tela;
// a partir de 640 px ele fica em pé.
function ProdutoCard({ produto, quantidade, aoDefinir, aoAmpliar }) {
  return (
    <article
      className={`flex w-full overflow-hidden rounded-2xl border bg-white shadow-sm transition sm:flex-col sm:hover:shadow-lg ${
        quantidade ? 'border-dourado-500' : 'border-marinho-100'
      }`}
    >
      {/* A foto inteira é o botão: abre as fotos grandes */}
      <button
        type="button"
        onClick={aoAmpliar}
        aria-label={`Ver fotos: ${produto.nome}`}
        className="relative w-[38%] shrink-0 bg-white sm:aspect-4/3 sm:w-full"
      >
        <img
          {...fotoResponsiva(produto.imagens[0])}
          sizes="(min-width: 1024px) 260px, (min-width: 640px) 45vw, 38vw"
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-contain p-2 pb-9 sm:p-4"
        />
        <span className="absolute bottom-2 left-2 rounded-full bg-marinho-950/80 px-2.5 py-1 text-xs font-semibold text-white">
          Ver fotos
        </span>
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
          <BotaoAdicionar produto={produto} quantidade={quantidade} aoDefinir={aoDefinir} />
        </div>
      </div>
    </article>
  )
}

export default ProdutoCard
