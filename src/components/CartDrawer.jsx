import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import { soles, waLink } from '../data.js'
import { Close } from './Icons.jsx'

export default function CartDrawer({ cart, onClose }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', k); return () => document.removeEventListener('keydown', k)
  }, [onClose])
  const ship = cart.total >= 1500 || cart.total === 0 ? 0 : 10
  const msg = 'Hola Voltio, quiero hacer este pedido:\n' +
    cart.items.map((x) => `• ${x.qty} x ${x.name} (${soles(x.qty * x.price)})`).join('\n') +
    `\nTotal: ${soles(cart.total + ship)}${ship ? ' con delivery' : ''}\n¿Me confirman stock y entrega?`
  return (
    <motion.div className="overlay right" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.aside className="drawer" role="dialog" aria-modal="true" aria-label="Mi pedido" onClick={(e) => e.stopPropagation()}
        initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 30, stiffness: 300 }}>
        <div className="dhead"><h3>Mi pedido</h3><button className="x" onClick={onClose} aria-label="Cerrar"><Close /></button></div>
        <div className="ditems">
          {cart.items.length === 0 && <div className="empty">Tu pedido está vacío. Agrega un celular del catálogo.</div>}
          {cart.items.map((x) => (
            <div key={x.key} className="ditem">
              <div><b>{x.name}</b><small>{soles(x.price)} c/u</small></div>
              <div className="qty">
                <button onClick={() => cart.change(x.key, -1)} aria-label="Quitar uno">−</button><span>{x.qty}</span>
                <button onClick={() => cart.change(x.key, 1)} aria-label="Agregar uno">+</button>
              </div>
            </div>
          ))}
        </div>
        <div className="dfoot">
          <div className="row"><span>Subtotal</span><b>{soles(cart.total)}</b></div>
          <div className="row"><span>Delivery Lima</span><b>{ship ? soles(ship) : 'Gratis'}</b></div>
          {cart.total > 0 && cart.total < 1500 && <div className="free"><i style={{ width: (cart.total / 1500) * 100 + '%' }} /><small>Te faltan {soles(1500 - cart.total)} para delivery gratis</small></div>}
          <div className="row tot"><span>Total</span><b>{soles(cart.total + ship)}</b></div>
          <a className={'btn green' + (cart.items.length ? '' : ' off')} href={cart.items.length ? waLink(msg) : undefined} target="_blank" rel="noopener">Enviar pedido por WhatsApp</a>
          {cart.items.length > 0 && <button className="btn line" onClick={cart.clear}>Vaciar pedido</button>}
        </div>
      </motion.aside>
    </motion.div>
  )
}
