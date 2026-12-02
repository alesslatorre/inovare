import { useEffect, useRef, useState } from 'react'
import { load, save, apply, DEFAULTS, SCALES, TOGGLES, PALETTES, T, langOf, announcePanel, onOtherPanel } from '../a11y/config'
import '../styles/a11y.css'

export default function A11y() {
  const [s, setS] = useState(load)
  const [open, setOpen] = useState(false)
  const [lang, setLang] = useState(langOf)
  const btn = useRef(null)
  const panel = useRef(null)
  const t = T[lang] || T.pt

  useEffect(() => {
    apply(s)
    save(s)
  }, [s])

  // acompanha mudanças de idioma (lang do <html>), para um futuro seletor PT/EN/ES
  useEffect(() => {
    const mo = new MutationObserver(() => setLang(langOf()))
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] })
    return () => mo.disconnect()
  }, [])

  useEffect(() => onOtherPanel('a11y', () => setOpen(false)), [])

  // recolhe o botão enquanto o vídeo ocupa a faixa inferior da tela (não cobre os controles)
  const [overVideo, setOverVideo] = useState(false)
  useEffect(() => {
    const v = document.querySelector('.video')
    if (!v) return
    const io = new IntersectionObserver(([e]) => setOverVideo(e.isIntersecting), { rootMargin: '-88% 0px 0px 0px' })
    io.observe(v)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    announcePanel('a11y')
    panel.current?.querySelector('button, input')?.focus()
    const onKey = (e) => e.key === 'Escape' && close()
    const onClick = (e) => !panel.current?.contains(e.target) && !btn.current?.contains(e.target) && setOpen(false)
    window.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onClick)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onClick)
    }
  }, [open])

  function close() {
    setOpen(false)
    btn.current?.focus()
  }

  const set = (k, v) => setS((p) => ({ ...p, [k]: v }))
  const pct = `${Math.round(SCALES[s.scale] * 100)}%`

  return (
    <div className={`a11y ${overVideo && !open ? 'is-tucked' : ''}`}>
      <button ref={btn} className="a11y__btn" aria-expanded={open} aria-controls="a11y-panel" aria-label={t.open} title={t.open} onClick={() => (open ? close() : setOpen(true))}>
        <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" fill="currentColor">
          <circle cx="12" cy="4" r="2" />
          <path d="M4 7.5 12 9l8-1.5.4 1.9L15 10.6V14l2 7.4-1.9.6L12.6 15h-1.2L9 22l-1.9-.6L9 14v-3.4L3.6 9.4z" />
        </svg>
      </button>

      {open && (
        <div ref={panel} id="a11y-panel" className="a11y__panel" role="dialog" aria-labelledby="a11y-title">
          <header className="a11y__head">
            <h2 id="a11y-title">{t.title}</h2>
            <button onClick={close} aria-label={t.close}>✕</button>
          </header>

          <div className="a11y__row" role="group" aria-labelledby="a11y-text">
            <span id="a11y-text">{t.text}</span>
            <div className="a11y__size">
              <button onClick={() => set('scale', s.scale - 1)} disabled={s.scale === 0}>A−<span className="sr-only"> {t.smaller}</span></button>
              <output aria-live="polite">{pct}</output>
              <button onClick={() => set('scale', s.scale + 1)} disabled={s.scale === SCALES.length - 1}>A+<span className="sr-only"> {t.larger}</span></button>
            </div>
          </div>

          <ul className="a11y__toggles">
            {TOGGLES.map((k) => (
              <li key={k}>
                <button aria-pressed={s[k]} onClick={() => set(k, !s[k])}>
                  {t[k]}
                  <span className="a11y__switch" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>

          <fieldset className="a11y__palettes">
            <legend>{t.palette}</legend>
            {PALETTES.map((p) => (
              <label key={p}>
                <input type="radio" name="a11y-palette" value={p} checked={s.palette === p} onChange={() => set('palette', p)} />
                <span>{t[p]}</span>
              </label>
            ))}
          </fieldset>

          <button className="a11y__reset" onClick={() => setS({ ...DEFAULTS })}>{t.reset}</button>
        </div>
      )}
    </div>
  )
}
