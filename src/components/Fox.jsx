import { useEffect, useRef, useState } from 'react'

// Camadas na ordem oficial do símbolo; todas compartilham o mesmo quadro (viewBox).
// Os deslocamentos usam só translação e opacidade: a composição final é idêntica ao símbolo.
const PIECES = [
  { id: 'tail', from: [70, 40] },
  { id: 'tail-tip', from: [110, -30] },
  { id: 'body', from: [-60, 50] },
  { id: 'ear-inner', from: [-40, -90] },
  { id: 'chest', from: [-90, -10] },
  { id: 'eye', from: [40, -110] },
  { id: 'nose', from: [-120, -60] },
]

export default function Fox({ tone = 'clara', trigger = 'load', className = '', label = 'Símbolo da Inovare' }) {
  const ref = useRef(null)
  const [on, setOn] = useState(false)

  useEffect(() => {
    if (trigger === 'load') {
      const t = setTimeout(() => setOn(true), 250)
      return () => clearTimeout(t)
    }
    const el = ref.current
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.55 })
    io.observe(el)
    return () => io.disconnect()
  }, [trigger])

  return (
    <div ref={ref} className={`fox ${on ? 'is-assembled' : ''} ${className}`} role="img" aria-label={label}>
      {PIECES.map((p, i) => (
        <img
          key={p.id}
          src={`/fox/raposa_${p.id}_${tone}.svg`}
          alt=""
          style={{ '--x': `${p.from[0]}%`, '--y': `${p.from[1]}%`, '--i': i }}
        />
      ))}
    </div>
  )
}
