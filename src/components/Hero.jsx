import { useEffect, useState } from 'react'
import { linkWhatsapp } from '../data/contato'
import { fotoResponsiva } from '../data/formato'
import { produtos } from '../data/produtos'
import { IconeChat, IconeCheck } from './Icones'

const destaques = ['Papel paraná duro e resistente', 'Fábrica própria em Ibiúna/SP', 'Pedido rápido pelo WhatsApp']

// Uma foto de cada produto, puxada de produtos.js.
// Usa a 2ª foto quando existir (normalmente é a que mostra as medidas/uso).
const slides = produtos.map((p) => ({
  foto: p.imagens[1] ?? p.imagens[0],
  nome: p.nome,
}))

const TEMPO_POR_FOTO = 4000 // milissegundos

function Hero() {
  const [atual, setAtual] = useState(0)
  const [pausado, setPausado] = useState(false)
  // Baixa uma foto por vez: a 1ª com a página e cada próxima um pouco antes de aparecer
  const [baixadas, setBaixadas] = useState(1)

  useEffect(() => {
    const timer = setTimeout(() => setBaixadas((n) => Math.max(n, atual + 2)), 2000)
    return () => clearTimeout(timer)
  }, [atual])

  // Troca de foto automática (para quando o mouse está em cima
  // ou quando a pessoa desativou animações no sistema)
  useEffect(() => {
    const semAnimacao = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (pausado || semAnimacao || slides.length < 2) return
    const timer = setInterval(() => setAtual((i) => (i + 1) % slides.length), TEMPO_POR_FOTO)
    return () => clearInterval(timer)
  }, [pausado])

  return (
    <section
      id="inicio"
      // Ocupa a tela toda, descontando a altura do cabeçalho (4rem no celular, 4.5rem no resto)
      className="relative flex min-h-[calc(100svh-4rem)] items-center sm:min-h-[calc(100svh-4.5rem)] overflow-hidden bg-marinho-950 text-white"
    >
      {/* Brilhos suaves no fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[28rem] w-[28rem] rounded-full bg-dourado-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-[-10%] h-[24rem] w-[24rem] rounded-full bg-marinho-700/40 blur-3xl"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-6 px-5 py-6 sm:gap-10 sm:px-6 sm:py-16 landscape:max-lg:py-6 landscape:grid-cols-2 lg:grid-cols-2 lg:gap-12 lg:py-10">
        <div className="text-center lg:text-left">
          <p className="hidden landscape:max-lg:hidden rounded-full border border-dourado-500/40 bg-dourado-500/10 px-4 py-1 text-sm font-semibold text-dourado-300 sm:inline-block">
            Desde 2017 · Ibiúna/SP
          </p>

          <h1 className="sm:mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl landscape:max-lg:text-3xl lg:text-[3.4rem]">
            Caixas para pizza com{' '}
            <span className="text-dourado-400">qualidade de fábrica</span>
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-base text-marinho-100/90 sm:mt-5 sm:text-lg landscape:max-lg:text-base lg:mx-0">
            Escolha os produtos, veja o total na hora e peça o orçamento pelo WhatsApp, direto com a fábrica.
          </p>

          <div className="mx-auto mt-5 flex w-full max-w-sm landscape:max-lg:mt-4 sm:mt-8 flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center lg:justify-start">
            <a
              href="#produtos"
              className="inline-flex items-center justify-center rounded-lg bg-dourado-500 px-6 py-3.5 landscape:max-lg:px-3 landscape:max-lg:text-sm font-bold text-marinho-950 shadow-lg shadow-dourado-500/20 transition hover:bg-dourado-400"
            >
              Ver produtos e preços
            </a>
            <a
              href={linkWhatsapp()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 px-6 py-3.5 landscape:max-lg:px-3 landscape:max-lg:text-sm font-semibold transition hover:bg-white/10"
            >
              <IconeChat />
              Falar no WhatsApp
            </a>
          </div>

          <ul className="mx-auto mt-5 landscape:max-lg:hidden flex max-w-sm flex-col gap-1.5 sm:mt-8 sm:gap-2 text-left text-sm text-marinho-100/90 sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6 lg:justify-start">
            {destaques.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <IconeCheck className="h-4 w-4 shrink-0 text-dourado-400" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Fotos que trocam sozinhas. No celular ficam acima do título, mais baixas */}
        <div
          className="relative order-first mx-auto w-full max-w-sm sm:max-w-md landscape:order-none lg:order-none lg:max-w-none"
          onMouseEnter={() => setPausado(true)}
          onMouseLeave={() => setPausado(false)}
          onFocus={() => setPausado(true)}
          onBlur={() => setPausado(false)}
        >
          <div className="absolute inset-6 rounded-3xl bg-dourado-500/10 blur-2xl" aria-hidden="true" />

          <div className="relative rounded-3xl bg-white p-3 shadow-2xl lg:p-6 xl:p-8">
            {/* Todas as fotos ficam empilhadas; só a atual fica visível (efeito "fade") */}
            <div className="relative h-[23svh] min-h-32 landscape:max-lg:h-[42svh] w-full lg:aspect-[4/3] lg:h-auto lg:max-h-[52svh]">
              {slides.slice(0, Math.max(baixadas, atual + 1)).map((slide, i) => (
                <img
                  key={slide.foto}
                  {...fotoResponsiva(slide.foto)}
                  sizes="(min-width: 1024px) 480px, 340px"
                  alt={slide.nome}
                  fetchPriority={i === 0 ? 'high' : 'low'}
                  aria-hidden={i !== atual}
                  className={`absolute inset-0 h-full w-full object-contain transition-all duration-1000 ease-in-out ${
                    i === atual ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
                  }`}
                />
              ))}
            </div>

            {/* Nome do produto + bolinhas para escolher a foto */}
            <div className="mt-2 flex items-center justify-between gap-4 lg:mt-5">
              <p className="text-sm font-bold text-marinho-900 lg:text-lg">
                {slides[atual].nome}
              </p>
              <div className="hidden lg:flex">
                {slides.map((slide, i) => (
                  <button
                    type="button"
                    key={slide.foto}
                    onClick={() => setAtual(i)}
                    aria-label={`Ver ${slide.nome}`}
                    aria-current={i === atual}
                    className="flex h-8 min-w-6 items-center justify-center"
                  >
                    <span
                      className={`block h-2 rounded-full transition-all duration-300 ${
                        i === atual ? 'w-6 bg-dourado-500' : 'w-2 bg-marinho-100 hover:bg-marinho-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
