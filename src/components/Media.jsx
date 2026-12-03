import Reveal, { Label } from './Reveal'
import Inova from './Inova'
import { moteOf, video, contato } from '../data/content'
import { useEffect, useRef } from 'react'
import { useLang } from '../i18n'
import { transcricao } from '../data/transcricao'

export function Video() {
  const { c, lang } = useLang()
  const t = transcricao[lang] || transcricao.pt
  const player = useRef(null)
  // legendas ativas acompanham o idioma do site (sem ligá-las se estiverem desativadas)
  useEffect(() => {
    const tracks = [...(player.current?.textTracks || [])]
    if (tracks.some((k) => k.mode === 'showing')) tracks.forEach((k) => (k.mode = k.language === lang ? 'showing' : 'disabled'))
  }, [lang])
  return (
    <section id="video" className="section dark">
      <div className="wrap">
        <Label n="06">{c.ui.labels[5]}</Label>
        <Reveal className="video">
          {video.src ? (
            <video ref={player} controls preload="none" playsInline aria-label={c.ui.labels[5]} poster={video.poster || undefined}>
              <source src={video.src} type="video/mp4" />
              {Object.entries(transcricao).map(([l, x]) => (
                <track key={l} kind="captions" src={x.legendas} srcLang={l} label={x.idioma} default={l === lang} />
              ))}
            </video>
          ) : (
            <div className="video__soon">
              <img src="/brand/inovare_simbolo_versao-escura_transparente.svg" alt="" />
              <p className="label">{c.ui.videoSoon}</p>
            </div>
          )}
        </Reveal>
        {video.src && (
          <details className="transcript">
            <summary className="label">{t.botao}</summary>
            <div className="transcript__text">
              {t.paragrafos.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </details>
        )}
      </div>
    </section>
  )
}

const LINKS = [
  ['email', null, (v) => `mailto:${v}`],
  ['linkedin', 'LinkedIn', (v) => v],
  ['instagram', 'Instagram', (v) => v],
]

export function Footer() {
  const { c } = useLang()
  const links = LINKS.filter(([k]) => contato[k])
  return (
    <footer id="contato" className="footer dark">
      <div className="wrap footer__grid">
        <div>
          <Label n="07">{c.ui.labels[6]}</Label>
          <p className="footer__title">{c.ui.footerTitle}</p>
          {links.length ? (
            <ul className="footer__links">
              {links.map(([k, l, href]) => (
                <li key={k}>
                  <a href={href(contato[k])} target={k === 'email' ? undefined : '_blank'} rel="noreferrer">{l || c.ui.email} ↗</a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="soon label">{c.ui.contactSoon}</p>
          )}
          <Inova />
        </div>
        <p className="footer__logo brand-mote">
          <img src="/brand/inovare_logo-sem-mote_fundo-escuro_transparente.svg" alt="Inovare" />
          <span className="mote">{moteOf(c)}</span>
        </p>
      </div>
      <p className="footer__legal wrap">{c.ui.legal}</p>
    </footer>
  )
}
