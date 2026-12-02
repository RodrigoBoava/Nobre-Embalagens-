export const WHATSAPP_NUMERO = '5515996890091'
export const WHATSAPP_TEXTO = '(15) 99689-0091'
export const EMAIL = 'nobreembalagens@gmail.com'
export const ENDERECO = 'Av. São Sebastião, 490 - Ibiúna/SP'
export const LINK_MAPA = 'https://share.google/tYOnorFWEugUROZZ0'
export const HORARIO = 'Seg a Sex, 8h às 16h'

export const linkWhatsapp = (mensagem = 'Olá! Gostaria de fazer um orçamento.') =>
  `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`
