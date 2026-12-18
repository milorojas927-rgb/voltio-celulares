import React, { useEffect, useState } from 'react'
import { PRODUCTS, img, soles } from '../data.js'
import Reveal from './Reveal.jsx'

// Cuenta regresiva hasta la medianoche (oferta de ejemplo)
function useCountdown() {
  const left = () => {
    const n = new Date(), end = new Date(n); end.setHours(24, 0, 0, 0)
    return Math.max(0, Math.floor((end - n) / 1000))
  }
  const [s, setS] = useState(left)
  useEffect(() => { const t = setInterval(() => setS(left()), 1000); return () => clearInterval(t) }, [])
  return [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map((x) => String(x).padStart(2, '0'))
}

export default function Deals({ onOpen }) {
  const [h, m, s] = useCountdown()
  const deals = PRODUCTS.filter((p) => p.old)
  return (
    <section className="deals">
      <div className="wrap">
        <div className="dealhead">
          <div>
            <h2>Ofertas del día</h2>
            <p>Precios especiales que terminan esta noche.</p>
          </div>
          <div className="clock" aria-label="Tiempo restante">
            {[[h, 'horas'], [m, 'min'], [s, 'seg']].map(([v, l]) => <div key={l}><b>{v}</b><span>{l}</span></div>)}
          </div>
        </div>
        <div className="dealrow">
          {deals.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08} className="deal">
              <button onClick={() => onOpen(p)}>
                <span className="off">-{Math.round((1 - p.price / p.old) * 100)}%</span>
                <img src={img(p.photo)} alt={p.name} loading="lazy" />
                <div className="dealtx">
                  <small>{p.brand}</small><b>{p.name}</b>
                  <div><strong>{soles(p.price)}</strong> <s>{soles(p.old)}</s></div>
                  <em>Ahorras {soles(p.old - p.price)}</em>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
