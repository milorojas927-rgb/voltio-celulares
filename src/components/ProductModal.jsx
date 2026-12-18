import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { img, soles, waLink } from '../data.js'
import { Close, Star, Shield, Truck } from './Icons.jsx'

export default function ProductModal({ product: p, onClose, onAdd }) {
  const [color, setColor] = useState(0)
  const [st, setSt] = useState(0)
  const price = p.price + p.storage[st][1]
  const full = `${p.brand} ${p.name} ${p.storage[st][0]}`

  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', k); document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [onClose])

  return (
    <motion.div className="overlay" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.div className="modal" role="dialog" aria-modal="true" aria-label={p.name} onClick={(e) => e.stopPropagation()}
        initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 60, opacity: 0 }} transition={{ type: 'spring', damping: 26, stiffness: 260 }}>
        <button className="x" onClick={onClose} aria-label="Cerrar"><Close /></button>
        <div className="mimg" style={{ '--tint': p.colors[color] }}>
          <img src={img(p.photo)} alt={p.name} />
        </div>
        <div className="mbody">
          <small>{p.brand}</small>
          <h3>{p.name}</h3>
          <span className="rate"><Star /> {p.rating} de 5 · valoración de ejemplo</span>
          <div className="mprice"><b>{soles(price)}</b>{p.old && st === 0 && <s>{soles(p.old)}</s>}</div>

          <p className="lbl">Color</p>
          <div className="swatches">
            {p.colors.map((c, i) => (
              <button key={c} className={i === color ? 'on' : ''} style={{ background: c }} onClick={() => setColor(i)} aria-label={'Color ' + (i + 1)} />
            ))}
          </div>

          <p className="lbl">Capacidad</p>
          <div className="seg">
            {p.storage.map(([s, extra], i) => (
              <button key={s} className={i === st ? 'on' : ''} onClick={() => setSt(i)}>
                {s}<small>{extra ? '+' + soles(extra) : 'incluido'}</small>
              </button>
            ))}
          </div>

          <dl className="specs">
            {Object.entries(p.specs).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>

          <div className="mperks"><span><Shield width="20" /> Garantía 12 meses</span><span><Truck width="20" /> Delivery hoy</span></div>

          <div className="mact">
            <button className="btn red" onClick={() => onAdd({ key: p.id + p.storage[st][0] + color, name: full, price })}>Agregar al pedido</button>
            <a className="btn green" href={waLink(`Hola, quiero el ${full} (color ${color + 1}) a ${soles(price)}. ¿Está disponible?`)} target="_blank" rel="noopener">Pedir por WhatsApp</a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
