import { useEffect, useRef, useState } from 'react'
import { linkWhatsapp } from '../data/contato'
import { formatarPreco, fotoResponsiva } from '../data/formato'
import { IconeChat } from './Icones'
import Quantidade from './Quantidade'

function montarMensagem(itens, total, observacao) {
  const linhas = itens.map(({ produto, quantidade }) => {
    const pacotes = quantidade === 1 ? 'pacote' : 'pacotes'
    return `• ${quantidade} ${pacotes} de ${produto.nome} (${produto.unidade} cada): ${formatarPreco(quantidade * produto.preco)}`
  })
  const partes = ['Olá! Gostaria de um orçamento:', linhas.join('\n'), `Total pelo site: ${formatarPreco(total)}`]
  if (observacao.trim()) partes.push(`Observação: ${observacao.trim()}`)
  return partes.join('\n\n')
}

// Janela com a lista. Usa o <dialog> do navegador: Esc fecha e o foco fica preso dentro dela.
function ListaOrcamento({ aberta, aoFechar, lista }) {
  const ref = useRef(null)
  const [observacao, setObservacao] = useState('')
  const { itens, mudar, limpar, totalPreco } = lista

  useEffect(() => {
    const janela = ref.current
    if (aberta && !janela.open) janela.showModal()
    if (!aberta && janela.open) janela.close()
    // Trava a rolagem da página atrás da janela
    document.documentElement.style.overflow = aberta ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [aberta])

  return (
    <dialog
      ref={ref}
      onClose={aoFechar}
      onClick={(e) => e.target === ref.current && aoFechar()}
      aria-labelledby="titulo-lista"
      className="m-0 mt-auto max-h-[88dvh] w-full max-w-none overflow-hidden rounded-t-2xl bg-white text-slate-800 shadow-2xl backdrop:bg-marinho-950/60 sm:m-auto sm:max-w-lg sm:rounded-2xl"
    >
      <div className="flex max-h-[88dvh] flex-col">
        <div className="flex items-center justify-between border-b border-marinho-100 py-2 pr-2 pl-5">
          <h2 id="titulo-lista" className="text-lg font-bold text-marinho-900">
            Seu orçamento
          </h2>
          <button
            type="button"
            onClick={aoFechar}
            aria-label="Fechar orçamento"
            className="flex h-11 w-11 items-center justify-center rounded-lg text-2xl text-marinho-900 hover:bg-marinho-50"
          >
            ×
          </button>
        </div>

        {itens.length === 0 ? (
          <div className="px-5 py-10 text-center">
            <p className="text-slate-600">Nenhum produto na lista ainda.</p>
            <button
              type="button"
              onClick={aoFechar}
              className="mt-5 min-h-[46px] rounded-lg bg-marinho-900 px-6 font-semibold text-white"
            >
              Voltar aos produtos
            </button>
          </div>
        ) : (
          <>
            <div className="overflow-y-auto overscroll-contain px-5">
              <ul className="divide-y divide-marinho-100">
                {itens.map(({ produto, quantidade }) => (
                  <li key={produto.id} className="flex items-center gap-3 py-3">
                    <img
                      {...fotoResponsiva(produto.imagens[0])}
                      sizes="56px"
                      alt=""
                      className="h-14 w-14 shrink-0 object-contain"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold leading-snug text-marinho-900">{produto.nome}</p>
                      <p className="text-sm text-slate-600">{formatarPreco(quantidade * produto.preco)}</p>
                    </div>
                    <Quantidade nome={produto.nome} valor={quantidade} aoMudar={(d) => mudar(produto.id, d)} />
                  </li>
                ))}
              </ul>

              <label htmlFor="observacao" className="mt-2 block text-sm font-semibold text-marinho-900">
                Observação (opcional)
              </label>
              {/* text-base (16 px): menor que isso o iPhone dá zoom sozinho ao tocar */}
              <textarea
                id="observacao"
                rows="2"
                maxLength="300"
                value={observacao}
                onChange={(e) => setObservacao(e.target.value)}
                placeholder="Nome da pizzaria, cidade, para quando precisa"
                className="mt-1 w-full rounded-lg border border-marinho-300 px-3 py-2 text-base placeholder:text-slate-500"
              />
              <button
                type="button"
                onClick={limpar}
                className="mb-2 min-h-11 text-sm font-semibold text-slate-600 underline underline-offset-2"
              >
                Esvaziar lista
              </button>
            </div>

            <div
              className="border-t border-marinho-100 px-5 pt-4"
              style={{ paddingBottom: 'calc(1rem + env(safe-area-inset-bottom))' }}
            >
              <p className="flex items-baseline justify-between">
                <span className="text-slate-600">Total dos produtos</span>
                <span className="text-2xl font-extrabold text-marinho-900">{formatarPreco(totalPreco)}</span>
              </p>
              <a
                href={linkWhatsapp(montarMensagem(itens, totalPreco, observacao))}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex min-h-[50px] items-center justify-center gap-2 rounded-lg bg-whatsapp px-4 font-bold text-white transition hover:bg-whatsapp-escuro"
              >
                <IconeChat />
                Enviar pelo WhatsApp
              </a>
              <p className="mt-2 text-center text-sm text-slate-600">
                Você confirma tudo na conversa antes de fechar o pedido.
              </p>
            </div>
          </>
        )}
      </div>
    </dialog>
  )
}

export default ListaOrcamento
