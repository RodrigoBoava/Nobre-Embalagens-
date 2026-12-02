import { useEffect, useState } from 'react'
import { linkWhatsapp } from '../data/contato'
import { IconeChat } from './Icones'

// Botão flutuante: aparece depois que o cliente passa do topo da página,
// para ele poder pedir orçamento de qualquer lugar do site.
function BotaoWhatsapp() {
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

  return (
    <a
      href={linkWhatsapp()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Pedir orçamento pelo WhatsApp"
      tabIndex={visivel ? 0 : -1}
      aria-hidden={!visivel}
      style={{
        bottom: 'calc(1.25rem + env(safe-area-inset-bottom))',
        right: 'calc(1.25rem + env(safe-area-inset-right))',
      }}
      className={`fixed z-40 flex items-center gap-2 rounded-full bg-whatsapp px-4 py-3.5 font-semibold text-white shadow-xl shadow-black/20 transition duration-300 hover:bg-whatsapp-escuro ${
        visivel ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <IconeChat className="h-6 w-6" />
      <span className="hidden sm:inline">Orçamento</span>
    </a>
  )
}

export default BotaoWhatsapp
