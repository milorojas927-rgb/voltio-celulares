import React, { useState } from 'react'
import { TRADEIN, CONDITION, PRODUCTS, soles, waLink } from '../data.js'
import { Swap } from './Icons.jsx'

export default function TradeIn() {
  const models = Object.keys(TRADEIN)
  const [model, setModel] = useState('iPhone 12')
  const [cond, setCond] = useState(1)
  const [target, setTarget] = useState('ip15')
  const value = Math.round((TRADEIN[model] * CONDITION[cond][1]) / 10) * 10
  const t = PRODUCTS.find((p) => p.id === target)
  const pay = Math.max(0, t.price - value)

  return (
    <section className="trade" id="partedepago">
      <div className="wrap tradein">
        <div>
          <span className="ico"><Swap /></span>
          <h2>Tu celular usado vale</h2>
          <p className="lead">Entrégalo como parte de pago y estrena hoy. Calcula un estimado en segundos.</p>
          <div className="tform">
            <label htmlFor="tmodel">Tu equipo actual
              <select id="tmodel" value={model} onChange={(e) => setModel(e.target.value)}>{models.map((m) => <option key={m}>{m}</option>)}</select>
            </label>
            <div className="lbl">Estado</div>
            <div className="seg">
              {CONDITION.map(([c], i) => <button key={c} className={i === cond ? 'on' : ''} onClick={() => setCond(i)}>{c}</button>)}
            </div>
            <label htmlFor="ttarget">Quiero llevarme
              <select id="ttarget" value={target} onChange={(e) => setTarget(e.target.value)}>{PRODUCTS.map((p) => <option key={p.id} value={p.id}>{p.brand} {p.name}</option>)}</select>
            </label>
          </div>
        </div>
        <div className="tresult">
          <div className="row"><span>Precio del {t.name}</span><b>{soles(t.price)}</b></div>
          <div className="row"><span>Tu {model} ({CONDITION[cond][0].toLowerCase()})</span><b className="minus">− {soles(value)}</b></div>
          <div className="bar"><i style={{ width: Math.min(100, (value / t.price) * 100) + '%' }} /></div>
          <div className="row big"><span>Pagas solo</span><b>{soles(pay)}</b></div>
          <a className="btn red" href={waLink(`Hola, quiero dejar mi ${model} (${CONDITION[cond][0]}) como parte de pago por el ${t.brand} ${t.name}. La calculadora me dio ${soles(value)}.`)} target="_blank" rel="noopener">Cotizar con fotos por WhatsApp</a>
          <small>Estimado de ejemplo. El valor final se confirma al revisar el equipo.</small>
        </div>
      </div>
    </section>
  )
}
