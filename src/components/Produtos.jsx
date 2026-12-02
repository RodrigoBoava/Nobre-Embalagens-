import { produtos } from '../data/produtos'
import Carrossel from './Carrossel'

function Produtos() {
  const caixas = produtos.filter((p) => p.categoria === 'caixas')
  const insumos = produtos.filter((p) => p.categoria === 'insumos')

  return (
    <section id="produtos" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-bold tracking-widest text-dourado-600 uppercase">Catálogo</p>
        <h2 className="mt-2 text-3xl font-extrabold text-marinho-900 sm:text-4xl">Nossos produtos</h2>
        <p className="mt-3 text-slate-600">
          Medidas, materiais e preços de cada item. Gostou de algum? Toque em “Pedir orçamento” e fale com
          a gente pelo WhatsApp.
        </p>
      </div>

      <div className="mx-auto mt-12 max-w-6xl">
        <Carrossel titulo="Caixas de papel" subtitulo="Papel paraná, brancas e resistentes" produtos={caixas} />
        <Carrossel titulo="Insumos para pizza" subtitulo="Para completar a entrega" produtos={insumos} />
      </div>
    </section>
  )
}

export default Produtos
