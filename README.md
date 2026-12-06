# Nobre Embalagens

Site da Nobre Embalagens: caixas para pizza em papel paraná e insumos para pizzaria, em Ibiúna/SP.

Site no ar: https://nobre-embalagens.vercel.app

## Tecnologias
- React + Vite
- Tailwind CSS 4
- Hospedagem na Vercel (deploy automático a cada `git push` na `main`)

## Rodar no computador
```bash
npm install
npm run dev
```

## Onde mudar as coisas
| O quê | Arquivo |
|---|---|
| Produtos, preços e fotos | `src/data/produtos.js` |
| WhatsApp, e-mail, endereço, horário | `src/data/contato.js` |
| Cores da marca | `src/index.css` (bloco `@theme`) |
| Fotos dos produtos | `public/produtos/` (cada foto em duas versões: `nome.webp` com 800 px e `nome-400.webp` com 400 px) |
| Ícones do navegador e do app | `public/` (`favicon.*`, `apple-touch-icon.png`, `icon-*.png`) |
| Fotos em alta, fora do site | `originais/` |

## Como o build funciona
`npm run build` gera o site e depois o `scripts/prerender.js` grava o conteúdo pronto dentro do `index.html`.
Assim o Google lê produtos e preços sem depender do JavaScript. Os dados de produto para o Google saem de `src/data/produtos.js`.
