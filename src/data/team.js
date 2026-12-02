// Integrantes da Inovare — preencher somente com dados reais e autorizados.
// Fotos em public/team/. Campos opcionais vazios não são exibidos.
//
// Modelo:
// {
//   nome: '',
//   foto: '/team/nome.jpg',
//   curso: '',
//   area: '',            // área de atuação na Inovare
//   competencias: [],    // ex.: ['Planejamento', 'Pesquisa']
//   apresentacao: '',
//   linkedin: '',
//   portfolio: '',       // GitHub ou portfólio, quando aplicável
// },
//
// Perfis demonstrativos abaixo: substituir pelos dados reais e remover `provisorio`.
// Para mudar a quantidade de integrantes, basta adicionar ou remover objetos da lista.

const demo = (n) => ({
  provisorio: true, // exibe ícones de LinkedIn/GitHub inativos enquanto não houver links
  nome: `Integrante ${String(n).padStart(2, '0')}`,
  foto: '',
  curso: 'Formação acadêmica',
  area: 'Área de atuação',
  competencias: [],
  apresentacao: 'Breve apresentação profissional e principais competências.',
  linkedin: '',
  portfolio: '',
})

export const team = [demo(1), demo(2), demo(3)]
