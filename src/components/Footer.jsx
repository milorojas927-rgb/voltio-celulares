import React from 'react'
import { STORE, PHOTO_CREDITS } from '../data.js'
export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap footin">
        <div><a className="logo" href="#inicio"><span className="bolt">V</span>{STORE.name}</a><p>Tienda ficticia de demostración.</p></div>
        <div><b>Tienda</b><a href="#catalogo">Celulares</a><a href="#accesorios">Accesorios</a><a href="#partedepago">Parte de pago</a></div>
        <div><b>Ayuda</b><a href="#servicio">Servicio técnico</a><a href="#contacto">Contacto</a><span>Libro de reclamaciones</span></div>
        <div><b>Pagos</b><span>Yape · Plin · Visa · Mastercard</span></div>
      </div>
      <div className="wrap legal"><details className="credits"><summary>Créditos de fotos (CC BY 2.0)</summary>
          <p>Fotos referenciales del Open Images Dataset, licencia <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener">CC BY 2.0</a>. Autores: {PHOTO_CREDITS.map(([, a, u], i) => <React.Fragment key={u}>{i ? ', ' : ''}<a href={u} target="_blank" rel="noopener">{a}</a></React.Fragment>)}.</p>
        </details><span>Proyecto demo de Milovan · Estudiante de Ing. de Sistemas (UPN)</span></div>
    </footer>
  )
}
