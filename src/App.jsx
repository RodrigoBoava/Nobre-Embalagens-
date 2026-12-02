import Header from './components/Header'
import Hero from './components/Hero'
import Produtos from './components/Produtos'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BotaoWhatsapp from './components/BotaoWhatsapp'

function App() {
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
        <Produtos />
        <Contact />
      </main>
      <Footer />
      <BotaoWhatsapp />
    </div>
  )
}

export default App
