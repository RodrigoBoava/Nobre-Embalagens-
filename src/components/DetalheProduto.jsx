import { formatarPreco, fotoResponsiva } from '../data/formato'
import BotaoAdicionar from './BotaoAdicionar'
import Janela from './Janela'

// Fotos grandes e todos os dados de um produto
function DetalheProduto({ produto, aoFechar, quantidade, aoDefinir }) {
  return (
    <Janela id="titulo-produto" aberta={Boolean(produto)} aoFechar={aoFechar} titulo={produto?.nome ?? ''} larga>
      {produto && (
        <>
          <div className="overflow-y-auto overscroll-contain px-5 py-4">
            <div className="grid gap-4 sm:grid-cols-2">
              {produto.imagens.map((foto, i) => (
                <img
                  key={foto}
                  {...fotoResponsiva(foto)}
                  sizes="(min-width: 640px) 350px, 90vw"
                  alt={`${produto.nome}, foto ${i + 1}`}
                  className="h-64 w-full object-contain sm:h-72"
                />
              ))}
            </div>
            <p className="mt-4 text-slate-600">{produto.descricao}</p>
            <dl className="mt-3 text-sm">
              {produto.tecnicas.map((item) => (
                <div key={item.label} className="flex justify-between gap-3 border-b border-marinho-100 py-2">
                  <dt className="text-slate-600">{item.label}</dt>
                  <dd className="font-medium text-marinho-900">{item.valor}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div
            className="flex shrink-0 items-center justify-between gap-4 border-t border-marinho-100 px-5 pt-3"
            style={{ paddingBottom: 'calc(0.75rem + env(safe-area-inset-bottom))' }}
          >
            <p>
              <span className="block text-xl font-extrabold text-marinho-900">{formatarPreco(produto.preco)}</span>
              <span className="text-sm text-slate-600">pacote com {produto.unidade}</span>
            </p>
            <div className="w-36 shrink-0">
              <BotaoAdicionar produto={produto} quantidade={quantidade} aoDefinir={aoDefinir} />
            </div>
          </div>
        </>
      )}
    </Janela>
  )
}

export default DetalheProduto
