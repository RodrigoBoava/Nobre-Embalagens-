import { EMAIL, ENDERECO, HORARIO, LINK_MAPA, WHATSAPP_TEXTO, linkWhatsapp } from '../data/contato'
import { IconeChat, IconeEmail, IconeLocal, IconeRelogio, IconeTelefone } from './Icones'

const contatos = [
  { Icone: IconeTelefone, titulo: 'WhatsApp', texto: WHATSAPP_TEXTO, link: linkWhatsapp() },
  { Icone: IconeEmail, titulo: 'E-mail', texto: EMAIL, link: `mailto:${EMAIL}` },
  { Icone: IconeLocal, titulo: 'Endereço', texto: ENDERECO, link: LINK_MAPA },
  { Icone: IconeRelogio, titulo: 'Horário', texto: HORARIO, link: null },
]

function Contact() {
  return (
    <section id="contato" className="bg-marinho-950 px-4 py-16 text-white sm:px-6 sm:py-24">
      <div className="mx-auto max-w-5xl text-center">
        <p className="text-sm font-bold tracking-widest text-dourado-400 uppercase">Fale com a gente</p>
        <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">Entre em contato</h2>
        <p className="mx-auto mt-4 max-w-xl text-marinho-100/80">
          Peça seu orçamento, tire dúvidas ou venha conhecer nossos produtos.
        </p>

        <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {contatos.map(({ Icone, titulo, texto, link }) => {
            const conteudo = (
              <>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-dourado-500/15 text-dourado-400">
                  <Icone />
                </span>
                <div className="min-w-0 sm:mt-4">
                  <h3 className="font-semibold">{titulo}</h3>
                  <p className="mt-0.5 break-words text-sm text-marinho-100/80">{texto}</p>
                </div>
              </>
            )

            // No celular o card fica na horizontal (ícone ao lado do texto)
            const classes =
              'flex items-center gap-4 rounded-2xl border border-white/5 bg-marinho-900 p-5 text-left transition sm:flex-col sm:gap-0 sm:p-6 sm:text-center'

            if (!link) {
              return (
                <div key={titulo} className={classes}>
                  {conteudo}
                </div>
              )
            }

            const externo = link.startsWith('http')

            return (
              <a
                key={titulo}
                href={link}
                {...(externo && { target: '_blank', rel: 'noopener noreferrer' })}
                className={`${classes} hover:border-dourado-500/40 hover:bg-marinho-800`}
              >
                {conteudo}
              </a>
            )
          })}
        </div>

        <div className="mx-auto mt-10 flex max-w-sm flex-col gap-3 sm:mt-12 sm:max-w-none sm:flex-row sm:justify-center sm:gap-4">
          <a
            href={linkWhatsapp()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-whatsapp px-6 py-3.5 font-bold text-white transition hover:bg-whatsapp-escuro"
          >
            <IconeChat />
            Chamar no WhatsApp
          </a>
          <a
            href={LINK_MAPA}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 px-6 py-3.5 font-semibold transition hover:bg-white/10"
          >
            <IconeLocal className="h-5 w-5" />
            Ver localização
          </a>
        </div>
      </div>
    </section>
  )
}

export default Contact
