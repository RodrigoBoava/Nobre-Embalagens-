import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import { produtos } from './data/produtos'

export const html = () =>
  renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )

// Produtos e preços no formato que o Google entende (schema.org)
export const dadosDosProdutos = (site) => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Produtos da Nobre Embalagens',
  itemListElement: produtos.map((p, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'Product',
      name: `${p.nome} (${p.unidade})`,
      description: p.descricao,
      image: p.imagens.map((foto) => site + foto),
      brand: { '@type': 'Brand', name: 'Nobre Embalagens' },
      offers: {
        '@type': 'Offer',
        price: p.preco.toFixed(2),
        priceCurrency: 'BRL',
        url: `${site}/#produtos`,
      },
    },
  })),
})
