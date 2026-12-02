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
| Fotos dos produtos | `public/produtos/` (use `.webp`, até 800 px) |
| Ícones do navegador e do app | `public/` (`favicon.*`, `apple-touch-icon.png`, `icon-*.png`) |
