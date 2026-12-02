// Inova — assistente virtual da Inovare.
// Modo demonstrativo: respostas locais a partir dos textos institucionais traduzidos (src/i18n).
// Para usar IA: implementar api/inova.js e definir VITE_INOVA_API=true (ex.: nas variáveis da Vercel).
import { contato, mote } from './content'

const temContato = Object.values(contato).some(Boolean)
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

// Palavras-chave em PT, EN e ES (texto sem acentos); respostas no idioma ativo (c = dicionário).
function base(c) {
  const lista = (xs) => xs.slice(0, -1).join(', ') + c.inova.and + xs.at(-1)
  return [
    [/servi|oferec|ofrec|offer|portf|solu/, c.inova.services(lista(c.servicos.map((s) => s.toLowerCase())))],
    [/miss|mision/, c.about.pilares[1][1]],
    [/visao|vision|futur/, c.about.pilares[2][1]],
    [/proposito|purpose|por que|why/, c.about.pilares[0][1]],
    [/valor|value/, c.inova.values(lista(c.valores.map(([v]) => v.toLowerCase())))],
    [/diferen|integra|multidisc/, c.integracao.texto],
    [/sustent|sostenib|ambient|environment/, c.atuacao[3][1]],
    [/segment|sector|empresa|compan|client/, c.atuacao[1][1]],
    [/equipe|equipo|team|integrante|member|miembro/, c.inova.team],
    [/fatec|academ|oficina|taller|workshop|proje|proyect/, c.about.natureza],
    [/contat|contact|e-?mail|correo|falar|linkedin|instagram/, temContato ? c.inova.contactHere : c.inova.contactSoon],
    [/mote|slogan|lema|motto/, c.inova.motto(mote)],
    [/funciona|atua|actua|modelo|model|processo|proceso|como|how|work/, `${c.atuacao[0][1]} ${c.atuacao[2][1]}`],
    [/\b(ola|oi|hola|hello|hi|hey|bom dia|boa tarde|boa noite|buenos|buenas|good)\b/, c.inova.greet],
  ]
}

function respostaLocal(pergunta, c) {
  const p = norm(pergunta)
  const hit = base(c).find(([re]) => re.test(p))
  return hit ? hit[1] : c.inova.fallback
}

// Ponto único de integração: histórico [{ role: 'user'|'assistant', content }] + dicionário do idioma → texto da resposta.
export async function askInova(historico, c) {
  if (import.meta.env.VITE_INOVA_API === 'true') {
    try {
      const r = await fetch('/api/inova', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: historico, lang: c.htmlLang }),
      })
      if (r.ok) return (await r.json()).reply
    } catch {
      /* cai para o modo demonstrativo */
    }
  }
  await new Promise((r) => setTimeout(r, 500 + Math.random() * 400))
  return respostaLocal(historico.at(-1).content, c)
}
