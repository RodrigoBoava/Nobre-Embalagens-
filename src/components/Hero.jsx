import { linkWhatsapp } from '../data/contato'
import { IconeChat, IconeCheck } from './Icones'

const destaques = ['Papel paraná duro e resistente', 'Fábrica própria em Ibiúna/SP', 'Pedido rápido pelo WhatsApp']

function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-marinho-950 text-white"
    >
      {/* Brilho dourado suave no fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[28rem] w-[28rem] rounded-full bg-dourado-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-[-10%] h-[24rem] w-[24rem] rounded-full bg-marinho-700/40 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-12 lg:py-24">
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

        {/* Foto do produto: só no notebook, para o celular ir direto ao conteúdo */}
        <div className="relative hidden lg:block">
          <div className="absolute inset-6 rounded-3xl bg-dourado-500/10 blur-2xl" aria-hidden="true" />
          <div className="relative rounded-3xl bg-white p-8 shadow-2xl">
            <img
              src="/produtos/CaixaO301.webp"
              alt="Caixa oitavada de papel paraná com medidas de 30 x 30 x 4 cm"
              width="800"
              height="544"
              fetchPriority="high"
              className="h-auto w-full"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
