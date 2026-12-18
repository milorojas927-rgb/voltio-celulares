import React from 'react'
import { REPAIRS, img, waLink } from '../data.js'
import { Wrench } from './Icons.jsx'
import Reveal from './Reveal.jsx'

export default function Repair() {
  return (
    <section className="repair" id="servicio" style={{ '--bgimg': `url(${img('glass')})` }}>
      <div className="wrap repin">
        <div>
          <span className="ico light"><Wrench /></span>
          <h2>Servicio técnico express</h2>
          <p className="lead">Diagnóstico gratis y presupuesto antes de reparar. Repuestos con 3 meses de garantía y la mayoría de arreglos listos el mismo día.</p>
          <a className="btn white" href={waLink('Hola Voltio, quiero cotizar una reparación. Mi equipo es: ')} target="_blank" rel="noopener">Cotizar mi reparación</a>
        </div>
        <div className="replist">
          {REPAIRS.map(([n, p, t], i) => (
            <Reveal key={n} delay={i * 0.06} className="rep"><b>{n}</b><span>{t}</span><strong>{p}</strong></Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
