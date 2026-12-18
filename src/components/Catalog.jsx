import React, { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PRODUCTS, img, soles, waLink } from '../data.js'
import { Star, WA } from './Icons.jsx'

const BRANDS = ['Todas', ...new Set(PRODUCTS.map((p) => p.brand))]
const MAX = Math.max(...PRODUCTS.map((p) => p.price))

export default function Catalog({ onOpen, onAdd }) {
  const [brand, setBrand] = useState('Todas')
  const [q, setQ] = useState('')
  const [sort, setSort] = useState('top')
  const [budget, setBudget] = useState(MAX)

  const list = useMemo(() => {
    const t = q.trim().toLowerCase()
    return PRODUCTS
      .filter((p) => (brand === 'Todas' || p.brand === brand) && p.price <= budget &&
        (p.brand + ' ' + p.name + ' ' + p.storage.map((s) => s[0]).join(' ')).toLowerCase().includes(t))
      .sort((a, b) => sort === 'asc' ? a.price - b.price : sort === 'desc' ? b.price - a.price : b.rating - a.rating)
  }, [brand, q, sort, budget])

  return (
    <section className="catalog" id="catalogo">
      <div className="wrap">
        <h2>Encuentra tu celular</h2>
        <p className="lead">Filtra por marca y presupuesto. Toca un equipo para ver colores, capacidades y especificaciones.</p>
        <div className="filters">
          <div className="chips">
            {BRANDS.map((b) => (
              <button key={b} className={'chip' + (b === brand ? ' on' : '')} onClick={() => setBrand(b)}>{b}</button>
            ))}
          </div>
          <div className="frow">
            <input id="buscar" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar modelo o capacidad" aria-label="Buscar" />
            <select id="orden" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Ordenar">
              <option value="top">Mejor valorados</option>
              <option value="asc">Precio: menor a mayor</option>
              <option value="desc">Precio: mayor a menor</option>
            </select>
            <label className="budget" htmlFor="presupuesto">
              <span>Hasta <b>{soles(budget)}</b></span>
              <input id="presupuesto" type="range" min="400" max={MAX} step="50" value={budget} onChange={(e) => setBudget(+e.target.value)} />
            </label>
          </div>
        </div>

        <motion.div layout className="grid">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <motion.article layout key={p.id} className="card"
                initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.25 }}>
                <button className="cardimg" onClick={() => onOpen(p)} aria-label={'Ver ' + p.name}>
                  {p.tag && <span className="tag">{p.tag}</span>}
                  <img src={img(p.photo)} alt={p.name} loading="lazy" />
                </button>
                <div className="cardbody">
                  <div className="meta"><small>{p.brand}</small><span className="rate"><Star />{p.rating}</span></div>
                  <h3>{p.name}</h3>
                  <div className="dots">{p.colors.map((c) => <i key={c} style={{ background: c }} />)}<span>{p.storage.map((s) => s[0]).join(' · ')}</span></div>
                  <div className="price"><b>{soles(p.price)}</b>{p.old && <s>{soles(p.old)}</s>}</div>
                  <div className="acts">
                    <button className="btn dark sm" onClick={() => onAdd({ key: p.id + p.storage[0][0], name: `${p.brand} ${p.name} ${p.storage[0][0]}`, price: p.price })}>Agregar</button>
                    <button className="btn line sm" onClick={() => onOpen(p)}>Ver detalle</button>
                    <a className="wa sm" href={waLink(`Hola, ¿tienen disponible el ${p.brand} ${p.name}?`)} target="_blank" rel="noopener" aria-label="Consultar por WhatsApp"><WA width="22" height="22" /></a>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
        {list.length === 0 && <div className="empty">No hay equipos con esos filtros. Sube el presupuesto o escríbenos y te lo conseguimos.</div>}
        <p className="note">Precios de ejemplo. Fotos referenciales.</p>
      </div>
    </section>
  )
}
