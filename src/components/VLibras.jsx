import { useEffect } from 'react'
import { useLang } from '../i18n'

// Widget oficial do VLibras (gov.br). Traduz conteúdo em português para Libras,
// por isso só é exibido com o site em PT-BR. Falhas do serviço externo não afetam o site.
const SRC = 'https://vlibras.gov.br/app/vlibras-plugin.js'
let loading = null // evita carregamento duplicado (inclusive no StrictMode)

function load() {
  loading ??= new Promise((resolve, reject) => {
    const s = document.createElement('script')
    s.src = SRC
    s.async = true
    s.onload = resolve
    s.onerror = () => (s.remove(), reject())
    document.body.appendChild(s)
  })
    // o plugin (v7) cria o próprio botão (#vlibras-access-wrapper) e ignora chamadas repetidas
    .then(() => new window.VLibras.Widget('https://vlibras.gov.br/app'))
    .catch(() => {
      loading = null // serviço indisponível: o site segue normalmente; nova tentativa na próxima troca para PT
    })
  return loading
}

export default function VLibras() {
  const { lang } = useLang()

  useEffect(() => {
    if (lang === 'pt') load()
  }, [lang])

  useEffect(() => {
    document.documentElement.classList.toggle('vw-off', lang !== 'pt')
  }, [lang])

  // recolhe o botão do VLibras quando o vídeo passa pela faixa central da tela (controles livres)
  useEffect(() => {
    const v = document.querySelector('.video')
    if (!v) return
    const io = new IntersectionObserver(
      ([e]) => document.documentElement.classList.toggle('vw-tucked', e.isIntersecting),
      { rootMargin: '-40% 0px -40% 0px' },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [])

  return null
}
