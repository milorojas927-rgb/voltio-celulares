import React from 'react'
import { Bag, WA, Card, Truck } from './Icons.jsx'
import Reveal from './Reveal.jsx'

const S = [
  [Bag, 'Elige', 'Agrega equipos y accesorios a tu pedido.'],
  [WA, 'Envía', 'El pedido se arma solo en un mensaje de WhatsApp.'],
  [Card, 'Paga', 'Yape, Plin, transferencia o tarjeta en cuotas.'],
  [Truck, 'Recibe', 'Delivery el mismo día o recojo en tienda.'],
]
export default function Steps() {
  return (
    <section className="steps">
      <div className="wrap">
        <h2>Comprar es así de fácil</h2>
        <div className="stepgrid">
          {S.map(([I, t, d], i) => (
            <Reveal key={t} delay={i * 0.1} className="step">
              <span className="ico"><I /></span><b>{t}</b><p>{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
