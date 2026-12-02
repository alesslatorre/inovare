// Configurações de acessibilidade — fonte única (estado, persistência, aplicação e traduções).
const KEY = 'inovare-a11y'

export const SCALES = [1, 1.15, 1.3, 1.5, 1.75, 2] // até 200%
export const TOGGLES = ['contrast', 'grayscale', 'links', 'spacing', 'motion']
export const PALETTES = ['original', 'protanopia', 'deuteranopia', 'tritanopia']
export const DEFAULTS = { scale: 0, contrast: false, grayscale: false, links: false, spacing: false, motion: false, palette: 'original' }

export function load() {
  try {
    return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY)) }
  } catch {
    return { ...DEFAULTS }
  }
}

export function save(s) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s))
  } catch {
    /* armazenamento indisponível: preferências valem só para a sessão */
  }
}

// Aplica as preferências como classes e atributos no <html>; o CSS em styles/a11y.css faz o resto.
export function apply(s) {
  const root = document.documentElement
  root.style.fontSize = s.scale ? `${SCALES[s.scale] * 100}%` : ''
  TOGGLES.forEach((t) => root.classList.toggle(`a11y-${t}`, !!s[t]))
  if (s.palette === 'original') delete root.dataset.palette
  else root.dataset.palette = s.palette
}

// Traduções do menu: seguem o atributo lang do <html> (pt, en, es).
export const T = {
  pt: {
    open: 'Acessibilidade', title: 'Acessibilidade', close: 'Fechar menu de acessibilidade',
    text: 'Tamanho do texto', smaller: 'Diminuir texto', larger: 'Aumentar texto',
    contrast: 'Alto contraste', grayscale: 'Escala de cinza', links: 'Destacar links',
    spacing: 'Espaçamento de texto', motion: 'Pausar animações',
    palette: 'Paleta de cores', original: 'Original', protanopia: 'Protanopia', deuteranopia: 'Deuteranopia', tritanopia: 'Tritanopia',
    reset: 'Restaurar padrão',
  },
  en: {
    open: 'Accessibility', title: 'Accessibility', close: 'Close accessibility menu',
    text: 'Text size', smaller: 'Decrease text', larger: 'Increase text',
    contrast: 'High contrast', grayscale: 'Grayscale', links: 'Highlight links',
    spacing: 'Text spacing', motion: 'Pause animations',
    palette: 'Color palette', original: 'Original', protanopia: 'Protanopia', deuteranopia: 'Deuteranopia', tritanopia: 'Tritanopia',
    reset: 'Reset to default',
  },
  es: {
    open: 'Accesibilidad', title: 'Accesibilidad', close: 'Cerrar menú de accesibilidad',
    text: 'Tamaño del texto', smaller: 'Reducir texto', larger: 'Aumentar texto',
    contrast: 'Alto contraste', grayscale: 'Escala de grises', links: 'Resaltar enlaces',
    spacing: 'Espaciado del texto', motion: 'Pausar animaciones',
    palette: 'Paleta de colores', original: 'Original', protanopia: 'Protanopía', deuteranopia: 'Deuteranopía', tritanopia: 'Tritanopía',
    reset: 'Restablecer',
  },
}

export const langOf = () => (document.documentElement.lang || 'pt').slice(0, 2).toLowerCase()

// Painéis flutuantes (acessibilidade, Inova): apenas um aberto por vez.
export const PANEL_EVENT = 'inovare:panel'
export const announcePanel = (id) => window.dispatchEvent(new CustomEvent(PANEL_EVENT, { detail: id }))
export function onOtherPanel(id, close) {
  const h = (e) => e.detail !== id && close()
  window.addEventListener(PANEL_EVENT, h)
  return () => window.removeEventListener(PANEL_EVENT, h)
}
