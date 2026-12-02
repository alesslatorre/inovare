import Fox from './Fox'
import Reveal, { Label } from './Reveal'
import { mote } from '../data/content'
import { useLang } from '../i18n'

export function Hero() {
  const { c } = useLang()
  return (
    <section id="topo" className="hero dark">
      <div className="hero__grid wrap">
        <div className="hero__text">
          <p className="label hero__kicker">{c.ui.kicker}</p>
          <h1 className="hero__title">
            {c.ui.heroTitle}<span className="accent">.</span>
          </h1>
          <p className="mote" lang="pt-BR">{mote}</p>
          <a href="#quem-somos" className="hero__scroll">{c.ui.scroll}</a>
        </div>
        <Fox tone="escura" className="hero__fox" label={c.ui.fox} />
      </div>
      <p className="hero__stamp label wrap">{c.ui.stamp}</p>
    </section>
  )
}

export function About() {
  const { c } = useLang()
  return (
    <section id="quem-somos" className="section">
      <div className="wrap">
        <Label n="01">{c.ui.labels[0]}</Label>
        <Reveal as="p" className="lead">{c.about.posicionamento}</Reveal>
        <Reveal as="p" className="about__note">{c.about.natureza}</Reveal>
        <div className="cols3">
          {c.about.pilares.map(([t, d]) => (
            <Reveal key={t} className="pillar">
              <h3>{t}</h3>
              <p>{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Integration() {
  const { c } = useLang()
  return (
    <section id="integracao" className="section integ">
      <div className="wrap integ__grid">
        <div>
          <Label n="02">{c.ui.labels[1]}</Label>
          <Reveal as="h2" className="h2">{c.ui.diffTitle}</Reveal>
          <Reveal as="p" className="body">{c.integracao.texto}</Reveal>
          <ol className="steps">
            {c.integracao.etapas.map((e, i) => (
              <li key={e}>
                <span>0{i + 1}</span>
                {e}
              </li>
            ))}
          </ol>
        </div>
        <Fox trigger="view" className="integ__fox" label={c.ui.foxInteg} />
      </div>
    </section>
  )
}

export function Services() {
  const { c } = useLang()
  return (
    <section id="servicos" className="section">
      <div className="wrap">
        <Label n="03">{c.ui.labels[2]}</Label>
        <Reveal as="h2" className="h2">{c.ui.servicesTitle}</Reveal>
        <ol className="services">
          {c.servicos.map((s, i) => (
            <Reveal as="li" key={s}>
              <span className="services__n">{String(i + 1).padStart(2, '0')}</span>
              <span className="services__name">{s}</span>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Approach() {
  const { c } = useLang()
  return (
    <section id="atuacao" className="section blue">
      <div className="wrap">
        <Label n="04">{c.ui.labels[3]}</Label>
        <Reveal as="h2" className="h2">{c.ui.approachTitle}</Reveal>
        <div className="cols2">
          {c.atuacao.map(([t, d]) => (
            <Reveal key={t} className="pillar">
              <h3>{t}</h3>
              <p>{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Values() {
  const { c } = useLang()
  return (
    <section id="valores" className="section">
      <div className="wrap">
        <Label n="05">{c.ui.labels[4]}</Label>
        <dl className="values">
          {c.valores.map(([t, d]) => (
            <Reveal key={t} className="values__row">
              <dt>{t}</dt>
              <dd>{d}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}
