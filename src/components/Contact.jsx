import React, { useState } from 'react'
import { STORE, img, waLink } from '../data.js'

export default function Contact() {
  const [f, setF] = useState({ nombre: '', distrito: '', tema: 'Comprar un celular', msg: '' })
  const [link, setLink] = useState('')
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const send = (e) => {
    e.preventDefault()
    const u = waLink(`Hola Voltio, soy ${f.nombre}${f.distrito ? ' de ' + f.distrito : ''}. Tema: ${f.tema}. ${f.msg}`)
    setLink(u); window.open(u, '_blank', 'noopener')
  }
  return (
    <section className="contact" id="contacto">
      <div className="wrap conin">
        <div className="conpic">
          <img src={img('workspace')} alt="Celular junto a una laptop" loading="lazy" />
          <div className="concard">
            <div><small>Tienda</small><b>{STORE.address}</b></div>
            <div><small>Horario</small><b>{STORE.hours}</b></div>
            <div><small>WhatsApp</small><b>{STORE.phoneText}</b></div>
            <div><small>Correo</small><b>{STORE.email}</b></div>
          </div>
        </div>
        <form onSubmit={send}>
          <h2>¿No encuentras tu modelo?</h2>
          <p className="lead">Cuéntanos qué buscas. Te lo conseguimos y te respondemos por WhatsApp.</p>
          <label htmlFor="cn">Nombre<input id="cn" required value={f.nombre} onChange={set('nombre')} autoComplete="name" /></label>
          <label htmlFor="cd">Distrito<input id="cd" value={f.distrito} onChange={set('distrito')} /></label>
          <label htmlFor="ct">Tema<select id="ct" value={f.tema} onChange={set('tema')}>
            <option>Comprar un celular</option><option>Accesorios</option><option>Reparación</option><option>Parte de pago</option>
          </select></label>
          <label htmlFor="cm">Mensaje<textarea id="cm" rows="3" value={f.msg} onChange={set('msg')} placeholder="Modelo, color, presupuesto…" /></label>
          <button className="btn green" type="submit">Enviar por WhatsApp</button>
          {link && <a className="fallback" href={link} target="_blank" rel="noopener">Si WhatsApp no se abrió, toca aquí.</a>}
        </form>
      </div>
    </section>
  )
}
