import { useEffect, useState } from 'react'
import { linkWhatsapp } from '../data/contato'
import { produtos } from '../data/produtos'
import { IconeChat, IconeCheck } from './Icones'

const destaques = ['Papel paraná duro e resistente', 'Fábrica própria em Ibiúna/SP', 'Pedido rápido pelo WhatsApp']

// Uma foto de cada produto, puxada de produtos.js.
// Usa a 2ª foto quando existir (normalmente é a que mostra as medidas/uso).
const slides = produtos.map((p) => ({
  foto: p.imagens?.[1] ?? p.imagens?.[0] ?? p.imagem,
  nome: p.nome,
}))

const TEMPO_POR_FOTO = 4000 // milissegundos

function Hero() {
  const [atual, setAtual] = useState(0)
  const [pausado, setPausado] = useState(false)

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

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-5 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-12 lg:py-10">
        <div className="text-center lg:text-left">
          <p className="inline-block rounded-full border border-dourado-500/40 bg-dourado-500/10 px-4 py-1 text-sm font-semibold text-dourado-300">
            Desde 2017 · Ibiúna/SP
          </p>

          <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-[3.4rem]">
            Caixas para pizza com{' '}
            <span className="text-dourado-400">qualidade de fábrica</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base text-marinho-100/80 sm:text-lg lg:mx-0">
            Caixas de papel paraná e insumos para pizzaria, com medidas e preços na página. Escolha o
            produto e peça seu orçamento direto pelo WhatsApp.
          </p>

          <div className="mx-auto mt-8 flex w-full max-w-sm flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center lg:justify-start">
            <a
              href={linkWhatsapp()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-dourado-500 px-6 py-3.5 font-bold text-marinho-950 shadow-lg shadow-dourado-500/20 transition hover:bg-dourado-400"
            >
              <IconeChat />
              Pedir orçamento
            </a>
            <a
              href="#produtos"
              className="rounded-lg border border-white/25 px-6 py-3.5 text-center font-semibold transition hover:bg-white/10"
            >
              Ver produtos e preços
            </a>
          </div>

          <ul className="mx-auto mt-8 flex max-w-md flex-col gap-2 text-left text-sm text-marinho-100/90 sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6 lg:justify-start">
            {destaques.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <IconeCheck className="h-4 w-4 shrink-0 text-dourado-400" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Fotos que trocam sozinhas: só no notebook, para o celular ir direto ao conteúdo */}
        <div
          className="relative hidden lg:block"
          onMouseEnter={() => setPausado(true)}
          onMouseLeave={() => setPausado(false)}
        >
          <div className="absolute inset-6 rounded-3xl bg-dourado-500/10 blur-2xl" aria-hidden="true" />

          <div className="relative rounded-3xl bg-white p-6 shadow-2xl xl:p-8">
            {/* Todas as fotos ficam empilhadas; só a atual fica visível (efeito "fade") */}
            <div className="relative aspect-[4/3] max-h-[52svh] w-full">
              {slides.map((slide, i) => (
                <img
                  key={slide.foto}
                  src={slide.foto}
                  alt={slide.nome}
                  width="800"
                  height="600"
                  fetchPriority={i === 0 ? 'high' : 'low'}
                  aria-hidden={i !== atual}
                  className={`absolute inset-0 h-full w-full object-contain transition-all duration-1000 ease-in-out ${
                    i === atual ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
                  }`}
                />
              ))}
            </div>

            {/* Nome do produto + bolinhas para escolher a foto */}
            <div className="mt-5 flex items-center justify-between gap-4">
              <p className="text-lg font-bold text-marinho-900" aria-live="polite">
                {slides[atual].nome}
              </p>
              <div className="flex">
                {slides.map((slide, i) => (
                  <button
                    type="button"
                    key={slide.foto}
                    onClick={() => setAtual(i)}
                    aria-label={`Ver ${slide.nome}`}
                    aria-current={i === atual}
                    className="p-1.5"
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
