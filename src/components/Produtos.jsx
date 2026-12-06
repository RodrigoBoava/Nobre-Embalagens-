import { useState } from 'react'
import { linkWhatsapp } from '../data/contato'
import { produtos } from '../data/produtos'
import DetalheProduto from './DetalheProduto'
import { IconeChat } from './Icones'
import ProdutoCard from './ProdutoCard'

function Produtos({ quantidades, aoDefinir }) {
  const [ampliado, setAmpliado] = useState(null)

  return (
    <section id="produtos" className="px-4 py-14 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-extrabold text-marinho-900 sm:text-4xl">Produtos e preços</h2>
        <p className="mt-3 text-slate-600">
          Adicione o que precisa, escolha quantos pacotes e envie a lista inteira de uma vez pelo WhatsApp.
        </p>
      </div>

      <ul className="mx-auto mt-8 grid max-w-6xl gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
        {produtos.map((produto) => (
          <li key={produto.id} className="flex">
            <ProdutoCard
              produto={produto}
              quantidade={quantidades[produto.id] ?? 0}
              aoDefinir={aoDefinir}
              aoAmpliar={() => setAmpliado(produto)}
            />
          </li>
        ))}

        <li className="flex flex-col justify-center rounded-2xl bg-marinho-900 p-6 text-white">
          <h3 className="text-xl font-bold">Precisa de outra medida?</h3>
          <p className="mt-2 text-sm text-marinho-100">
            Conte o tamanho e a quantidade que sua pizzaria usa, e a gente responde se consegue atender.
          </p>
          <a
            href={linkWhatsapp('Olá! Preciso de uma embalagem que não achei no site. Medida e quantidade: ')}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-dourado-500 px-4 text-sm font-bold text-marinho-950 transition hover:bg-dourado-400"
          >
            <IconeChat className="h-4 w-4" />
            Perguntar no WhatsApp
          </a>
        </li>
      </ul>

      <DetalheProduto
        produto={ampliado}
        aoFechar={() => setAmpliado(null)}
        quantidade={quantidades[ampliado?.id] ?? 0}
        aoDefinir={aoDefinir}
      />
    </section>
  )
}

export default Produtos
