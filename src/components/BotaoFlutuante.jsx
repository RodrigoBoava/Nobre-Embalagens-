import { useEffect, useState } from 'react'
import { linkWhatsapp } from '../data/contato'
import { formatarPreco } from '../data/formato'
import { IconeChat } from './Icones'

const posicao = {
  bottom: 'calc(1rem + env(safe-area-inset-bottom))',
  right: 'calc(1rem + env(safe-area-inset-right))',
}

// Botão flutuante. Com produtos na lista, ele abre o orçamento e mostra o total;
// com a lista vazia, é um atalho para o WhatsApp depois que o cliente passa do topo.
function BotaoFlutuante({ totalPacotes, totalPreco, aoAbrirLista }) {
  const [passouDoTopo, setPassouDoTopo] = useState(false)
  const [contatoNaTela, setContatoNaTela] = useState(false)
  const visivel = passouDoTopo && !contatoNaTela

  useEffect(() => {
    const aoRolar = () => setPassouDoTopo(window.scrollY > 400)
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [])

  // Esconde quando a seção de contato (que já tem o botão do WhatsApp) aparece
  useEffect(() => {
    const contato = document.getElementById('contato')
    if (!contato || !('IntersectionObserver' in window)) return
    const observador = new IntersectionObserver(([entrada]) => setContatoNaTela(entrada.isIntersecting), {
      threshold: 0.15,
    })
    observador.observe(contato)
    return () => observador.disconnect()
  }, [])

  if (totalPacotes > 0) {
    return (
      <button
        type="button"
        onClick={aoAbrirLista}
        style={{ ...posicao, left: 'calc(1rem + env(safe-area-inset-left))' }}
        className="fixed z-40 flex min-h-14 items-center justify-between gap-4 rounded-xl bg-whatsapp px-5 font-bold text-white shadow-xl shadow-black/25 transition hover:bg-whatsapp-escuro sm:ml-auto sm:w-80"
      >
        <span>
          Ver orçamento ({totalPacotes} {totalPacotes === 1 ? 'pacote' : 'pacotes'})
        </span>
        <span className="tabular-nums">{formatarPreco(totalPreco)}</span>
      </button>
    )
  }

  return (
    <a
      href={linkWhatsapp()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Pedir orçamento pelo WhatsApp"
      tabIndex={visivel ? 0 : -1}
      aria-hidden={!visivel}
      style={posicao}
      className={`fixed z-40 flex items-center gap-2 rounded-full bg-whatsapp px-4 py-3.5 font-semibold text-white shadow-xl shadow-black/20 transition duration-300 hover:bg-whatsapp-escuro ${
        visivel ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <IconeChat className="h-6 w-6" />
      <span className="hidden sm:inline">Orçamento</span>
    </a>
  )
}

export default BotaoFlutuante
