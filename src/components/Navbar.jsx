import React, { useEffect, useState } from 'react'
import { Bag } from './Icons.jsx'
import { STORE } from '../data.js'

const LINKS = [['catalogo', 'Celulares'], ['accesorios', 'Accesorios'], ['partedepago', 'Parte de pago'], ['servicio', 'Servicio técnico'], ['contacto', 'Contacto']]

export default function Navbar({ count, onCart }) {
  const [solid, setSolid] = useState(false)
  const [menu, setMenu] = useState(false)
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header className={'nav' + (solid ? ' solid' : '')}>
      <div className="wrap navin">
        <a className="logo" href="#inicio"><span className="bolt">V</span>{STORE.name}</a>
        <nav className={menu ? 'open' : ''}>
          {LINKS.map(([id, t]) => <a key={id} href={'#' + id} onClick={() => setMenu(false)}>{t}</a>)}
        </nav>
        <button className="cartbtn" onClick={onCart} aria-label="Ver mi pedido">
          <Bag />{count > 0 && <b key={count} className="pop">{count}</b>}
        </button>
        <button className="burger" onClick={() => setMenu(!menu)} aria-label="Menú" aria-expanded={menu}><span /><span /></button>
      </div>
    </header>
  )
}
