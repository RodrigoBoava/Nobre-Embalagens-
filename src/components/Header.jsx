import { useEffect, useRef, useState } from 'react'
import logo from '../assets/logo.webp'
import { linkWhatsapp } from '../data/contato'
import { IconeChat } from './Icones'

const links = [
  { href: '#inicio', texto: 'Início' },
  { href: '#produtos', texto: 'Produtos' },
  { href: '#contato', texto: 'Contato' },
]

function Header() {
  const [aberto, setAberto] = useState(false)
  const [rolou, setRolou] = useState(false)
  const headerRef = useRef(null)
  const fechar = () => setAberto(false)

  // Sombra no cabeçalho só depois que a página rola
  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 8)
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [])

  // Menu do celular fecha com Esc ou tocando fora dele
  useEffect(() => {
    if (!aberto) return
    const aoTeclar = (e) => e.key === 'Escape' && setAberto(false)
    const aoClicarFora = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) setAberto(false)
    }
    document.addEventListener('keydown', aoTeclar)
    document.addEventListener('pointerdown', aoClicarFora)
    return () => {
      document.removeEventListener('keydown', aoTeclar)
      document.removeEventListener('pointerdown', aoClicarFora)
    }
  }, [aberto])

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 bg-white transition-shadow ${
        rolou || aberto ? 'shadow-md' : 'shadow-none'
      }`}
    >
      <nav
        aria-label="Menu principal"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2 sm:px-6"
      >
        <a href="#inicio" onClick={fechar} className="flex items-center" aria-label="Nobre Embalagens - início">
          <img
            src={logo}
            alt="Nobre Embalagens"
            width="240"
            height="162"
            fetchPriority="high"
            className="h-12 w-auto sm:h-14"
          />
        </a>

        {/* Menu para notebook/desktop */}
        <ul className="hidden items-center gap-8 font-semibold text-marinho-900 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="inline-flex min-h-11 items-center transition hover:text-dourado-600">
                {link.texto}
              </a>
            </li>
          ))}
          <li>
            <a
              href={linkWhatsapp()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-marinho-900 px-5 py-2.5 text-white transition hover:bg-marinho-700"
            >
              <IconeChat className="h-4 w-4" />
              Falar no WhatsApp
            </a>
          </li>
        </ul>

        {/* Botão hambúrguer para celular/tablet */}
        <button
          type="button"
          onClick={() => setAberto(!aberto)}
          aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={aberto}
          aria-controls="menu-mobile"
          className="flex h-11 w-11 items-center justify-center rounded-lg text-marinho-900 transition hover:bg-marinho-50 lg:hidden"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="h-6 w-6"
            aria-hidden="true"
          >
            {aberto ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {/* Menu aberto no celular */}
      {aberto && (
        <div
          id="menu-mobile"
          className="absolute inset-x-0 top-full border-t border-marinho-100 bg-white shadow-lg lg:hidden"
        >
          <ul className="flex flex-col px-4 py-2">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={fechar}
                  className="block rounded-lg px-3 py-3 text-lg font-semibold text-marinho-900 active:bg-marinho-50"
                >
                  {link.texto}
                </a>
              </li>
            ))}
          </ul>
          <div className="px-4 pb-4">
            <a
              href={linkWhatsapp()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={fechar}
              className="flex items-center justify-center gap-2 rounded-lg bg-marinho-900 px-5 py-3 font-semibold text-white"
            >
              <IconeChat className="h-5 w-5" />
              Falar no WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

export default Header
