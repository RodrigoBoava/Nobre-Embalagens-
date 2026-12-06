import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Produtos from './components/Produtos'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BotaoFlutuante from './components/BotaoFlutuante'
import ListaOrcamento from './components/ListaOrcamento'
import ComoPedir from './components/ComoPedir'
import { useLista } from './hooks/useLista'

function App() {
  const lista = useLista()
  const [listaAberta, setListaAberta] = useState(false)

  return (
    <div className="min-h-screen bg-marinho-50/60 text-slate-800">
      {/* Atalho para quem navega por teclado/leitor de tela */}
      <a
        href="#produtos"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-marinho-900 focus:shadow"
      >
        Pular para os produtos
      </a>
      <Header />
      <main>
        <Hero />
        <Produtos quantidades={lista.quantidades} aoDefinir={lista.definir} />
        <ComoPedir />
        <Contact />
      </main>
      <Footer />
      <BotaoFlutuante
        totalPacotes={lista.totalPacotes}
        totalPreco={lista.totalPreco}
        aoAbrirLista={() => setListaAberta(true)}
      />
      <ListaOrcamento aberta={listaAberta} aoFechar={() => setListaAberta(false)} lista={lista} />
    </div>
  )
}

export default App
