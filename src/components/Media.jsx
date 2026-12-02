import Reveal, { Label } from './Reveal'
import Inova from './Inova'
import { mote, video, contato } from '../data/content'
import { useLang } from '../i18n'

export function Video() {
  const { c } = useLang()
  return (
    <section id="video" className="section dark">
      <div className="wrap">
        <Label n="06">{c.ui.labels[5]}</Label>
        <Reveal className="video">
          {video.src ? (
            <video controls preload="metadata" playsInline poster={video.poster || undefined}>
              <source src={video.src} type="video/mp4" />
              {video.legendas && <track kind="captions" src={video.legendas} srcLang="pt-BR" label="Português" default />}
            </video>
          ) : (
            <div className="video__soon">
              <img src="/brand/inovare_simbolo_versao-escura_transparente.svg" alt="" />
              <p className="label">{c.ui.videoSoon}</p>
            </div>
          )}
        </Reveal>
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
        <img className="footer__logo" src="/brand/inovare_logo-com-mote_fundo-escuro_transparente.svg" alt={`Inovare — ${mote}`} />
      </div>
      <p className="footer__legal wrap">{c.ui.legal}</p>
    </footer>
  )
}
