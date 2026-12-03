// Dados independentes de idioma. Textos traduzíveis: src/i18n/{pt,en,es}.js
// Mote oficial (PT). No site, o mote acompanha o idioma: tradução vem do título de cada dicionário.
export const mote = 'Mais do que solucionar, transformar.'
export const moteOf = (c) => c.title.replace(/^Inovare · /, '')

// Preencher quando disponível. Campos vazios não são exibidos.
export const contato = {
  email: '',
  linkedin: '',
  instagram: '',
}

// Vídeo institucional: colocar o arquivo em public/video/ e informar os caminhos.
export const video = {
  src: '/video/inovare-institucional.mp4',
  poster: '', // ex.: '/video/poster.jpg'
}
