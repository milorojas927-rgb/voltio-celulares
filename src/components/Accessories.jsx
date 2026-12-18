import React from 'react'
import { ACCESSORIES, img, soles } from '../data.js'
import Reveal from './Reveal.jsx'

export default function Accessories({ onAdd }) {
  return (
    <section className="accs" id="accesorios">
      <div className="wrap accin">
        <Reveal className="accpic">
          <img src={img('lifestyle')} alt="Personas usando sus celulares" loading="lazy" />
        </Reveal>
        <div>
          <h2>Completa tu equipo</h2>
          <p className="lead">Accesorios originales y compatibles para sumar a tu pedido. La mica se instala gratis al comprar tu celular.</p>
          <div className="acclist">
            {ACCESSORIES.map((a, i) => (
              <Reveal key={a.id} delay={i * 0.05} className="acc">
                <div><b>{a.name}</b><small>{a.desc}</small></div>
                <strong>{soles(a.price)}</strong>
                <button className="btn dark sm" onClick={() => onAdd({ key: a.id, name: a.name, price: a.price })}>Agregar</button>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
