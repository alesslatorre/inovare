// Vercel Function — POST /api/inova
// Estrutura preparada para futura integração com uma API de IA. Nenhuma API é chamada neste momento.
//
// Para ativar:
// 1. Guardar a chave do provedor em uma variável de ambiente da Vercel (ex.: AI_API_KEY) — nunca no front-end.
// 2. Substituir o bloco "TODO" pela chamada ao provedor, usando SYSTEM_PROMPT + messages.
// 3. Definir VITE_INOVA_API=true nas variáveis da Vercel e refazer o deploy.

const SYSTEM_PROMPT = `Você é a Inova, assistente virtual da Inovare, consultoria empresarial multidisciplinar
desenvolvida na Oficina de Consultoria Empresarial da Fatec Sebrae. Responda no idioma indicado em "lang" (pt-BR, en ou es), de forma breve e cordial,
apenas com base nas informações institucionais fornecidas. Não invente clientes, resultados, estatísticas ou dados
sobre integrantes.`

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método não permitido' })

  const messages = Array.isArray(req.body?.messages) ? req.body.messages.slice(-12) : []
  const lang = ['pt-BR', 'en', 'es'].includes(req.body?.lang) ? req.body.lang : 'pt-BR'
  if (!messages.length) return res.status(400).json({ error: 'Mensagens ausentes' })

  // TODO: chamar o provedor de IA com SYSTEM_PROMPT (+ lang) e messages, e devolver { reply }.
  void lang
  void SYSTEM_PROMPT
  return res.status(501).json({ error: 'Integração de IA ainda não configurada' })
}
