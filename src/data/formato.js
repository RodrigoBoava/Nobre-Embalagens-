export const formatarPreco = (valor) =>
  valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

// Cada foto tem duas versões: "nome.webp" (800 px) e "nome-400.webp" (400 px).
// O navegador baixa só a que serve para o tamanho da tela.
export const fotoResponsiva = (foto) => ({
  src: foto,
  srcSet: `${foto.replace(/\.webp$/, '-400.webp')} 400w, ${foto} 800w`,
})
