import React from 'react'
import { motion } from 'framer-motion'
import { img, waLink, soles } from '../data.js'
import { Arrow, Star } from './Icons.jsx'

const up = { hidden: { opacity: 0, y: 30 }, show: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.12, duration: 0.6, ease: [0.2, 0.7, 0.2, 1] } }) }

export default function Hero({ onShop }) {
  return (
    <section className="hero" id="inicio">
      <div className="wrap heroin">
        <div className="herotext">
          <motion.span className="pill" variants={up} initial="hidden" animate="show" custom={0}>Delivery hoy mismo en Lima</motion.span>
          <motion.h1 variants={up} initial="hidden" animate="show" custom={1}>El celular que quieres, al precio que buscabas</motion.h1>
          <motion.p variants={up} initial="hidden" animate="show" custom={2}>
            iPhone, Samsung, Xiaomi y más. Equipos sellados con garantía de 12 meses, pago con Yape, Plin o tarjeta y tu pedido listo por WhatsApp en un minuto.
          </motion.p>
          <motion.div className="cta" variants={up} initial="hidden" animate="show" custom={3}>
            <button className="btn red" onClick={onShop}>Ver celulares <Arrow /></button>
            <a className="btn ghost" href={waLink('Hola Voltio, quiero asesoría para elegir un celular.')} target="_blank" rel="noopener">Asesoría por WhatsApp</a>
          </motion.div>
          <motion.div className="trust" variants={up} initial="hidden" animate="show" custom={4}>
            <div><b>12 meses</b><span>de garantía</span></div>
            <div><b>Mismo día</b><span>delivery en Lima</span></div>
            <div><b>Boleta</b><span>o factura</span></div>
          </motion.div>
        </div>
        <div className="heroart">
          <motion.img className="heromain" src={img('hero')} alt="Smartphone plateado de perfil"
            initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9 }} />
          <motion.div className="float f1" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }}>
            <img src={img('p_android_black')} alt="" />
            <div><small>Galaxy S24</small><b>{soles(2899)}</b><s>{soles(3299)}</s></div>
          </motion.div>
          <motion.div className="float f2" initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 }}>
            <span className="stars"><Star /><Star /><Star /><Star /><Star /></span>
            <b>Equipos sellados</b><small>con caja y accesorios</small>
          </motion.div>
          <motion.div className="sticker" initial={{ rotate: -30, scale: 0 }} animate={{ rotate: -12, scale: 1 }} transition={{ delay: 1, type: 'spring' }}>
            hasta<b>-15%</b>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
