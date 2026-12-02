import { createContext, useContext, useEffect, useState } from 'react'
import pt from './pt'
import en from './en'
import es from './es'

export const LANGS = { pt, en, es }
const KEY = 'inovare-lang'

function initial() {
  try {
    const l = localStorage.getItem(KEY)
    if (LANGS[l]) return l
  } catch {
    /* sem armazenamento */
  }
  return 'pt'
}

const Ctx = createContext({ lang: 'pt', c: pt, setLang: () => {} })

export function LangProvider({ children }) {
  const [lang, setLang] = useState(initial)
  const c = LANGS[lang]

  useEffect(() => {
    document.documentElement.lang = c.htmlLang
    document.title = c.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', c.description)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', c.description)
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', c.htmlLang.replace('-', '_'))
    try {
      localStorage.setItem(KEY, lang)
    } catch {
      /* sem armazenamento */
    }
  }, [lang, c])

  return <Ctx.Provider value={{ lang, c, setLang }}>{children}</Ctx.Provider>
}

export const useLang = () => useContext(Ctx)
