import { useEffect, useRef, useState } from 'react'
import { useLang, LANGS } from '../i18n'
import A11y from './A11y'

// Bandeiras simplificadas (SVG inline, sem dependências)
const FLAGS = {
  pt: (
    <svg viewBox="0 0 20 14" aria-hidden="true"><rect width="20" height="14" fill="#009C3B" /><path d="M10 2 18 7 10 12 2 7z" fill="#FFDF00" /><circle cx="10" cy="7" r="2.6" fill="#002776" /></svg>
  ),
  en: (
    <svg viewBox="0 0 20 14" aria-hidden="true"><rect width="20" height="14" fill="#B22234" />{[1, 3, 5, 7, 9, 11].map((i) => <rect key={i} y={(i * 14) / 13} width="20" height={14 / 13} fill="#fff" />)}<rect width="9" height="7.5" fill="#3C3B6E" /></svg>
  ),
  es: (
    <svg viewBox="0 0 20 14" aria-hidden="true"><rect width="20" height="14" fill="#AA151B" /><rect y="3.5" width="20" height="7" fill="#F1BF00" /></svg>
  ),
}

function LangSwitch() {
  const { lang, c, setLang } = useLang()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    const out = (e) => !ref.current?.contains(e.target) && setOpen(false)
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('pointerdown', out)
    window.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('pointerdown', out)
      window.removeEventListener('keydown', esc)
    }
  }, [open])

  return (
    <div className="lang" ref={ref}>
      <button className="lang__btn" aria-expanded={open} aria-controls="lang-list" aria-label={`${c.ui.lang}: ${c.name}`} onClick={() => setOpen(!open)}>
        {FLAGS[lang]}
        <span>{c.code}</span>
      </button>
      {open && (
        <ul id="lang-list" className="lang__list">
          {Object.entries(LANGS).map(([k, l]) => (
            <li key={k}>
              <button lang={l.htmlLang} aria-current={k === lang} onClick={() => (setLang(k), setOpen(false))}>
                {FLAGS[k]}
                <span>{l.code}</span>
                <span className="lang__name">{l.name}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default function Header() {
  const { c } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > window.innerHeight * 0.8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  const tone = scrolled ? 'claro' : 'escuro'

  return (
    <header className={`header ${scrolled ? 'is-solid' : ''} ${open ? 'is-open' : ''}`}>
      <a href="#topo" className="header__logo" aria-label={c.ui.home}>
        <img src={`/brand/inovare_logo-sem-mote_fundo-${tone}_transparente.svg`} alt="Inovare" />
      </a>
      <div className="header__tools">
        <LangSwitch />
        <A11y />
        <button className="header__toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? c.ui.close : c.ui.menu}
        </button>
      </div>
      <nav id="menu" className="header__nav" aria-label={c.ui.sections}>
        {c.nav.map(([id, label]) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a href="#contato" className="header__cta" onClick={() => setOpen(false)}>
          {c.ui.contact}
        </a>
      </nav>
    </header>
  )
}
