import { EMAIL, ENDERECO, WHATSAPP_TEXTO, linkWhatsapp } from '../data/contato'

const links = [
  { href: '#inicio', texto: 'Início' },
  { href: '#produtos', texto: 'Produtos' },
  { href: '#contato', texto: 'Contato' },
]

const ano = new Date().getFullYear()

function Footer() {
  return (
    <footer className="border-t border-white/5 bg-marinho-950 px-6 pt-10 pb-24 text-marinho-100/70 sm:pb-10">
      <div className="mx-auto grid max-w-5xl gap-8 text-center md:grid-cols-3 md:text-left">
        <div>
          <p className="text-lg font-bold text-white">Nobre Embalagens</p>
          <p className="mt-1 text-sm">Qualidade e confiança em embalagens desde 2017.</p>
        </div>

        <nav aria-label="Rodapé">
          <ul className="flex justify-center gap-6 text-sm font-medium md:justify-start">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition hover:text-white">
                  {link.texto}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <address className="space-y-1 text-sm not-italic">
          <p>
            <a href={linkWhatsapp()} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              {WHATSAPP_TEXTO}
            </a>
          </p>
          <p>
            <a href={`mailto:${EMAIL}`} className="hover:text-white">
              {EMAIL}
            </a>
          </p>
          <p>{ENDERECO}</p>
        </address>
      </div>

      <p className="mx-auto mt-8 max-w-5xl border-t border-white/5 pt-6 text-center text-sm">
        © {ano} Nobre Embalagens. Todos os direitos reservados.
      </p>
    </footer>
  )
}

export default Footer
