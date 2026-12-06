// Roda no fim do "npm run build": grava o conteúdo do site dentro do dist/index.html
import { readFileSync, rmSync, writeFileSync } from 'node:fs'

const SITE = 'https://nobre-embalagens.vercel.app'
const raiz = new URL('../', import.meta.url)
const arquivo = new URL('dist/index.html', raiz)

const { html, dadosDosProdutos } = await import(new URL('dist-ssr/entry-server.js', raiz))

const trocar = (texto, marca, conteudo) => {
  if (!texto.includes(marca)) throw new Error(`Marca ${marca} não encontrada no index.html`)
  return texto.replace(marca, () => conteudo)
}

let pagina = readFileSync(arquivo, 'utf8')
pagina = trocar(pagina, '<!--app-->', html())
const json = JSON.stringify(dadosDosProdutos(SITE)).replaceAll('<', '\\u003c')
pagina = trocar(pagina, '<!--produtos-json-->', `<script type="application/ld+json">${json}</script>`)

// CSS direto na página: é pequeno e poupa uma ida ao servidor antes de aparecer algo na tela
pagina = pagina.replace(/<link rel="stylesheet"[^>]*href="([^"]+\.css)"[^>]*>/, (_, css) =>
  `<style>${readFileSync(new URL(`dist${css}`, raiz), 'utf8')}</style>`,
)

writeFileSync(arquivo, pagina)
rmSync(new URL('dist-ssr/', raiz), { recursive: true })
console.log('✓ conteúdo gravado no dist/index.html')
