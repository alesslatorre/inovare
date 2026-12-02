import Header from './components/Header'
import A11y from './components/A11y'
import VLibras from './components/VLibras'
import { useLang } from './i18n'
import { Hero, About, Integration, Services, Approach, Values } from './components/Sections'
import { Video, Team, Footer } from './components/Media'

export default function App() {
  const { c } = useLang()
  return (
    <>
      <a href="#quem-somos" className="skip">{c.ui.skip}</a>
      <Header />
      <main>
        <Hero />
        <About />
        <Integration />
        <Services />
        <Approach />
        <Values />
        <Video />
        <Team />
      </main>
      <Footer />
      <A11y />
      <VLibras />
    </>
  )
}
