import Reveal, { Label } from './Reveal'
import Inova from './Inova'
import { mote, video, contato } from '../data/content'
import { team } from '../data/team'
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

const svg = (d, fill) => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" {...(fill ? { fill: 'currentColor' } : { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6 })}>
    <path d={d} />
  </svg>
)
const ICONS = {
  person: svg('M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0'),
  linkedin: svg('M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.7V21h-4V9.5Z', true),
  github: svg('M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z', true),
}

// Link real → ícone clicável; perfil provisório sem link → ícone inativo; caso contrário, nada.
function SocialLink({ m, k, label, icon = k, ui }) {
  if (m[k]) return <a href={m[k]} target="_blank" rel="noreferrer" aria-label={`${label} ${ui.of} ${m.nome}`}>{ICONS[icon]}</a>
  if (m.provisorio) return <span className="member__icon--off" title={`${label} ${ui.toDefine}`}>{ICONS[icon]}</span>
  return null
}

export function Team() {
  const { c } = useLang()
  // perfis provisórios exibem os textos de exemplo no idioma atual
  const people = team.map((m, i) => (m.provisorio ? { ...m, ...c.ui.demo, nome: `${c.ui.demo.nome} ${String(i + 1).padStart(2, '0')}` } : m))
  return (
    <section id="equipe" className="section">
      <div className="wrap">
        <Label n="07">{c.ui.labels[6]}</Label>
        <Reveal as="h2" className="h2 team__title">{c.ui.teamTitle}</Reveal>
        <Reveal as="p" className="team__intro">{c.ui.teamIntro}</Reveal>
        {people.length ? (
          <ul className="team">
            {people.map((m, i) => (
              <Reveal as="li" key={i} className="member">
                {m.foto ? (
                  <img src={m.foto} alt={`${c.ui.photoOf} ${m.nome}`} loading="lazy" />
                ) : (
                  <div className="member__photo" aria-hidden="true">{ICONS.person}</div>
                )}
                <h3>{m.nome}</h3>
                {m.area && <p className="label member__area">{m.area}</p>}
                {m.curso && <p className="member__course">{m.curso}</p>}
                <div className="member__bio">
                  {m.apresentacao && <p>{m.apresentacao}</p>}
                  {m.competencias?.length > 0 && <p className="member__skills">{m.competencias.join(' · ')}</p>}
                </div>
                <p className="member__links">
                  <SocialLink m={m} k="linkedin" label="LinkedIn" ui={c.ui} />
                  <SocialLink m={m} k="portfolio" label={c.ui.portfolio} icon="github" ui={c.ui} />
                </p>
              </Reveal>
            ))}
          </ul>
        ) : (
          <p className="soon label">{c.ui.teamSoon}</p>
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
          <Label n="08">{c.ui.labels[7]}</Label>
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
