import { useEffect, useRef, useState } from 'react'
import { askInova } from '../data/inova'
import { useLang } from '../i18n'
import { announcePanel, onOtherPanel } from '../a11y/config'
import '../styles/inova.css'

const AVATAR = '/brand/inovare_simbolo_versao-escura_transparente.svg'

export default function Inova() {
  const [open, setOpen] = useState(false)
  const { c } = useLang()
  const t = c.inova
  // a saudação não entra no histórico: é sempre exibida no idioma atual
  const [msgs, setMsgs] = useState([])
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  const input = useRef(null)
  const end = useRef(null)
  const opener = useRef(null)

  useEffect(() => onOtherPanel('inova', () => setOpen(false)), [])

  useEffect(() => {
    if (!open) return
    announcePanel('inova')
    input.current?.focus()
    const esc = (e) => e.key === 'Escape' && close()
    window.addEventListener('keydown', esc)
    document.documentElement.classList.add('inova-open') // usado para recolher o VLibras no celular
    return () => {
      window.removeEventListener('keydown', esc)
      document.documentElement.classList.remove('inova-open')
    }
  }, [open])

  // Corpo em bloco: scrollIntoView pode retornar uma Promise em navegadores recentes,
  // e um efeito só pode retornar undefined ou uma função de limpeza.
  useEffect(() => {
    end.current?.scrollIntoView({ block: 'end' })
  }, [msgs, busy])

  function close() {
    setOpen(false)
    opener.current?.focus()
  }

  async function send(q) {
    q = q.trim()
    if (!q || busy) return
    const hist = [...msgs, { role: 'user', content: q }]
    setMsgs(hist)
    setText('')
    setBusy(true)
    const reply = await askInova(hist, c)
    setMsgs((m) => [...m, { role: 'assistant', content: reply }])
    setBusy(false)
  }

  const asked = msgs.some((m) => m.role === 'user')

  return (
    <>
      <button ref={opener} className="inova-open" onClick={() => setOpen(true)} aria-expanded={open} aria-controls="inova">
        <img src={AVATAR} alt="" />
        <span>
          <strong>{t.open}</strong>
          <small className="label">{t.role}</small>
        </span>
      </button>

      {open && (
        <div id="inova" className="inova" role="dialog" aria-label={t.dialog}>
          <header className="inova__head">
            <img src={AVATAR} alt="" />
            <div>
              <strong>Inova</strong>
              <small className="label">{t.role}</small>
            </div>
            <button onClick={close} aria-label={t.close}>✕</button>
          </header>

          <ol className="inova__log" aria-live="polite">
            <li className="inova__msg is-assistant">{t.boasVindas}</li>
            {msgs.map((m, i) => (
              <li key={i} className={`inova__msg is-${m.role}`}>{m.content}</li>
            ))}
            {busy && <li className="inova__msg is-assistant is-typing" aria-label={t.typing}><i /><i /><i /></li>}
            <li ref={end} aria-hidden="true" />
          </ol>

          {!asked && (
            <div className="inova__chips">
              {t.sugestoes.map((s) => (
                <button key={s} onClick={() => send(s)}>{s}</button>
              ))}
            </div>
          )}

          <form className="inova__form" onSubmit={(e) => (e.preventDefault(), send(text))}>
            <input
              ref={input}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={t.placeholder}
              aria-label={t.input}
              maxLength={400}
            />
            <button type="submit" disabled={!text.trim() || busy} aria-label={t.send}>→</button>
          </form>
        </div>
      )}
    </>
  )
}
